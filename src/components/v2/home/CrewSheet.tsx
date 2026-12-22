"use client";

import Link from "next/link";
import { useState } from "react";
import Shot, { CLIPS } from "../Shot";
import r from "./Reel.module.css";

const CREW = [
  { role: "Assistant editor", job: "Watches every take, builds the story.", href: "/ai-video-editor" },
  { role: "Multicam editor", job: "Syncs angles, cuts to the speaker.", href: "/features/multicam-editing" },
  { role: "B-roll researcher", job: "Finds shots in your library.", href: "/features/ai-broll" },
  { role: "Caption artist", job: "Styled captions, every language.", href: "/features/ai-captions" },
  { role: "Copywriter", job: "Writes titles and descriptions.", href: "/features/ai-content-writing" },
  { role: "Colorist", job: "One look across cameras.", href: "/product" },
];

const stills = [CLIPS.set, CLIPS.podcast, CLIPS.city, CLIPS.creator, CLIPS.hands, CLIPS.drone];
const tasks = [
  "Picking the strongest takes",
  "Following the active speaker",
  "Matching city shots to the dialogue",
  "Syncing words to speech",
  "Drafting titles from the cut",
  "Matching color across shots",
];

export default function CrewSheet() {
  const [active, setActive] = useState(0);
  return (
    <section id="crew" aria-labelledby="crew-title" className={r.crew} data-reel>
      <div className={r.wrap}>
        <div>
          <span className={r.label}>Broll AI at work</span>
          <h2 id="crew-title">Six roles. <br /><em>One agent.</em></h2>
          <div className={r.finder}>
            <div key={active} aria-hidden><Shot src={stills[active]} sizes="(min-width: 860px) 42vw, 92vw" tint={false} position="center 35%" /></div>
            <span aria-hidden>Task 0{active + 1} / 06</span>
            <b aria-live="polite">{tasks[active]}</b>
            <button type="button" aria-label="Preview next role" onClick={() => setActive(i => (i + 1) % CREW.length)}>→</button>
          </div>
        </div>
        <div>
          <ul>
            {CREW.map((c,i) => (
              <li key={c.href}>
                <Link href={c.href} data-active={active === i} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                  <span>0{i+1}</span><div><strong>{c.role}</strong><p>{c.job}</p></div><b>↗</b>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/agentic-video-editing" className={r.link}>How agentic editing works <span>↗</span></Link>
        </div>
      </div>
    </section>
  );
}
