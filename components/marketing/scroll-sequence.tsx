"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type SequenceSource = {
  /** Folder under /public, e.g. "/landing/desktop". Frames are 0000.webp… */
  base: string;
  count: number;
  width: number;
  height: number;
};

export type SequenceCaption = {
  /** Skipped on phones, where the sequence is shorter. */
  desktopOnly?: boolean;
  start: number;
  end: number;
  kicker?: string;
  title: string;
  body?: string;
  /** Where the copy sits so it never covers the subject in that shot. */
  place: "top" | "bottom" | "left" | "right" | "hero";
  /** The page's main heading; its kicker becomes part of the h1. */
  heading?: "h1" | "h2";
  /** Buttons under the copy (clickable only while the caption is visible). */
  actions?: { label: string; href: string; primary?: boolean }[];
};

const pad = (n: number) => String(n).padStart(4, "0");

/** Coarse-to-fine order: 0, 64, 128, 32, 96, … so early scrubbing already has
 * frames spread across the whole range. */
function loadOrder(count: number): number[] {
  const order: number[] = [];
  const seen = new Set<number>();
  for (let step = 64; step >= 1; step = Math.floor(step / 2)) {
    for (let i = 0; i < count; i += step) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
  }
  return order;
}

function fade(progress: number, start: number, end: number, edge = 0.04): number {
  if (progress < start - edge || progress > end + edge) return 0;
  const fadeIn = Math.min(1, (progress - (start - edge)) / edge);
  const fadeOut = Math.min(1, (end + edge - progress) / edge);
  return Math.max(0, Math.min(fadeIn, fadeOut));
}

/**
 * Apple-style scroll-scrubbed image sequence: a tall section whose sticky
 * canvas paints the rendered frame matching the scroll position, with captions
 * fading in and out over it.
 */
