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
 * Streams plain text. Stores nothing; only the conversation goes to the model.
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
  let upstream: Response;
  try {
    upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      signal: controller.signal,
      headers: {
        "x-api-key": serverEnv.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 700,
        stream: true,
        system: dijiAiSystemPrompt(),
        messages: msgs,
      }),
    });
  } catch {
    clearTimeout(timer);
    return text("Diji AI şu an yanıt veremiyor. Biraz sonra tekrar deneyin.", 502);
  }
  if (!upstream.ok || !upstream.body) {
    clearTimeout(timer);
    console.error("Diji AI upstream failed:", upstream.status);
    return text("Diji AI şu an yanıt veremiyor. Biraz sonra tekrar deneyin.", 502);
  }

  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  const reader = upstream.body.getReader();
  const debug = new URL(request.url).searchParams.has("debug");
  let stopReason = "none";
  const stream = new ReadableStream<Uint8Array>({
    async pull(ctrl) {
      let buffer = "";
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let nl;
          while ((nl = buffer.indexOf("\n")) !== -1) {
            const line = buffer.slice(0, nl).trim();
            buffer = buffer.slice(nl + 1);
            if (!line.startsWith("data:")) continue;
            try {
              const evt = JSON.parse(line.slice(5)) as {
                type?: string;
                delta?: { type?: string; text?: string; stop_reason?: string };
                usage?: { output_tokens?: number };
                error?: { type?: string };
              };
              if (evt.type === "content_block_delta" && evt.delta?.type === "text_delta") {
                ctrl.enqueue(encoder.encode(evt.delta.text ?? ""));
              } else if (evt.type === "message_delta" && evt.delta?.stop_reason) {
                stopReason = `${evt.delta.stop_reason}/${evt.usage?.output_tokens ?? "?"}`;
              } else if (evt.type === "error") {
                stopReason = `error/${evt.error?.type ?? "?"}`;
              }
            } catch {
              /* partial or non-JSON line */
            }
          }
        }
      } finally {
        clearTimeout(timer);
        if (stopReason !== "none" && !stopReason.startsWith("end_turn")) {
          console.error("Diji AI stopped:", stopReason);
        }
        if (debug) ctrl.enqueue(encoder.encode(`\n[${stopReason}]`));
        ctrl.close();
      }
    },
    cancel() {
      clearTimeout(timer);
      void reader.cancel();
    },
  });

  return new Response(stream, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}
