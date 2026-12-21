"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * Profile photo that melts into a "dynamic island" pill at the top of the
 * screen as the visitor scrolls, then the pill widens to keep the owner's
 * name visible. Phones only; reduced motion and wide screens get the plain
 * photo. The photo follows its natural scroll position, so nothing jumps:
 * it only shrinks, darkens and joins the pill through an SVG goo filter.
 */

const ISLAND_Y = 30; // centre of the pill, px from the top of the viewport
const PILL = 36; // pill height
const BAND = 60; // frosted strip behind the pill once it shows the name

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut = (t: number) => 1 - (1 - t) * (1 - t);

export function AvatarIsland({
  size,
  name,
  className,
  children,
}: {
  /** Rendered photo size in px (200, or 160 with a cover image). */
  size: number;
  name: string | null;
  className: string;
  /** The photo (img or initials). */
  children: ReactNode;
}) {
  const holder = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const blob = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const band = useRef<HTMLDivElement>(null);
  const labelText = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const phone = window.matchMedia("(max-width: 639px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setOn(phone.matches && !calm.matches);
    sync();
    phone.addEventListener("change", sync);
    calm.addEventListener("change", sync);
    return () => {
      phone.removeEventListener("change", sync);
      calm.removeEventListener("change", sync);
    };
  }, []);

  useLayoutEffect(() => {
    if (!on) return;
    let startCenter = 0;
    let labelWidth = 0;
    let nameGone = 0; // scroll at which the page's own name slides under the pill
    let frame = 0;

    const measure = () => {
      const r = holder.current?.getBoundingClientRect();
      if (!r) return;
      startCenter = r.top + window.scrollY + size / 2;
      if (photo.current) photo.current.style.left = `${r.left + r.width / 2}px`;
      if (blob.current) blob.current.style.left = `${r.left + r.width / 2}px`;
      labelWidth = (labelText.current?.offsetWidth ?? 0) + 8;
      // The name block sits right after the photo; widen the pill only once it is gone.
      const nextEl = holder.current?.nextElementSibling;
      const title = (nextEl?.querySelector("h1") ?? nextEl)?.getBoundingClientRect();
      nameGone = title ? title.top + window.scrollY - BAND : startCenter + size;
    };

    const draw = () => {
      frame = 0;
      const y = window.scrollY;
      const travel = Math.max(1, startCenter - ISLAND_Y);
      const p = clamp(y / travel); // 0 at rest, 1 when the photo reaches the pill
      const q = clamp((y - Math.max(travel, nameGone)) / 50); // pill widening as the page's name slides under the band
      const centre = startCenter - y;
      const scale = lerp(1, PILL / size, easeOut(p));
      const dark = clamp((p - 0.72) / 0.24);
      const t = `translate(-50%, -50%) translateY(${centre}px) scale(${scale})`;

      if (photo.current) {
        photo.current.style.transform = t;
        photo.current.style.opacity = p >= 1 ? "0" : "1";
      }
      if (shade.current) shade.current.style.opacity = String(dark);
      if (blob.current) {
        blob.current.style.transform = t;
        blob.current.style.opacity = String(p >= 1 ? 0 : clamp((p - 0.4) / 0.2));
      }
      if (pill.current) {
        const w = lerp(PILL, Math.max(PILL, labelWidth), q);
        pill.current.style.width = `${w}px`;
        pill.current.style.opacity = String(clamp((p - 0.3) / 0.2));
        pill.current.style.transform = `translateX(-50%) scale(${lerp(0.5, 1, clamp((p - 0.3) / 0.5))})`;
      }
      if (band.current) band.current.style.opacity = String(q);
      if (label.current) {
        label.current.style.opacity = String(clamp((q - 0.3) / 0.7));
        label.current.style.width = `${Math.max(PILL, labelWidth)}px`;
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onResize = () => {
      measure();
      draw();
    };

    measure();
    draw();
    void document.fonts?.ready.then(onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [on, size]);

  return (
    <>
      <div
        ref={holder}
        className={className}
        style={on ? { visibility: "hidden" } : undefined}
        aria-hidden={on || undefined}
      >
        {children}
      </div>
      {on
        ? createPortal(
            <div aria-hidden="true" className="pointer-events-none">
              <svg width="0" height="0" className="absolute">
                <filter id="dv-goo">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b" />
                  <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
                </filter>
              </svg>
              {/* Frosted strip so content slides under the name pill. */}
              <div
                ref={band}
                className="fixed inset-x-0 top-0 z-30 border-b border-border/50 bg-background/80 opacity-0 backdrop-blur-md"
                style={{ height: BAND }}
              />
              {/* Goo layer: black blob under the photo + the pill. */}
              <div
                className="fixed inset-x-0 top-0 z-40 h-[70vh]"
                style={{ filter: "url(#dv-goo)" }}
              >
                <div
                  ref={blob}
                  className="absolute top-0 rounded-full bg-black will-change-transform"
                  style={{ width: size, height: size, opacity: 0 }}
                />
                <div
                  ref={pill}
                  className="absolute left-1/2 rounded-full bg-black"
                  style={{ top: ISLAND_Y - PILL / 2, height: PILL, width: PILL, opacity: 0 }}
                />
              </div>
              {/* The photo itself, sharp, above the goo. */}
              <div
                ref={photo}
                className={`${className} fixed top-0 z-40 will-change-transform`}
                style={{ width: size, height: size }}
              >
                {children}
                <div ref={shade} className="absolute inset-0 rounded-full bg-black opacity-0" />
              </div>
              {/* Name inside the pill once the photo has melted in. */}
              <div
                ref={label}
                className="fixed left-1/2 z-40 flex -translate-x-1/2 items-center justify-center overflow-hidden rounded-full opacity-0"
                style={{ top: ISLAND_Y - PILL / 2, height: PILL }}
              >
                <span
                  ref={labelText}
                  className="truncate px-4 text-sm font-medium whitespace-nowrap text-white"
                  style={{ maxWidth: "70vw" }}
                >
                  {name}
                </span>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
