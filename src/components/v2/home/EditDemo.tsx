"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, PlayIcon } from "../ui";
import { sequence, shots } from "./alpine";
import styles from "./StudioHero.module.css";

const edits = [
  {
    name: "Travel film", prompt: "Start at sunrise. End on the ridge.",
    order: sequence, lengths: [3, 3, 3, 3],
    captions: ["First light", "Above the clouds", "One step at a time", "The Dolomites"],
  },
  {
    name: "Quick teaser", prompt: "Lead with the footsteps. Make it punchy.",
    order: [2, 0, 3], lengths: [1, 2, 3],
    captions: ["Move.", "Climb.", "Look up."],
  },
  {
    name: "Slow reveal", prompt: "Hold the wide shots. Save sunrise for last.",
    order: [3, 0, 1], lengths: [5, 2, 5],
    captions: ["A quiet trail", "One last climb", "Then the sun broke through."],
  },
];
const sources = [0, 1, 2, 3];
const wave = Array.from({length: 240}, (_, i) => {
  const h = 1 + Math.round(Math.abs(Math.sin(i * 33) * Math.cos(i * .096) * 10));
  return `M${i * 2.5} ${12 - h}v${h * 2}`;
}).join("");

function Frame({ index, main = false }: { index: number; main?: boolean }) {
  return (
    <span className={styles.frame} data-frame={index}>
      <Image src="/clips/alpine.webp" width={1672} height={941} unoptimized
        draggable={false} alt={main ? shots[index].subject : ""} />
    </span>
  );
}

function clock(t: number) {
  return "00:" + String(Math.floor(t)).padStart(2, "0");
}