export function ScrollSequence({
  desktop,
  mobile,
  captions,
  heightVh = 520,
  staticOnPhones = false,
  children,
}: {
  desktop: SequenceSource;
  mobile?: SequenceSource;
  captions: SequenceCaption[];
  heightVh?: number;
  /** Phones get the first frame as a still hero: no scroll film, no extra downloads. */
  staticOnPhones?: boolean;
  children?: React.ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const portrait = window.matchMedia("(max-aspect-ratio: 11/10)").matches;
    const source = portrait && mobile ? mobile : desktop;
    const still = staticOnPhones && window.matchMedia("(max-width: 639px)").matches;
    const frames: (HTMLImageElement | null)[] = new Array(source.count).fill(null);
    // The image currently on the canvas. Repaint whenever the best loaded
    // frame for the scroll position changes (scrolling, or a closer frame
    // finishing its download).
    let drawn: HTMLImageElement | null = null;
    let raf = 0;
    let cancelled = false;

    const nearestLoaded = (index: number) => {
      for (let d = 0; d < source.count; d++) {
        const a = frames[index - d];
        if (a) return a;
        const b = frames[index + d];
        if (b) return b;
      }
      return null;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      drawn = null; // resizing clears the canvas
    };

    const paint = (img: HTMLImageElement) => {
      drawn = img;
      // object-fit: cover
      const dpr = canvas.width / Math.max(1, canvas.clientWidth);
      // The still hero is shorter than the frame: keep the frame at full size
      // from the top, so the card stays below the buttons.
      const height = still ? Math.max(window.innerHeight, 844) * dpr : canvas.height;
      const scale = Math.max(canvas.width / source.width, height / source.height);
      const w = source.width * scale;
      const h = source.height * scale;
      ctx.drawImage(img, (canvas.width - w) / 2, still ? 0 : (canvas.height - h) / 2, w, h);
    };

    const tick = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const span = Math.max(1, section.offsetHeight - window.innerHeight);
      const p = still ? 0 : Math.min(1, Math.max(0, -rect.top / span));
      setProgress(p);
      const img = nearestLoaded(Math.round(p * (source.count - 1)));
      if (img && img !== drawn) paint(img);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const load = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.src = `${source.base}/${pad(i)}.webp`;
        img.onload = () => {
          if (!cancelled) {
            frames[i] = img;
            schedule();
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    // Loading plan: the first frame right away; a coarse pass (every 8th
    // frame) once the page is idle; the rest only after the visitor starts
    // scrolling. Visitors who never scroll download ~1/8 of the frames.
    const order = loadOrder(source.count);
    const coarse = order.filter((i) => i % 8 === 0 && i !== order[0]);
    const fine = order.filter((i) => i % 8 !== 0);
    const queue: number[] = [];
    let workers = 0;
    const pump = () => {
      while (workers < 4 && queue.length && !cancelled) {
        workers++;
        void load(queue.shift()!).then(() => {
          workers--;
          pump();
        });
      }
    };
    let fineQueued = false;
    const queueFine = () => {
      if (fineQueued) return;
      fineQueued = true;
      queue.push(...fine);
      pump();
    };
    const idle = (fn: () => void) => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(fn, { timeout: 3000 });
      } else {
        setTimeout(fn, 1500);
      }
    };

    void load(order[0]!).then(() => {
      if (still) return;
      const startCoarse = () =>
        idle(() => {
          queue.unshift(...coarse);
          pump();
        });
      if (document.readyState === "complete") startCoarse();
      else window.addEventListener("load", startCoarse, { once: true });
    });
    const onFirstScroll = () => {
      if (!still) queueFine();
      window.removeEventListener("scroll", onFirstScroll);
    };
    window.addEventListener("scroll", onFirstScroll, { passive: true });

    resize();
    tick();
    window.addEventListener("scroll", schedule, { passive: true });
    const onResize = () => {
      resize();
      schedule();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("scroll", onFirstScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [desktop, mobile, staticOnPhones]);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative sm:h-[var(--seq-h)]",
        staticOnPhones ? "h-[max(86svh,660px)]" : "h-[320vh]",
      )}
      style={
        {
          "--seq-h": `${heightVh}vh`,
        } as React.CSSProperties
      }
    >
      <div
        className={cn(
          "sticky top-0 w-full overflow-hidden bg-[#c9c6c1] sm:h-svh",
          staticOnPhones ? "h-full" : "h-svh",
        )}
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 size-full"
          role="img"
          aria-label="Dijivizit metal kartvizitin telefona dokunup profili açtığı animasyon"
        />
        {/* Soft scrims keep copy legible over the brightest frames. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-white/50 to-transparent" />
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-white/85 via-white/40 to-transparent land:h-56 land:from-white/55 land:via-transparent",
            staticOnPhones && "max-sm:hidden",
          )}
        />

        {captions.map((caption) => {
          const opacity = fade(progress, caption.start, caption.end);
          return (
            <div
              key={caption.title}
              aria-hidden={opacity < 0.5}
              className={cn(
                "pointer-events-none absolute flex max-w-xl flex-col gap-3 px-6 text-balance",
                caption.desktopOnly && "max-sm:hidden",
                caption.place === "top" &&
                  "inset-x-0 top-24 mx-auto items-center text-center sm:top-28",
                // Hero: above the card on phones, beside it on wide screens
                // where the card fills the middle of the frame.
                caption.place === "hero" &&
                  "inset-x-0 top-24 mx-auto items-center text-center sm:top-28 land:inset-x-auto land:top-1/2 land:left-[5vw] land:max-w-[27vw] land:-translate-y-1/2 land:items-start land:px-0 land:text-left [@media(max-height:640px)]:top-20",
                caption.place === "bottom" &&
                  "inset-x-0 bottom-10 mx-auto items-center text-center sm:bottom-20",
                caption.place === "left" &&
                  "inset-x-0 bottom-10 mx-auto items-center text-center land:inset-x-auto land:top-1/2 land:bottom-auto land:left-[6vw] land:-translate-y-1/2 land:items-start land:text-left",
                caption.place === "right" &&
                  "inset-x-0 bottom-10 mx-auto items-center text-center land:inset-x-auto land:top-1/2 land:right-[6vw] land:bottom-auto land:-translate-y-1/2 land:items-start land:text-left",
              )}
              style={{
                opacity,
                transform: `translateY(${(1 - opacity) * 12}px)`,
              }}
            >
              {caption.heading === "h1" ? (
                <h1 className="flex flex-col gap-3">
                  {caption.kicker ? (
                    <span className="text-sm font-medium tracking-wide text-neutral-600">
                      {caption.kicker}
                    </span>
                  ) : null}
                  <span className="text-4xl leading-[1.05] font-semibold tracking-tight text-neutral-950 land:text-6xl [@media(max-height:640px)]:text-3xl">
                    {caption.title}
                  </span>
                </h1>
              ) : (
                <>
                  {caption.kicker ? (
                    <p className="text-sm font-medium tracking-wide text-neutral-600">
                      {caption.kicker}
                    </p>
                  ) : null}
                  <h2 className="text-4xl leading-[1.05] font-semibold tracking-tight text-neutral-950 land:text-6xl [@media(max-height:640px)]:text-3xl">
                    {caption.title}
                  </h2>
                </>
              )}
              {caption.body ? (
                <p className="max-w-md text-base leading-relaxed text-pretty text-neutral-700 sm:text-lg [@media(max-height:640px)]:text-sm">
                  {caption.body}
                </p>
              ) : null}
              {caption.actions ? (
                <div
                  className={cn(
                    "mt-2 flex flex-wrap gap-2.5",
                    opacity > 0.5 ? "pointer-events-auto" : "pointer-events-none",
                  )}
                >
                  {caption.actions.map((a) => (
                    <a
                      key={a.href}
                      href={a.href}
                      tabIndex={opacity > 0.5 ? 0 : -1}
                      className={cn(
                        "inline-flex h-11 items-center rounded-full px-5 text-sm font-medium transition-transform active:scale-[0.98]",
                        a.primary
                          ? "bg-neutral-950 text-white hover:bg-neutral-800"
                          : "border border-neutral-300 bg-white/70 text-neutral-950 backdrop-blur hover:bg-white",
                      )}
                    >
                      {a.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}

        {children}

        <div
          className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center text-xs font-medium tracking-widest text-neutral-600 uppercase transition-opacity duration-500 max-sm:hidden"
          style={{ opacity: progress < 0.03 ? 1 : 0 }}
          aria-hidden="true"
        >
          Kaydır
        </div>
      </div>
    </section>
  );
}
