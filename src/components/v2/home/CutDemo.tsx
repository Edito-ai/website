import Shot, { CLIPS } from "@/components/v2/Shot";

/**
 * "Raw pile → finished cut". A messy bin of camera files on the left, a real editor
 * window on the right whose tracks fill in as the playhead passes. Pure CSS motion
 * (see .cut-* in globals.css) and it holds a finished frame under reduced motion.
 */

const RAW = [
  { src: CLIPS.interview, file: "C0147.MP4", r: -4 },
  { src: CLIPS.set, file: "C0152.MP4", r: 3 },
  { src: CLIPS.city, file: "A002_09.MOV", r: -2 },
  { src: CLIPS.hands, file: "C0161.MP4", r: 4 },
  { src: CLIPS.drone, file: "DJI_0412.MP4", r: -3 },
  { src: CLIPS.interview, file: "C0166.MP4", r: 2 },
];

// Segments per track, as [start%, width%].
const V1: [number, number][] = [[0, 22], [23, 18], [42, 26], [69, 14], [84, 16]];
const BR: [number, number][] = [[10, 9], [46, 12], [72, 8]];
const CC: [number, number][] = [[2, 14], [18, 12], [34, 15], [51, 13], [66, 12], [80, 17]];

function Track({ label, segs, tone }: { label: string; segs: [number, number][]; tone: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-9 shrink-0 font-mono text-[11px] text-muted">{label}</span>
      <div className="relative h-7 flex-1 rounded-md bg-[#141726]">
        {segs.map(([l, w], i) => (
          <span
            key={i}
            className="cut-seg absolute top-0 h-full rounded-[5px]"
            style={{ left: `${l}%`, width: `${w}%`, background: tone, ["--i" as string]: i + l / 40 }}
          />
        ))}
      </div>
    </div>
  );
}

export default function CutDemo() {
  return (
    <section aria-labelledby="cut-title" className="border-t border-line-2">
      <div className="mx-auto box-border flex max-w-[1440px] flex-col gap-10 px-5 py-16 sm:px-6 sm:py-24 md:gap-14 lg:px-10">
        <div className="flex max-w-[760px] flex-col gap-4">
          <h2 id="cut-title" className="h-section">
            A shoot goes in.<br />
            <span className="text-grad">A finished cut comes out.</span>
          </h2>
          <p className="m-0 max-w-[560px] text-[17px] leading-relaxed text-soft">
            Broll AI watches every clip, picks the best moments and builds the timeline for you.
          </p>
        </div>

        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)] lg:gap-10">
          {/* the pile */}
          <div aria-hidden className="relative">
            <div className="grid grid-cols-3 gap-2.5">
              {RAW.map((c, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-1"
                  style={{ rotate: `${c.r}deg` }}
                >
                  <div className="relative aspect-video overflow-hidden rounded-lg border border-line-strong bg-[#1E2132]">
                    <Shot src={c.src} position="center" sizes="(min-width: 1024px) 140px, 30vw" />
                  </div>
                  <span className="font-mono text-[10px] text-muted">{c.file}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 mb-0 font-mono text-[13px] text-soft">
              Raw: <span className="text-ink">6h 40m</span> · <span className="text-ink">312 clips</span> · 3 cameras
            </p>
          </div>

          {/* the editor */}
          <div className="overflow-hidden rounded-3xl border border-line-strong bg-surface shadow-[0_40px_100px_-40px_rgba(190,30,52,0.55)]">
            <div className="flex items-center justify-between border-b border-line-2 px-4 py-3">
              <div aria-hidden className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-[#33384E]" />
                <span className="size-2.5 rounded-full bg-[#33384E]" />
                <span className="size-2.5 rounded-full bg-[#33384E]" />
              </div>
              <span className="font-mono text-xs text-soft">interview_day2 · cut v1</span>
              <span className="font-mono text-xs text-red">11:48</span>
            </div>
            <div className="grid gap-4 p-4 sm:p-5">
              <div className="relative aspect-video overflow-hidden rounded-xl bg-[#1E2132]">
                <Shot src={CLIPS.interview} position="center" sizes="(min-width: 1024px) 640px, 90vw" />
                <div className="cut-cap absolute inset-x-0 bottom-[8%] text-center">
                  <span className="rounded-md bg-bg px-2.5 py-1 text-[clamp(13px,1.6vw,20px)] font-bold">
                    that&apos;s when <span className="text-red">everything</span> changed
                  </span>
                </div>
              </div>
              <div aria-hidden className="relative flex flex-col gap-2">
                <Track label="V1" segs={V1} tone="#565B74" />
                <Track label="B-ROLL" segs={BR} tone="#BE1E34" />
                <Track label="CC" segs={CC} tone="#33384E" />
                <span className="cut-head pointer-events-none absolute top-0 -bottom-1 w-0.5 bg-red shadow-[0_0_12px_2px_rgba(255,92,112,0.7)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
