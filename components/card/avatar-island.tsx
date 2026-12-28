"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * Profile photo that shrinks, darkens and melts into a "dynamic island" pill
 * at the top of the screen as the visitor scrolls; once the name has scrolled
 * away the pill widens to show it.
 *
 * Smoothness: the photo stays in normal flow, so the browser scrolls it; we
 * only animate transform/opacity/filter on small elements. Where CSS
 * scroll-driven animations exist (Chrome, Safari 26+) the scroll position
 * drives them with no JavaScript per frame. Elsewhere one rAF writes a single
 * custom property per element. Styles: globals.css, "Avatar island".
 * Phones only, and never with reduced motion.
 */

const ISLAND_Y = 30; // centre of the pill, px from the top of the viewport
const PILL = 36;

export function AvatarIsland({
  size,
  name,
  className,
  children,
}: {
  size: number;
  name: string | null;
  className: string;
  children: ReactNode;
}) {
  const photo = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLSpanElement>(null);
  const labelText = useRef<HTMLSpanElement>(null);
  const travelRef = useRef(200);
  const [on, setOn] = useState(false);
  const [wide, setWide] = useState(false);
  const [vars, setVars] = useState<CSSProperties>({});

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

  // Measure once (and on resize): how far the page scrolls before the photo's
  // centre reaches the pill, and how wide the pill grows for the name.
  useEffect(() => {
    if (!on) return;
    const measure = () => {
      const r = photo.current?.getBoundingClientRect();
      if (!r) return;
      const travel = Math.max(40, Math.round(r.top + window.scrollY + r.height / 2 - ISLAND_Y));
      travelRef.current = travel;
      const wideW = Math.max(PILL, (labelText.current?.scrollWidth ?? 0) + 4);
      setVars({
        "--isl-travel": `${travel}px`,
        "--isl-end": String(PILL / size),
        "--isl-wide": `${wideW}px`,
      } as CSSProperties);
    };
    measure();
    void document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [on, size]);

  // Fallback without scroll-driven animations: one rAF per scroll frame sets
  // --isl-p (0..1) on the animated elements; CSS maps it to animation time.
  useEffect(() => {
    if (!on || CSS.supports("animation-timeline: scroll()")) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / travelRef.current)).toFixed(4);
      for (const el of [photo.current, shade.current, pill.current])
        el?.style.setProperty("--isl-p", p);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [on]);

  // Widen the pill once the page's own name has slid under it.
  useEffect(() => {
    if (!on) return;
    const next = photo.current?.nextElementSibling;
    const title = next?.querySelector("h1") ?? next;
    if (!title) return;
    // Fires as soon as the name's top edge reaches the band (threshold 1).
    const io = new IntersectionObserver(
      ([e]) => e && setWide(e.intersectionRatio < 1 && e.boundingClientRect.top < 64),
      { rootMargin: "-64px 0px 0px 0px", threshold: 1 },
    );
    io.observe(title);
    return () => io.disconnect();
  }, [on]);

  return (
    <>
      <div
        ref={photo}
        className={on ? `${className} dv-isl-photo` : className}
        style={on ? vars : undefined}
      >
        {children}
        {on ? <span ref={shade} aria-hidden="true" className="dv-isl-shade" /> : null}
      </div>
      {on
        ? createPortal(
            <div aria-hidden="true" style={vars}>
              <div className="dv-isl-band" data-on={wide || undefined} />
              <div
                ref={pill}
                className="dv-isl-pill"
                data-wide={wide || undefined}
                style={{ top: ISLAND_Y - PILL / 2, height: PILL }}
              >
                <span ref={labelText} className="dv-isl-label">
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
