import Link from "next/link";
import { SectionHead, Wrap } from "@/components/v2/ui";

// A call sheet: the crew a post-production job normally staffs, each covered by the agent.
const CREW = [
  { role: "Assistant editor", job: "Watches every take, builds the story.", href: "/ai-video-editor" },
  { role: "Multicam editor", job: "Syncs angles, cuts to the speaker.", href: "/features/multicam-editing" },
  { role: "B-roll researcher", job: "Finds shots in your library.", href: "/features/ai-broll" },
  { role: "Caption artist", job: "Styled captions, every language.", href: "/features/ai-captions" },
  { role: "Copywriter", job: "Writes titles and descriptions.", href: "/features/ai-content-writing" },
  { role: "Colorist", job: "One look across cameras.", href: "/product" },
];

export default function CrewSheet() {
  return (
    <section id="crew" aria-labelledby="crew-title" className="border-t border-line-2 bg-bg-2">
      <Wrap className="flex flex-col gap-10 py-16 sm:py-24 md:py-[120px]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHead
            id="crew-title"
            eyebrow="THE CREW"
            title="Six roles. One agent run."
          />
          <Link href="/agentic-video-editing" className="link-arrow text-base">
            What is agentic video editing? →
          </Link>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 overflow-hidden rounded-[20px] border border-line bg-line p-0 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: 1 }}>
          {CREW.map((c) => (
            <li key={c.role} className="bg-surface">
              <Link
                href={c.href}
                className="flex h-full min-h-[132px] flex-col gap-2 px-6 py-6 transition-colors hover:bg-surface-2 focus-visible:bg-surface-2"
              >
                <span className="text-lg font-semibold tracking-[-0.02em]">{c.role}</span>
                <span className="text-[15px] leading-relaxed text-soft">{c.job}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
