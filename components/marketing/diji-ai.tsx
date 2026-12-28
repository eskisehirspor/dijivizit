"use client";

import { ArrowUp, Sparkles, X } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";

import { DIJI_AI_MAX_CHARS, DIJI_AI_SUGGESTIONS } from "@/lib/diji-ai/knowledge-client";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; content: string };

const WELCOME =
  "Merhaba, ben Diji AI. Kart seçimi, fiyatlar, ücretsiz plan ya da ekip kullanımı hakkında sorun; size uygun olanı önereyim.";

/** Renders **bold** and [text](url) links; URLs limited to the site, the app and WhatsApp. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
        if (link) {
          const href = link[2]!;
          const safe =
            href.startsWith("/") ||
            /^https:\/\/(app\.)?dijivizit\.com(\/|$)/.test(href) ||
            href.startsWith("https://wa.me/");
          if (!safe) return <Fragment key={i}>{link[1]}</Fragment>;
          const external = href.startsWith("https://wa.me/");
          return (
            <a
              key={i}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener" } : {})}
              className="font-medium underline underline-offset-4"
            >
              {link[1]}
            </a>
          );
        }
        const bold = /^\*\*([^*]+)\*\*$/.exec(part);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export function DijiAi() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [msgs]);

  useEffect(() => {
    if (!open) return;
    // On phones focusing would pop the keyboard over the suggestions.
    if (window.matchMedia("(min-width: 640px)").matches) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(question: string) {
    const q = question.trim().slice(0, DIJI_AI_MAX_CHARS);
    if (!q || busy) return;
    const history: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/diji-ai", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history.filter((m) => m.content) }),
      });
      if (!res.ok || !res.body) {
        const msg =
          res.status === 429
            ? await res.text()
            : "Şu an yanıt veremiyorum. Biraz sonra tekrar deneyin ya da WhatsApp'tan yazın.";
        setMsgs([...history, { role: "assistant", content: msg }]);
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMsgs([...history, { role: "assistant", content: acc }]);
      }
      if (!acc.trim()) {
        setMsgs([
          ...history,
          { role: "assistant", content: "Şu an yanıt veremiyorum. Biraz sonra tekrar deneyin." },
        ]);
      }
    } catch {
      setMsgs([
        ...history,
        { role: "assistant", content: "Bağlantı koptu. Biraz sonra tekrar deneyin." },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        data-diji-button=""
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="diji-ai"
        className={cn(
          "fixed right-4 bottom-4 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-neutral-950 px-5 text-sm font-medium text-white shadow-[0_16px_30px_-14px_rgba(0,0,0,0.6)] transition-transform hover:bg-neutral-800 active:scale-[0.97] sm:right-6 sm:bottom-6",
          open && "max-sm:hidden",
        )}
      >
        {open ? (
          <X aria-hidden="true" className="size-4" />
        ) : (
          <Sparkles aria-hidden="true" className="size-4" />
        )}
        {open ? "Kapat" : "Diji AI'ya sor"}
      </button>

      {open ? (
        <section
          id="diji-ai"
          role="dialog"
          aria-label="Diji AI akıllı danışman"
          className="fixed inset-x-0 bottom-0 z-40 flex h-[min(82dvh,40rem)] flex-col overflow-hidden rounded-t-3xl border border-neutral-200 bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] motion-safe:animate-[diji-in_180ms_ease-out] sm:inset-x-auto sm:right-6 sm:bottom-22 sm:h-[min(70dvh,36rem)] sm:w-[24rem] sm:rounded-3xl"
        >
          <header className="flex items-center justify-between gap-3 border-b border-neutral-200 px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-full bg-neutral-950 text-white">
                <Sparkles aria-hidden="true" className="size-4" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold">Diji AI</p>
                <p className="text-xs text-neutral-500">Akıllı danışman</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Kapat"
              className="rounded-full p-2 text-neutral-500 hover:bg-neutral-100"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </header>

          <div
            ref={listRef}
            className="flex flex-1 flex-col gap-3 overflow-y-auto px-5 py-4"
            aria-live="polite"
          >
            <p className="max-w-[90%] rounded-2xl rounded-tl-md bg-neutral-100 px-3.5 py-2.5 text-sm leading-relaxed">
              {WELCOME}
            </p>
            {msgs.length === 0 ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {DIJI_AI_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => void send(s)}
                    className="rounded-full border border-neutral-200 px-3 py-1.5 text-xs hover:bg-neutral-50 active:scale-[0.97]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            ) : null}
            {msgs.map((m, i) =>
              m.role === "user" ? (
                <p
                  key={i}
                  className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-neutral-950 px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap text-white"
                >
                  {m.content}
                </p>
              ) : (
                <div
                  key={i}
                  className="max-w-[90%] rounded-2xl rounded-tl-md bg-neutral-100 px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap"
                >
                  {m.content ? (
                    <RichText text={m.content} />
                  ) : (
                    <span className="inline-flex gap-1" aria-label="Yazıyor">
                      <span className="size-1.5 animate-pulse rounded-full bg-neutral-400" />
                      <span className="size-1.5 animate-pulse rounded-full bg-neutral-400 [animation-delay:150ms]" />
                      <span className="size-1.5 animate-pulse rounded-full bg-neutral-400 [animation-delay:300ms]" />
                    </span>
                  )}
                </div>
              ),
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
            className="border-t border-neutral-200 p-3"
          >
            <div className="flex items-end gap-2 rounded-2xl border border-neutral-200 bg-white px-3 py-2 focus-within:border-neutral-400">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void send(input);
                  }
                }}
                rows={1}
                maxLength={DIJI_AI_MAX_CHARS}
                placeholder="Sorunuzu yazın…"
                aria-label="Diji AI'ya sorunuz"
                className="max-h-28 min-h-6 flex-1 resize-none bg-transparent text-sm outline-none"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label="Gönder"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-white transition-transform active:scale-[0.94] disabled:opacity-30"
              >
                <ArrowUp aria-hidden="true" className="size-4" />
              </button>
            </div>
            <p className="px-1 pt-2 text-[11px] leading-snug text-neutral-500">
              Diji AI yanılabilir; kesin fiyat ve koşullar sitede yazar. Kişisel bilgi paylaşmayın.
            </p>
          </form>
        </section>
      ) : null}
    </>
  );
}
