"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import r from "./Reel.module.css";

const SRC = "/film/broll-film.mp4";
const POSTER = "/film/film-poster.webp";

/** The 80-second teaser. Nothing downloads until the first click; pauses off-screen. */
export default function Film() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && v.pause(), { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [started]);

  return (
    <section id="film" data-reel className={r.cinema} aria-labelledby="film-heading">
      <div className={r.screen} data-playing={started}>
        {started ? (
          <video ref={ref} src={SRC} poster={POSTER} playsInline autoPlay controls
            onEnded={() => setStarted(false)} aria-label="Broll AI launch film" />
        ) : (
          <button type="button" onClick={() => setStarted(true)} aria-label="Play the 80-second teaser">
            <Image src="/clips/gen_set.webp" alt="" fill sizes="100vw" className="object-cover" />
            <span className={r.play}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M7 4v16l13-8Z" /></svg>
            </span>
          </button>
        )}
      </div>
      <div className={r.filmLabel} hidden={started}>
        <span className={r.label}>Launch film &nbsp; / &nbsp; 01:20</span>
        <h2 id="film-heading">Behind the <em>cut.</em></h2>
      </div>
    </section>
  );
}
