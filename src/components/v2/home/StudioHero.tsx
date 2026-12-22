"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ByDevice, CHAT_URL, DownloadIcon, PlayIcon } from "../ui";
import { mountReel } from "./filmReel";
import { sequence, shots } from "./alpine";
import EditDemo from "./EditDemo";
import styles from "./StudioHero.module.css";

export default function StudioHero() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [filmOpen, setFilmOpen] = useState(false);
  const stage = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const pause = useRef<HTMLButtonElement>(null);
  const slider = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (stage.current && canvas.current && clock.current && pause.current && slider.current) {
      return mountReel(canvas.current, stage.current, clock.current, pause.current, slider.current);
    }
  }, []);

  return (
    <>
      <section ref={stage} className={styles.hero} aria-labelledby="studio-title">
        <div className={styles.stage} data-stage-height>
          <div className={styles.container}>
            <div className={styles.visual}>
              <canvas ref={canvas} aria-hidden />
              <span aria-hidden data-hand className={styles.hand}>↔<small>DRAG</small></span>
              <div data-tracker aria-hidden className={styles.tracker}><span /></div>
            </div>
            <div className={styles.copy} data-intro>
              <div className={styles.kicker}><span /> BROLL AI  /  VIDEO EDITOR</div>
              <h1 id="studio-title" className="is-in">
                <span><b>You shoot.</b></span>{" "}
                <span><b>AI <em>edits.</em></b></span>
              </h1>
              <p className="is-in">Tell Broll AI what to make. It watches every take, picks the strongest moments and builds a cut with B-roll, captions and color.</p>
              <div className={styles.actions}>
                <ByDevice
                  desktop={<Link href="/download" className="btn btn-primary"><DownloadIcon size={19}/>Download Broll AI</Link>}
                  other={<a href={CHAT_URL} className="btn btn-primary">Try Broll AI <ArrowRight /></a>}
                />
                <button className="btn btn-ghost" onClick={() => {
                  dialog.current?.showModal();
                  setFilmOpen(true);
                }}><PlayIcon />Watch demo</button>
              </div>
            </div>
            <div className={styles.note} aria-hidden><span>01 / 02</span> &nbsp; AI SHOT DETECTION</div>
            <div className={styles.sequence} aria-hidden>
              <span>02 / 02 &nbsp; AI SHOT SELECTION</span>
              <strong>Why this shot?</strong>
            </div>
            <div className={styles.captions} aria-hidden>
              {sequence.map((frame, index) => (
                <div key={frame} data-scene>
                  <small>SHOT 0{index + 1} &nbsp; / &nbsp; {shots[frame].subject.toUpperCase()}</small>
                  <span>{shots[frame].decision}</span>
                </div>
              ))}
            </div>
            <div className={styles.deck}>
              <button type="button" ref={pause} data-playing="true" aria-label="Pause reel"><PlayIcon /></button>
              <span ref={clock} className={styles.clock}>00:00:04:12</span>
              <input ref={slider} type="range" aria-label="Scrub film reel" min={0} max={11.999} step={.01} defaultValue={4.5} />
              <a href="#sample-edit" className={styles.skip}>Try the AI edit <span>↓</span></a>
            </div>
          </div>
        </div>
        <dialog ref={dialog} className={styles.dialog} data-lenis-prevent aria-label="Broll AI demo film"
          onClick={e => {if (e.target === e.currentTarget) dialog.current?.close();}}
          onClose={() => setFilmOpen(false)}>
          <button aria-label="Close demo" onClick={() => dialog.current?.close()}>×</button>
          {filmOpen && <video src="/film/broll-film.mp4" poster="/film/film-poster.webp" playsInline controls autoPlay />}
        </dialog>
      </section>
      <EditDemo />
    </>
  );
}
