import Image from "next/image";
import { CLIPS } from "../Shot";
import r from "./Reel.module.css";

const LAYERS = ["Footage", "Cuts", "B-roll", "Grade", "Captions"];

export default function LayerStack() {
  return (
    <section data-reel aria-labelledby="layers-title" className={r.layers}>
      <div className={r.stage}>
        <div className={r.wrap}>
          <div>
            <span className={r.label}>Inside the edit</span>
            <h2 id="layers-title">One shot. <br /><em>Five layers.</em></h2>
            <p>Keep the best take, cut the pauses and bring in a second angle. Color and captions tie the sequence together.</p>
            <ol>{LAYERS.map((label,i) => <li key={label}><span>0{i+1}</span>{label}</li>)}</ol>
          </div>
          <div className={r.space} aria-hidden>
            <div className={r.rig}>
              {/* 0 — footage */}
              <Plane label={LAYERS[0]} i={0}>
                <Image src={CLIPS.interview} alt="" fill sizes="620px" className="object-cover" style={{ objectPosition: "center 30%" }} />
              </Plane>
              {/* 1 — cuts */}
              <Plane label={LAYERS[1]} i={1} ghost>
                {[18, 41, 63, 82].map((x) => (
                  <span key={x} className="absolute inset-y-[8%] w-px border-l border-dashed border-white/70" style={{ left: `${x}%` }} />
                ))}
                <span className="absolute bottom-[6%] left-[3%] font-mono text-[9px] text-white/80 sm:text-[11px]">4 cuts</span>
              </Plane>
              {/* 2 — b-roll */}
              <Plane label={LAYERS[2]} i={2} ghost>
                <div className="absolute top-[8%] right-[5%] aspect-video w-[34%] overflow-hidden rounded-md border border-white/80">
                  <Image src={CLIPS.city} alt="" fill sizes="220px" className="object-cover" />
                </div>
              </Plane>
              {/* 3 — grade */}
              <Plane label={LAYERS[3]} i={3} ghost>
                <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,150,90,0.28),rgba(190,30,52,0.12)_50%,rgba(56,70,107,0.25))] mix-blend-screen" />
                <div className="absolute bottom-[8%] right-[4%] flex h-2 w-[30%] overflow-hidden rounded-full">
                  {["#262A3D", "#4B3F36", "#6B5340", "#8E6A4C", "#B58A62"].map((c) => (
                    <span key={c} className="flex-1" style={{ background: c }} />
                  ))}
                </div>
              </Plane>
              {/* 4 — captions */}
              <Plane label={LAYERS[4]} i={4} ghost>
                <div className="absolute bottom-[14%] left-1/2 -translate-x-1/2 rounded-md bg-bg px-2.5 py-1 text-[clamp(11px,2.2vw,20px)] font-bold whitespace-nowrap">
                  and that&apos;s when <span className="text-[#ff603f]">everything</span> changed
                </div>
              </Plane>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Plane({ i, ghost, children, label }: { i: number; ghost?: boolean; children: React.ReactNode; label: string }) {
  return (
    <div className={r.plane} style={{ ["--layer" as string]: i }}>
      {ghost && <div className={r.glass} />}
      <div className="absolute inset-0 overflow-hidden rounded-lg">{children}</div>
      <span className={r.planeTag}>{label}</span>
    </div>
  );
}
