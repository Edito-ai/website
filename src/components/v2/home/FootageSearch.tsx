"use client";

import { useState } from "react";
import Shot, { CLIPS } from "../Shot";
import { ArrowRight } from "../ui";
import r from "./Reel.module.css";
import s from "./FootageSearch.module.css";

const library = [
  { name: "Studio setup", time: "01:42", src: CLIPS.set, tags: "camera lights set behind scenes people film" },
  { name: "Alpine sunrise", time: "02:13", frame: 1, tags: "mountain peaks clouds sky sun morning golden light nature landscape" },
  { name: "City at night", time: "09:11", src: CLIPS.city, tags: "cars traffic lights road streets urban aerial skyline buildings" },
  { name: "Interview", time: "04:05", src: CLIPS.interview, tags: "speaker man talking face person microphone indoor" },
  { name: "Red jacket", time: "00:38", frame: 0, tags: "hiker mountain backpack person man hiking sunrise outdoors" },
  { name: "City from above", time: "07:20", src: CLIPS.drone, tags: "drone skyline aerial river urban buildings sunset" },
  { name: "Two people laughing", time: "08:32", src: CLIPS.podcast, tags: "podcast conversation smile laugh smiling friends man woman talking microphones" },
  { name: "Trail close-up", time: "05:42", frame: 2, tags: "boots shoes footsteps walking running hike hiking mountain dust" },
  { name: "On the ridge", time: "03:07", frame: 3, tags: "hiker mountain lake landscape wide nature person walking hills cliff outdoors" },
];

const examples = ["Red jacket", "City at night", "Two people laughing"];
const stopWords = new Set("the a an of by at in with and on where there is that me show find shot shots clip clips all for".split(" "));
const words = (text: string) => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];

// Match the sample library's local descriptions, independently of the product search API.
function search(query: string) {
  const terms = words(query).filter(word => !stopWords.has(word));
  if (!terms.length) return [];
  return library.flatMap((item, i) => {
    const tags = words(item.name + " " + item.tags);
    return terms.every(term => tags.some(tag => tag.startsWith(term))) ? [i] : [];
  });
}

export default function FootageSearch() {
  const [query, setQuery] = useState(examples[0]);
  const [position, setPosition] = useState(0);
  const matches = search(query);
  const active = matches[position];
  const result = library[active];
  function update(value: string) {
    setQuery(value);
    setPosition(0);
  }

  return (
    <section className={s.scene} id="shot-search" aria-labelledby="search-title">
      <div className={`${r.wrap} ${s.layout}`}>
        <div>
          <span className={r.label}>Footage search  /  Demo</span>
          <h2 id="search-title">Find the shot <em>in your head.</em></h2>
          <p>Broll AI indexes what it sees and hears. Try a few keywords against these nine sample shots.</p>
          <div className={s.field}>
            <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <circle cx="8" cy="8" r="6" /><path d="m13 13 5 5" />
            </svg>
            <input aria-label="Search sample footage" type="search" value={query} placeholder="Try mountain or city"
              maxLength={70} onChange={e => update(e.target.value)}
              onKeyDown={e => {if (e.key === "Enter" && matches.length > 1) setPosition((position + 1) % matches.length);}} />
          </div>
          <div className={s.examples}>
            {examples.map(text => <button key={text} aria-pressed={text === query} onClick={() => update(text)}>{text}</button>)}
          </div>
        </div>
        <div className={s.display} data-reel>
          <div className={s.sheet} data-row={result && Math.floor(active / 3)} data-col={result && active % 3} aria-hidden>
            {library.map((item,i) => (
              <div className={s.cell} data-selected={active === i} data-dim={!!result && !matches.includes(i)} key={item.name}>
                {item.src ? <Shot src={item.src} sizes="(max-width:850px) 60vw, 30vw" position="center 34%" tint={false}/>
                  : <div className={s.alpine} data-frame={item.frame} />}
                <span>{item.time}</span>
              </div>
            ))}
          </div>
          <div className={s.result}>
            <div role="status">{result ? <><span>{position + 1} / {matches.length}</span> {result.name} · {result.time}</>
              : query.trim() ? "No match. Try mountain or city." : "9 shots in the sample library"}</div>
            {matches.length > 1 && <button aria-label="Next matching shot" onClick={() => setPosition((position + 1) % matches.length)}>
              <ArrowRight size={18} />
            </button>}
          </div>
        </div>
      </div>
    </section>
  );
}
