import type { Metadata } from "next";
import PageShell from "@/components/v2/PageShell";
import Faq from "@/components/v2/Faq";
import CtaBand from "@/components/v2/CtaBand";
import { ArrowLink, MainCtas } from "@/components/v2/ui";
import { AGENTIC_FAQS, FEATURES } from "@/lib/features";
import { breadcrumbJsonLd, faqPageJsonLd, webPageJsonLd } from "@/lib/site";

const PATH = "/agentic-video-editing";
const TITLE = "Agentic Video Editing — The AI Post-Production Team | Broll AI";
const DESCRIPTION =
  "Agentic video editing means an AI agent makes the editorial decisions: story, multicam, B-roll, captions, copy and grade. See how Broll AI does it for production houses and creators.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, images: ["/opengraph-image.png"] },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    webPageJsonLd({ path: PATH, name: TITLE, description: DESCRIPTION }),
    breadcrumbJsonLd("Agentic video editing", PATH),
    faqPageJsonLd(AGENTIC_FAQS, PATH),
  ],
};

// Each row is a job a post-production team normally staffs, and the agent now covers.
const CREW = [
  { role: "Assistant editor", job: "Watches and logs every take, then assembles the story cut.", replaces: "Hours of scrubbing and logging", href: "/ai-video-editor" },
  ...FEATURES.map((f) => ({
    role: f.role.charAt(0) + f.role.slice(1).toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()).replace("B-Roll", "B-roll"),
    job: f.does[0].body,
    replaces: f.name,
    href: `/features/${f.slug}`,
  })),
  { role: "Colorist", job: "Applies one consistent grade across every camera.", replaces: "Shot-by-shot grading", href: "/product" },
  { role: "Finishing handoff", job: "Exports an MP4, or timeline XML for Premiere Pro, DaVinci Resolve and Final Cut Pro.", replaces: "Re-conforming for the finisher", href: "/product" },
];

const h2 = "m-0 text-[clamp(28px,3.2vw,42px)] leading-[1.1] font-semibold tracking-[-0.035em] text-balance";

export default function AgenticVideoEditingPage() {
  return (
    <PageShell jsonLd={structuredData}>
      <section className="mx-auto box-border flex max-w-[1100px] flex-col gap-6 px-5 pt-14 pb-14 sm:px-6 md:pt-24 md:pb-20 lg:px-10">
        <span className="eyebrow">AGENTIC VIDEO EDITING</span>
        <h1 className="m-0 text-[clamp(38px,6vw,84px)] leading-[1.02] font-semibold tracking-[-0.05em] text-balance">
          Your AI post-production team, in one agent.
        </h1>
        <p className="m-0 max-w-[680px] text-[clamp(17px,1.6vw,20px)] leading-[1.55] text-soft">
          Agentic video editing is an AI that makes the editorial calls: which moments to use, how to pace the story, where
          the B-roll goes. Broll AI takes raw footage to a finished first cut for production houses and creator teams.
        </p>
        <div className="flex flex-wrap gap-3">
          <MainCtas chatLabel="Try Broll AI in Chat" />
        </div>
      </section>

      <section className="border-t border-line-2">
        <div className="mx-auto box-border flex max-w-[1440px] flex-col gap-10 px-5 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="flex flex-col gap-3">
            <h2 className={h2}>The crew you would normally hire, as one run.</h2>
            <p className="m-0 max-w-[620px] text-[17px] leading-[1.7] text-soft">
              A post-production job is a handful of roles passing a project along. The agent covers each handoff in a single
              run.
            </p>
          </div>
          <div className="overflow-hidden rounded-[20px] border border-line">
            <div className="hidden grid-cols-[1.1fr_2fr_1.2fr] gap-6 bg-surface px-6 py-4 font-mono text-xs text-muted md:grid">
              <span>ROLE</span>
              <span>WHAT THE AGENT DOES</span>
              <span>INSTEAD OF</span>
            </div>
            <ul className="m-0 list-none p-0">
              {CREW.map((c) => (
                <li key={c.role} className="border-t border-line-2 first:border-t-0 md:border-t md:first:border-t">
                  <a
                    href={c.href}
                    className="grid min-h-14 grid-cols-1 gap-1 px-5 py-4 transition-colors hover:bg-surface md:grid-cols-[1.1fr_2fr_1.2fr] md:items-center md:gap-6 md:px-6"
                  >
                    <span className="text-[17px] font-semibold">{c.role}</span>
                    <span className="text-[15px] leading-relaxed text-soft">{c.job}</span>
                    <span className="text-[14px] text-muted">{c.replaces}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line-2 bg-bg-2">
        <div className="mx-auto box-border flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-5 py-14 sm:px-6 lg:px-10">
          <div className="flex max-w-[620px] flex-col gap-3">
            <h2 className={h2}>Not a clipping tool.</h2>
            <p className="m-0 text-[17px] leading-[1.7] text-soft">
              Clipping tools cut highlights out of a finished video. Broll AI starts earlier, from raw footage, and delivers the
              whole edit. It still clips long videos and streams when that is the job.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <ArrowLink href="/ai-editing-vs-manual-editing">AI editing vs. manual editing</ArrowLink>
            <ArrowLink href="/broll-vs-b-roll-generators">Broll AI vs. B-roll generators</ArrowLink>
            <ArrowLink href="/ai-video-editor-for-production-houses">For production houses</ArrowLink>
          </div>
        </div>
      </section>

      <Faq eyebrow="FAQ" heading="Agentic video editing, answered." items={AGENTIC_FAQS} />
      <CtaBand heading="Hand the first cut to the agent." secondaryLabel="See all capabilities" secondaryHref="/product" />
    </PageShell>
  );
}