// Each preset is a local, reproducible example. No files or prompts leave the page.
export default function EditDemo() {
  const [choice, choose] = useState(0);
  const [step, setStep] = useState(-1);
  const [time, setTime] = useState(4.5);
  const [requestedPlay, play] = useState(false);
  const [raw, setRaw] = useState(false);
  const [captions, setCaptions] = useState(true);
  const editor = useRef<HTMLDivElement>(null);
  const visited = useRef(false);
  const edit = edits[choice];
  const scanning = step >= 0 && step < sources.length;
  const busy = step >= 0;
  const order = raw || scanning ? sources : edit.order;
  const lengths = raw || scanning ? [3, 3, 3, 3] : edit.lengths;
  const ends = lengths.map((_, i) => lengths.slice(0, i+1).reduce((a,b) => a+b, 0));
  const duration = ends[ends.length - 1];
  const ticks = duration === 6 ? [0, 2, 4, 6] : [0, 3, 6, 9, 12];
  const playing = requestedPlay && time < duration;
  const index = scanning ? step : ends.filter(t => t <= time && t < duration).length;
  const current = order[index];
  const shot = shots[current];
  const status = scanning ? "Scanning " + (step + 1) + "/4 · " + shot.subject
    : step === 4 ? "Opening on " + shot.subject.toLowerCase()
    : step === 5 ? "Building the " + duration + "s timeline"
    : step === 6 ? "Grading shots and syncing captions"
    : raw ? "Source order · 4 clips" : order.length + " shots · " + duration + "s cut ready";

  const run = useCallback((i: number) => {
    visited.current = true;
    choose(i);
    play(false);
    setTime(0);
    setRaw(false);
    setCaptions(true);
    setStep(matchMedia("(prefers-reduced-motion: reduce)").matches ? 6 : 0);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= .55 && !visited.current) {
        visited.current = true;
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) run(0);
      }
      if (!entry.isIntersecting) {
        play(false);
        setStep(-1);
      }
    }, { threshold: [0, .55] });
    observer.observe(editor.current!);
    return () => observer.disconnect();
  }, [run]);

  useEffect(() => {
    if (!busy) return;
    const timer = window.setTimeout(() => {
      if (step < 6) setStep(step + 1);
      else {
        setStep(-1);
        play(true);
      }
    }, scanning ? 570 : 1050);
    return () => window.clearTimeout(timer);
  }, [busy, step, scanning, choice]);

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => setTime(t => Math.min(duration, t + .05)), 50);
    return () => window.clearInterval(interval);
  }, [playing, duration]);

  function changeView(source: boolean) {
    if (source === raw) return;
    const next = source ? sources : edit.order;
    const position = Math.max(0, next.indexOf(current));
    play(false);
    setTime(source ? position * 3 : edit.lengths.slice(0,position).reduce((a,b) => a+b, 0));
    setRaw(source);
  }

  return (
    <section id="sample-edit" className={styles.sample} aria-labelledby="sample-title">
      <div className={styles.sampleGrid}>
        <div className={styles.story}>
          <div className={styles.kicker}><span /> INTERACTIVE DEMO</div>
          <h2 id="sample-title">Same footage.<br /> Different <em>direction.</em></h2>
          <p>Pick a prompt. Watch Broll AI change the opening shot, pacing and captions.</p>
          <div className={styles.choices} role="group" aria-label="Sample edit prompts">
            {edits.map((preset,i) =>
              <button type="button" key={preset.name} aria-pressed={i === choice} onClick={() => run(i)}>
                <span className={styles.thumb}><Frame index={preset.order[0]} /></span>
                <span><strong>{preset.name}</strong><span>{preset.prompt}</span></span>
                <ArrowRight size={17} />
              </button>
            )}
          </div>
          <div className={styles.mobilePrompt}>“{edit.prompt}”</div>
        </div>
        <div className={styles.demo} data-reel>
          <div ref={editor} className={styles.editor} role="group" aria-label="Interactive sample edit"
            onPointerDown={() => {visited.current = true;}} onFocus={() => {visited.current = true;}}>
            <div className={styles.toolbar}>
              <span className={styles.signal} aria-hidden /> {edit.name}
              <div className={styles.switcher}>
                {["Raw", "Edited"].map((name,i) =>
                  <button key={name} disabled={busy} aria-pressed={raw === (i === 0)} onClick={() => changeView(i === 0)}>{name}</button>
                )}
              </div>
            </div>
            <div className={styles.monitor} data-raw={raw || (busy && step < 6)}>
              <Frame main index={current} />
              {scanning && <div key={current} className={styles.scan} aria-hidden>
                <b style={{left: (shot.x - shot.width / 2) * 100 + "%", top: (shot.y - shot.height / 2) * 100 + "%",
                  width: shot.width * 100 + "%", height: shot.height * 100 + "%"}} />
                <span>{shot.subject}</span>
              </div>}
              {!raw && captions && (!busy || step === 6) && <span className={styles.subtitle}>{edit.captions[index]}</span>}
              <div className={styles.transport}>
                <button disabled={busy} aria-label={playing ? "Pause sample" : "Play sample"} onClick={() => {
                  if (time >= duration) setTime(0);
                  play(!playing);
                }}>
                  {playing ? <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden><path d="M3 1h4v14H3zm7 0h4v14h-4z" /></svg> : <PlayIcon />}
                </button>
                <span>{clock(time)} <i>/ {clock(duration)}</i></span>
                <button className={styles.cc} disabled={busy || raw} aria-label="Captions" aria-pressed={captions && !raw} onClick={() => setCaptions(!captions)}>CC</button>
                <button aria-label="Full screen" onClick={() => {
                  if (document.fullscreenElement) void document.exitFullscreen();
                  else void editor.current?.requestFullscreen?.();
                }}>
                  <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                    <path d="M2 7V2h5m6 0h5v5m0 6v5h-5m-6 0H2v-5"/>
                  </svg>
                </button>
              </div>
            </div>
            <div className={styles.timeline} data-building={step === 5} data-scanning={scanning}>
              <div className={styles.ruler} aria-hidden>{ticks.map(t => <span key={t}>{clock(t)}</span>)}</div>
              <div className={styles.strip}>
                {order.map((frame,i) => (
                  <div key={frame} className={styles.clip} data-selected={index === i} style={{flex:lengths[i]}}>
                    {Array.from({length:lengths[i]}, (_,j) => <Frame key={j} index={frame} />)}
                  </div>
                ))}
              </div>
              <svg aria-hidden className={styles.wave} viewBox="0 0 600 24" preserveAspectRatio="none">
                <path d={wave} stroke="currentColor" strokeWidth="1.65" />
              </svg>
              <span className={styles.playhead} style={{left: (scanning ? step / 4 : time / duration) * 100 + "%"}} />
              <input type="range" min="0" max={duration} step="0.05" value={time} disabled={busy}
                aria-label="Seek sample edit" aria-valuetext={time.toFixed(1) + " seconds"}
                onChange={e => {play(false); setTime(Number(e.target.value));}} />
            </div>
            <button className={styles.prompt} disabled={busy} aria-label="Run sample edit" onClick={() => run(choice)}>
              <span className={styles.pulse} aria-hidden><i /><i /><i /><i /><i /></span>
              <span role="status">{status}</span>
              <span className={styles.run} aria-hidden>{busy ? "···" : "↻"}</span>
            </button>
          </div>
        </div>
        <div className={styles.stats} data-reel data-stagger>
          <div><strong><span data-count="2000">2,000</span>+</strong>creators</div>
          <div><strong><span data-count="20">20</span>+</strong>production houses</div>
          <div><strong><span data-count="300">300</span>M+</strong>monthly views</div>
        </div>
      </div>
    </section>
  );
}
