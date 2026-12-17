"use client";

import { type PointerEvent, useRef, useState } from "react";

import Link from "next/link";

import { CARD_FINISHES as FINISHES, formatTry, type FinishId } from "@/lib/orders/finishes";
import { cn } from "@/lib/utils";

/** Rendered stills of the card in each finish, crossfaded by a segmented control. */
export function FinishPicker() {
  const [active, setActive] = useState<FinishId>("black");
  const current = FINISHES.find((f) => f.id === active)!;
  const stageRef = useRef<HTMLDivElement>(null);

  // Tilt follows the pointer (mouse only; touch keeps the resting angle).
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${(-12 + x * 18).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(10 - y * 14).toFixed(2)}deg`);
  };
  const reset = () => {
    stageRef.current?.style.removeProperty("--ry");
    stageRef.current?.style.removeProperty("--rx");
  };

  return (
    <div className="flex flex-col gap-8">
      {/* The card leaves its frame: a shallow stage, a larger cut-out card that
          overhangs it top and bottom, tilting toward the pointer. */}
      <div
        ref={stageRef}
        onPointerMove={onMove}
        onPointerLeave={reset}
        className="relative mx-auto my-[7%] w-full [perspective:1600px] sm:my-[5%]"
      >
        <div
          aria-hidden="true"
          className="relative aspect-[16/7] w-full overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#ece9e4_0%,#dcd8d2_55%,#cfcac3_100%)]"
        >
          <div className="absolute inset-0 bg-[repeating-linear-gradient(115deg,transparent_0_9%,rgba(255,255,255,0.35)_9%_13%,transparent_13%_24%)] opacity-60" />
          <div className="absolute inset-x-[18%] bottom-[10%] h-[22%] rounded-[50%] bg-black/35 blur-2xl" />
        </div>
        <div
          className="absolute top-1/2 left-1/2 w-[92%] transition-transform duration-300 ease-out [transform-style:preserve-3d] sm:w-[72%] lg:w-[62%]"
          style={{
            transform:
              "translate(-50%, -50%) rotateX(var(--rx, 10deg)) rotateY(var(--ry, -12deg)) translateZ(40px)",
          }}
        >
          <div className="relative aspect-[937/626] w-full">
            {FINISHES.map((f) => (
              // eslint-disable-next-line @next/next/no-img-element -- static rendered stills
              <img
                key={f.id}
                src={`/landing/cards/${f.id}.webp`}
                alt={`${f.label} Dijivizit NFC kartvizit`}
                width={937}
                height={626}
                loading="lazy"
                decoding="async"
                className={cn(
                  "absolute inset-0 size-full object-contain drop-shadow-[0_40px_40px_rgba(0,0,0,0.35)] transition-[opacity,transform] duration-500 ease-out",
                  f.id === active ? "scale-100 opacity-100" : "scale-[0.96] opacity-0",
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div
          role="radiogroup"
          aria-label="Kart kaplaması"
          className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-muted p-1"
        >
          {FINISHES.map((f) => (
            <button
              key={f.id}
              type="button"
              role="radio"
              aria-checked={f.id === active}
              onClick={() => setActive(f.id)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                f.id === active
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {current.note}{" "}
          <span className="font-medium text-foreground">{formatTry(current.price)}</span>, KDV
          dahil, kargo ücretsiz.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/siparis?kaplama=${current.id}`}
            className="inline-flex h-11 items-center rounded-full bg-neutral-950 px-6 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
          >
            {current.label} sipariş ver
          </Link>
          <Link
            href={`/kartvizit/${current.slug}`}
            className="inline-flex h-11 items-center rounded-full px-5 text-sm font-medium text-foreground underline-offset-4 hover:underline"
          >
            Ürün detayları
          </Link>
        </div>
      </div>
    </div>
  );
}
