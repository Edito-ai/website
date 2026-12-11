"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CLIPS } from "@/components/v2/Shot";

/**
 * Hero demo: one frame, two states. Left of the handle is what the camera
 * recorded; right is what Broll AI cut. Drag (or use arrow keys) to compare.
 * A native range input sits on top, so touch, mouse and keyboard all work.
 * It sweeps once on load to show it is draggable, then hands over to the user.
 */
export default function HeroScrub() {
  const [pos, setPos] = useState(50);
  const touched = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      if (touched.current) return;
      const p = (t - start) / 5200;
      if (p >= 1) {
        setPos(50);
        return;
      }
      // 50 → 12 → 88 → 50, eased
      const wave = Math.sin(p * Math.PI * 2);
      setPos(50 + wave * 38 * (1 - p * 0.35));
      raf = requestAnimationFrame(tick);
    };
    const timer = window.setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, 900);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div>
      <div className="relative">
      {/* poster block behind the frame */}
      <div aria-hidden className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[28px] bg-crimson sm:translate-x-4 sm:translate-y-4" />

      <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-line-strong bg-[#0B0D17] sm:aspect-video" style={{ ["--pos" as string]: `${pos}%` }}>
        {/* CUT: graded, captioned, b-roll on top */}
        <div className="absolute inset-0">
          <Image src={CLIPS.interview} alt="Broll AI video editor: interview footage after the AI edit, with B-roll and captions" fill priority sizes="(min-width: 1024px) 640px, 92vw" className="object-cover" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,15,0)_55%,rgba(8,9,15,0.7)_100%)]" />
          <div className="absolute right-[4%] bottom-[22%] aspect-video w-[34%] overflow-hidden rounded-xl border-2 border-white/90 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.8)]">
            <Image src={CLIPS.city} alt="" fill sizes="220px" className="object-cover" />
          </div>
          <span className="absolute bottom-[7%] left-1/2 -translate-x-1/2 rounded-md bg-bg px-3 py-1.5 text-[clamp(13px,1.9vw,24px)] font-bold whitespace-nowrap">
            that&apos;s when <span className="text-red">everything</span> changed
          </span>
          <span className="absolute top-3 right-3 rounded-full bg-crimson px-3 py-1 font-mono text-[11px] font-semibold text-white sm:top-4 sm:right-4 sm:text-xs">
            BROLL AI CUT · 11:48
          </span>
          <span className="absolute bottom-3 left-3 font-mono text-[10px] text-white/80 sm:bottom-4 sm:left-4 sm:text-xs">00:04:12:18</span>
        </div>

        {/* RAW: flat, ungraded, viewfinder overlay. Clipped to the left of the handle */}
        <div className="absolute inset-0" style={{ clipPath: "inset(0 calc(100% - var(--pos)) 0 0)" }}>
          <Image
            src={CLIPS.interview}
            alt=""
            fill
            sizes="(min-width: 1024px) 640px, 92vw"
            className="object-cover"
            style={{ filter: "grayscale(0.85) contrast(0.72) brightness(0.8)" }}
          />
          <div aria-hidden className="absolute inset-[7%] border border-white/35" />
          <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 font-mono text-[11px] text-white sm:top-4 sm:left-4 sm:text-xs">
            <span className="size-2 rounded-full bg-[#ff3b3b]" />
            RAW · C0147.MP4
          </span>
        </div>

        {/* handle */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_20px_rgba(255,255,255,0.6)]" style={{ left: "var(--pos)" }}>
          <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#0B0D17] shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
            </svg>
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={pos}
          aria-label="Drag to compare the raw footage with Broll AI's finished cut"
          onChange={(e) => {
            touched.current = true;
            setPos(Number(e.target.value));
          }}
          onPointerDown={() => {
            touched.current = true;
          }}
          className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      </div>

      <p className="relative mt-8 mb-0 flex items-center justify-center gap-3 text-center text-[14px] text-soft sm:mt-10 lg:justify-start lg:text-left">
        <span aria-hidden className="inline-block h-px w-6 bg-line-strong max-sm:hidden" />
        Drag. Left is what you shot, right is what Broll AI cut.
      </p>
    </div>
  );
}
