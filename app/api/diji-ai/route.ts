import { z } from "zod";

import { DIJI_AI_MAX_CHARS, DIJI_AI_MAX_TURNS, dijiAiSystemPrompt } from "@/lib/diji-ai/knowledge";
import { serverEnv } from "@/lib/env/server";
import { allowRequest, clientIp } from "@/lib/security/rate-limit";

const MODEL = "claude-haiku-5-5";

const bodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z
          .string()
          .trim()
          .min(1)
          .max(DIJI_AI_MAX_CHARS * 3),
      }),
    )
    .min(1)
    .max(DIJI_AI_MAX_TURNS * 2),
});

const text = (msg: string, status: number) =>
  new Response(msg, { status, headers: { "content-type": "text/plain; charset=utf-8" } });

/**
 * Diji AI: answers questions about Dijivizit from a fixed knowledge base.
 * Returns plain text. Stores nothing; only the conversation goes to the model.
 */
export async function POST(request: Request) {
  if (!serverEnv.ANTHROPIC_API_KEY) return text("Diji AI şu an kullanılamıyor.", 503);

  const origin = request.headers.get("origin");
  if (origin && !/^https:\/\/(www\.)?dijivizit\.com$|^http:\/\/localhost(:\d+)?$/.test(origin)) {
    return text("Forbidden", 403);
  }
  if (!(await allowRequest("AI_LIMITER", `ai:${await clientIp()}`))) {
    return text("Çok hızlı soru geldi. Bir dakika sonra tekrar deneyin.", 429);
  }

  let parsed;
  try {
    parsed = bodySchema.safeParse(await request.json());
  } catch {
    return text("Geçersiz istek.", 400);
  }
  if (!parsed.success) return text("Geçersiz istek.", 400);

  // Keep the latest turns; the model must see a user message first and last.
  const msgs = parsed.data.messages.slice(-DIJI_AI_MAX_TURNS * 2);
  while (msgs.length && msgs[0]!.role !== "user") msgs.shift();
  const last = msgs.at(-1);
  if (!last || last.role !== "user") return text("Geçersiz istek.", 400);
  last.content = last.content.slice(0, DIJI_AI_MAX_CHARS);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30_000);
  try {
    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      signal: controller.signal,
      headers: {
        "x-api-key": serverEnv.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 3000,
        // Short factual answers; thinking only adds latency here.
        thinking: { type: "disabled" },
        system: dijiAiSystemPrompt(),
        messages: msgs,
      }),
    });
    if (!upstream.ok) {
      console.error(
        "Diji AI upstream failed:",
        upstream.status,
        (await upstream.text()).slice(0, 300),
      );
      return text("Diji AI şu an yanıt veremiyor. Biraz sonra tekrar deneyin.", 502);
    }
    const body = (await upstream.json()) as {
      content?: { type: string; text?: string }[];
      stop_reason?: string;
      usage?: { input_tokens?: number; output_tokens?: number };
    };
    const answer = (body.content ?? [])
      .filter((c) => c.type === "text")
      .map((c) => c.text ?? "")
      .join("")
      .trim();
    if (body.stop_reason && body.stop_reason !== "end_turn") {
      console.error("Diji AI stopped:", body.stop_reason);
    }
    if (!answer) return text("Diji AI şu an yanıt veremiyor. Biraz sonra tekrar deneyin.", 502);
    return new Response(answer, {
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
        "x-diji-stop": `${body.stop_reason ?? "?"}/${body.usage?.output_tokens ?? "?"}/${(body.content ?? []).map((c) => c.type).join("+")}`,
      },
    });
  } catch {
    return text("Diji AI şu an yanıt veremiyor. Biraz sonra tekrar deneyin.", 502);
  } finally {
    clearTimeout(timer);
  }
}
