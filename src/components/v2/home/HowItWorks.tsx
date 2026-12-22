import Image from "next/image";
import { CLIPS } from "../Shot";
import r from "./Reel.module.css";

const steps = [
  { title: "Add the footage.", text: "Bring in the whole shoot, or paste a video link. Broll indexes each take." },
  { title: "Direct the edit.", text: "Describe the pace, length and shots you want in your own words." },
  { title: "Take the timeline.", text: "Review the cut, export an MP4 or keep editing in Premiere, Resolve or Final Cut." },
];

export default function HowItWorks() {
  return (
    <section className={r.workflow} aria-labelledby="how-title">
      <div className={r.wrap}>
        <span className={r.label}>How it works</span>
        <h2 id="how-title">From shoot to <em>first cut.</em></h2>
        <ol>
          {steps.map((step,i) => (
            <li data-reel key={step.title}>
              <div aria-hidden className={r.process}>
                {i === 0 && <div className={r.fan}>
                  {[CLIPS.city, CLIPS.drone, CLIPS.interview].map(src =>
                    <div key={src}><Image src={src} alt="" fill sizes="240px" className="object-cover" /></div>
                  )}
                </div>}
                {i === 1 && <div className={r.brief}>
                  <div>{["Open on the skyline.", "Cut to the interview.", "Add captions."].map(line => <span key={line}>{line}</span>)}</div>
                </div>}
                {i === 2 && <div className={r.tracks}>
                  <span>V2</span><div><i /><i /></div>
                  <span>V1</span><div><i /><i /><i /></div>
                  <span>A1</span><div><i /></div>
                  <b />
                </div>}
              </div>
              <h3><span>0{i+1}</span>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
