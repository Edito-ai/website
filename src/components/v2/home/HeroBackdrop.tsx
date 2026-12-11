"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { CLIPS } from "@/components/v2/Shot";

/**
 * Desktop hero backdrop: a wide, softly lit fan of long-form and vertical frames behind the
 * headline, floating and leaning toward the cursor. A dark halo keeps the
 * headline readable. Hidden on phones (they get HeroFan instead).
 */

// Landscape long-form frames and vertical shorts side by side: Broll AI edits every format.
const CARDS = [
  { src: CLIPS.set, x: -600, y: 20, r: -12, s: 0.8, o: 0.6, d: 0.35, delay: -1, wide: true, tag: "16:9" },
  { src: CLIPS.podcast, x: -300, y: 0, r: -7, s: 0.9, o: 0.85, d: 0.6, delay: -3, tag: "9:16" },
  { src: CLIPS.interview, x: 0, y: 0, r: 0, s: 1, o: 1, d: 1, delay: 0, hot: true, wide: true, tag: "16:9", pos: "50% 30%" },
  { src: CLIPS.creator, x: 300, y: 0, r: 7, s: 0.9, o: 0.85, d: 0.6, delay: -2, tag: "9:16" },
  { src: CLIPS.city, x: 600, y: 20, r: 12, s: 0.8, o: 0.6, d: 0.35, delay: -4, wide: true, tag: "16:9" },
];

export default function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.setProperty("--mx", cx.toFixed(3));
      el.style.setProperty("--my", cy.toFixed(3));
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden
      data-fx="drift"
      className="pointer-events-none relative z-0 mt-2 h-[360px] w-full max-sm:hidden"
    >
      <div ref={ref} className="hero-backdrop absolute inset-0">
        {/* light behind the fan */}
        <div className="absolute top-[50%] left-1/2 h-[520px] w-[1100px] max-w-[140%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(190,30,52,0.42),rgba(190,30,52,0.12)_55%,transparent)]" />
        {CARDS.map((c, i) => (
          <div
            key={i}
            className="bd-card absolute top-[50%] left-1/2"
            style={
              {
                "--x": `${c.x}px`,
                "--y": `${c.y}px`,
                "--r": `${c.r}deg`,
                "--s": c.s,
                "--d": c.d,
                opacity: c.o,
                zIndex: c.hot ? 2 : 1,
                animationDelay: `${c.delay}s`,
              } as React.CSSProperties
            }
          >
            <div
              className={
                "relative overflow-hidden rounded-2xl bg-surface " +
                (c.wide ? "aspect-video w-[clamp(240px,22vw,320px)] " : "aspect-[9/16] w-[clamp(130px,11.5vw,170px)] ") +
                (c.hot
                  ? "border-[1.5px] border-crimson shadow-[0_0_80px_10px_rgba(190,30,52,0.55)]"
                  : "border border-line-strong shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]")
              }
            >
              <Image src={c.src} alt="" fill sizes="320px" priority={c.hot} className="object-cover" style={{ objectPosition: c.pos ?? "center" }} />
              <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,15,0.2)_0%,transparent_35%,rgba(8,9,15,0.55)_100%)]" />
              <span className="absolute top-3 right-3 rounded bg-bg/70 px-1.5 py-0.5 font-mono text-[10px] text-ink-2 backdrop-blur">{c.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
