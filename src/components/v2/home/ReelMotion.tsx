"use client";

import { useEffect } from "react";

// One scroll listener for the whole page. Only measure scenes near the viewport.
// Leave the server-rendered content visible if motion is disabled or JS fails.
export default function ReelMotion() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-reel]"));
    const active = new Set<HTMLElement>();
    const countFrames = new Set<number>();
    let frame = 0;

    function count(el: HTMLElement) {
      const target = Number(el.dataset.count);
      const start = performance.now();
      let id: number;
      function tick(now: number) {
        countFrames.delete(id);
        const t = Math.min(1, (now - start) / 1200);
        const value = Math.round(target * (1 - (1 - t) ** 3));
        if (el.firstChild) el.firstChild.nodeValue = value.toLocaleString("en-US");
        if (t < 1) {
          id = requestAnimationFrame(tick);
          countFrames.add(id);
        }
      }
      id = requestAnimationFrame(tick);
      countFrames.add(id);
    }

    function paint() {
      frame = 0;
      const height = innerHeight;
      for (const scene of active) {
        const rect = scene.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (height - rect.top) / (rect.height + height)));
        scene.style.setProperty("--progress", p.toFixed(4));
        if (rect.top < height * .88 && !scene.hasAttribute("data-in")) {
          scene.setAttribute("data-in", "");
          scene.querySelectorAll<HTMLElement>("[data-count]").forEach(count);
        }
      }
    }
    function request() {
      if (!frame && active.size) frame = requestAnimationFrame(paint);
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) active.add(el);
        else active.delete(el);
      }
      request();
    }, { rootMargin: "15% 0px" });

    function stop() {
      observer.disconnect();
      active.clear();
      cancelAnimationFrame(frame);
      frame = 0;
      countFrames.forEach(id => cancelAnimationFrame(id));
      countFrames.clear();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    }
    function configure() {
      stop();
      for (const scene of scenes) {
        if (media.matches) {
          scene.setAttribute("data-in", "");
          scene.style.removeProperty("--progress");
          scene.querySelectorAll<HTMLElement>("[data-count]").forEach(el => {
            if (el.firstChild) el.firstChild.nodeValue = Number(el.dataset.count).toLocaleString("en-US");
          });
        } else observer.observe(scene);
      }
      if (!media.matches) {
        window.addEventListener("scroll", request, { passive: true });
        window.addEventListener("resize", request);
      }
    }
    configure();
    media.addEventListener("change", configure);
    return () => {
      media.removeEventListener("change", configure);
      stop();
    };
  }, []);
  return null;
}
