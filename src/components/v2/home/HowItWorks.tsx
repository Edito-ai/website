import Link from "next/link";
import { ArrowRight, Btn, ByDevice, CHAT_URL, DOWNLOAD_CTA, DownloadIcon } from "@/components/v2/ui";

/**
 * A light "daylight" band between two dark sections: the three steps a creator
 * actually takes. Numbered because it is a real sequence.
 */

const EXPORTS = ["MP4", "Premiere Pro", "DaVinci Resolve", "Final Cut Pro"];

function Card({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <li className="flex flex-col gap-5 rounded-[28px] border border-line bg-surface p-6 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-full bg-crimson font-mono text-sm font-semibold text-white">{n}</span>
        <h3 className="m-0 text-[22px] font-semibold tracking-[-0.03em] text-ink">{title}</h3>
      </div>
      {children}
    </li>
  );
}

export default function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="border-t border-line-2 bg-bg-2 text-ink">
      <div className="mx-auto box-border flex max-w-[1440px] flex-col gap-12 px-5 py-16 sm:px-6 sm:py-24 lg:px-10">
        <h2 id="how-title" className="m-0 max-w-[820px] text-[clamp(32px,4.4vw,60px)] leading-[1.04] font-semibold tracking-[-0.045em] text-balance">
          Three steps. No timeline to learn.
        </h2>

        <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
          <Card n="1" title="Add your footage">
            <div className="grid flex-1 place-items-center rounded-2xl border-2 border-dashed border-line-strong bg-bg px-4 py-8 text-center">
              <div className="flex flex-col items-center gap-2 text-soft">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
                </svg>
                <span className="text-[15px] font-medium">Drop files or paste a link</span>
                <span className="font-mono text-xs text-muted">C0147.MP4 · A002_09.MOV</span>
              </div>
            </div>
          </Card>
          <Card n="2" title="Say what you want">
            <div className="flex flex-1 flex-col justify-between gap-4 rounded-2xl border border-line bg-bg p-5 text-ink">
              <p className="m-0 text-[16px] leading-relaxed">
                Make a 10-minute video from this interview. Add B-roll and bold captions.
                <span className="cut-caret ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-[#FF5C70]" />
              </p>
              <span className="self-end rounded-full bg-crimson px-3 py-1 font-mono text-xs">Run</span>
            </div>
          </Card>
          <Card n="3" title="Review and export">
            <div className="flex flex-1 flex-col justify-between gap-4 rounded-2xl bg-bg p-5">
              <p className="m-0 text-[15px] leading-relaxed text-soft">Change anything in plain language, then send it where you finish.</p>
              <div className="flex flex-wrap gap-2">
                {EXPORTS.map((e) => (
                  <span key={e} className="rounded-full border border-line-strong bg-surface-2 px-3 py-1.5 text-[13px] font-medium text-ink-2">
                    {e}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </ol>

        <div className="flex flex-wrap items-center gap-3">
          <ByDevice
            desktop={
              <>
                <Btn href={DOWNLOAD_CTA.href} className="btn-lg">
                  <DownloadIcon />
                  Download Broll AI
                </Btn>
                <a href={CHAT_URL} className="btn btn-ghost btn-lg">
                  Try in your browser
                </a>
              </>
            }
            other={
              <>
                <Btn href={CHAT_URL} className="btn-lg">
                  Try Broll AI in your browser
                  <ArrowRight />
                </Btn>
                <Link href={DOWNLOAD_CTA.href} className="btn btn-ghost btn-lg">
                  <DownloadIcon />
                  Get the desktop app
                </Link>
              </>
            }
          />
        </div>
      </div>
    </section>
  );
}
