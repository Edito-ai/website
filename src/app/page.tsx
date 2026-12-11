import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import CtaBand from "@/components/v2/CtaBand";
import HeroScrub from "@/components/v2/home/HeroScrub";
import LayerStack from "@/components/v2/home/LayerStack";
import CrewSheet from "@/components/v2/home/CrewSheet";
import CutDemo from "@/components/v2/home/CutDemo";
import HowItWorks from "@/components/v2/home/HowItWorks";
import ProductTabs from "@/components/v2/home/ProductTabs";
import Film from "@/components/v2/home/Film";
import Ruler from "@/components/v2/Ruler";
import Shot, { CLIPS } from "@/components/v2/Shot";
import { MainCtas, SectionHead, Wrap } from "@/components/v2/ui";
import Faq from "@/components/v2/Faq";
import { FAQS } from "@/lib/faqs";
import { SITE_ALT_NAMES, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL, faqPageJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: SITE_ALT_NAMES,
      url: SITE_URL,
      logo: `${SITE_URL}/broll-logo.png`,
      slogan: SITE_TAGLINE,
      memberOf: {
        "@type": "Organization",
        name: "Google for Startups",
        url: "https://startup.google.com/",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: SITE_ALT_NAMES,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      alternateName: SITE_ALT_NAMES,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      applicationCategory: "MultimediaApplication",
      applicationSubCategory: "AI video editing software",
      operatingSystem: "Web, Windows, macOS (DaVinci Resolve plugin)",
      audience: { "@type": "Audience", audienceType: "YouTubers, content creators, podcasters, production houses and agencies" },
      featureList: [
        "Agentic AI video editing from raw footage",
        "AI multicam editing",
        "AI B-roll placement from your own footage",
        "Auto captions in every language",
        "AI colour grading",
        "AI lip sync for dubbing",
        "Titles, hooks and descriptions drafted from the cut",
        "Export to MP4 or timeline XML for Premiere Pro, DaVinci Resolve and Final Cut Pro",
      ],
      downloadUrl: `${SITE_URL}/download`,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "HowTo",
      name: "How to edit a video with Broll AI",
      step: [
        { "@type": "HowToStep", name: "Add your footage", text: "Drop raw files or paste a link into Broll AI." },
        { "@type": "HowToStep", name: "Say what you want", text: "Describe the video in plain language, for example a 10-minute cut with B-roll and bold captions." },
        { "@type": "HowToStep", name: "Review and export", text: "Change anything in plain language, then export an MP4 or timeline XML for Premiere Pro, DaVinci Resolve or Final Cut Pro." },
      ],
    },
    faqPageJsonLd(FAQS, "/"),
    {
      "@type": "VideoObject",
      name: "Broll AI — 300 clips, 12 minutes",
      description:
        "Watch Broll AI turn a full shoot into a first cut — before anyone opens a timeline.",
      thumbnailUrl: `${SITE_URL}/film/film-poster.webp`,
      contentUrl: `${SITE_URL}/film/broll-film.mp4`,
      uploadDate: "2026-10-08",
      duration: "PT1M20S",
    },
  ],
};

const WORKS_WITH = ["Premiere Pro", "DaVinci Resolve", "Final Cut Pro", "YouTube", "Windows", "macOS"];



const COMPARE = [
  { step: "Watching footage", manual: "Hours of scrubbing every take", broll: "Indexed automatically, frame by frame" },
  { step: "Finding moments", manual: "Manual logs and markers", broll: "Semantic search by description" },
  { step: "First cut assembly", manual: "Built clip by clip on the timeline", broll: "Drafted from a single prompt" },
  { step: "Captions", manual: "Typed and re-synced by hand", broll: "Styled, and stay synced as you edit" },
  { step: "Color", manual: "Graded shot by shot", broll: "One consistent grade across cameras" },
  { step: "House style", manual: "Rebuilt by hand for every video", broll: "Copied from a reference video" },
  { step: "Clipping long videos", manual: "Scrub hours of VOD for highlights", broll: "Paste a link, get captioned clips" },
  { step: "Handoff", manual: "Re-conform for the finishing editor", broll: "Timeline XML for Premiere, Resolve or FCP" },
];

// Relative cost per edit — Broll AI's own estimate from publicly listed API rates.
const COST = [
  { name: "Broll AI", mult: 1 },
  { name: "Sonnet 5.5 · GPT 6.1", mult: 17 },
  { name: "Opus 5.5 · GPT Astra", mult: 32 },
  { name: "Fable 5.1", mult: 81 },
];

const USE_CASES = [
  { title: "YouTubers", desc: "Upload the shoot. Get the video.", src: CLIPS.interview, href: "/ai-video-editor-for/youtubers" },
  { title: "Podcasters", desc: "Full episodes and clips, captioned.", src: CLIPS.podcast, href: "/ai-video-editor-for/podcasters" },
  { title: "Shorts and Reels", desc: "Vertical cuts from long videos.", src: CLIPS.creator, href: "/ai-video-editor-for/short-form-creators" },
  { title: "Production houses", desc: "Many projects, one consistent style.", src: CLIPS.set, href: "/ai-video-editor-for-production-houses" },
];


export default function Home() {
  const maxCost = Math.max(...COST.map((c) => c.mult));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <main className="overflow-x-clip">
        {/* HERO: centered stack on phones and tablets, split layout on laptops */}
        <section className="mx-auto box-border flex max-w-[1440px] flex-col items-center px-5 pt-10 pb-20 text-center sm:px-6 sm:pt-14 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16 lg:px-10 lg:pt-14 lg:pb-24 lg:text-left">
          <div className="flex flex-col items-center lg:items-start">
            <h1 className="font-display m-0 max-w-[1100px] text-[clamp(44px,13.4vw,60px)] leading-[1.02] font-bold tracking-[-0.045em] text-balance sm:text-[clamp(44px,6vw,92px)] lg:text-[clamp(44px,5.4vw,88px)] lg:leading-[0.98]">
              <span className="lg:block">Edit your video</span>{" "}
              <span className="relative my-[0.04em] inline-block rounded-[0.16em] bg-crimson px-[0.26em] pb-[0.06em] text-white lg:my-[0.08em]">
                <span aria-hidden className="absolute top-1/2 left-[0.07em] h-[52%] w-[0.07em] -translate-y-1/2 rounded-full bg-white/70" />
                <span aria-hidden className="absolute top-1/2 right-[0.07em] h-[52%] w-[0.07em] -translate-y-1/2 rounded-full bg-white/70" />
                in minutes,
              </span>{" "}
              <span className="text-dim lg:block">not days.</span>
            </h1>

            <p className="mx-auto mt-6 mb-0 max-w-[520px] text-[clamp(17px,1.4vw,20px)] leading-[1.55] text-ink-2 sm:mt-8 lg:mx-0 lg:max-w-[480px]">
              The AI video editor that turns raw footage into a finished cut, with B-roll, captions and grade.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-3 max-sm:w-full max-sm:flex-col lg:justify-start [&>*]:max-sm:w-full">
              <MainCtas large />
            </div>

            <p className="mx-auto mt-6 mb-0 max-w-[340px] text-balance text-[14px] leading-relaxed text-soft sm:max-w-none lg:hidden">
              Trusted by <span className="font-semibold text-ink">2,000+ creators</span> and{" "}
              <span className="font-semibold text-ink">20+ production houses</span>, with{" "}
              <span className="font-semibold text-ink">300M+ monthly views</span>.
            </p>

            <dl className="m-0 mt-9 hidden w-full max-w-[520px] grid-cols-3 gap-4 border-t border-line pt-6 lg:grid">
              {[
                { stat: "2,000+", label: "creators" },
                { stat: "20+", label: "production houses" },
                { stat: "300M+", label: "monthly views" },
              ].map((p) => (
                <div key={p.label} className="flex flex-col gap-1">
                  <dt className="font-display order-2 text-[13px] leading-tight text-soft">{p.label}</dt>
                  <dd className="font-display m-0 text-[clamp(26px,2.6vw,38px)] leading-none font-bold tracking-[-0.03em]">{p.stat}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-14 w-full max-w-[1040px] sm:mt-16 lg:mt-0 lg:max-w-none">
            <HeroScrub />
          </div>
        </section>

        {/* WORKS WITH */}
        <section aria-label="Works with" className="pt-2 pb-14">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-[22px]">
            <span className="font-mono text-xs tracking-[0.08em] text-muted">EXPORTS TO AND WORKS WITH</span>
            <div className="marquee w-full overflow-hidden">
              <ul className="marquee-track m-0 flex w-max list-none gap-x-14 p-0">
                {[...WORKS_WITH, ...WORKS_WITH].map((w, i) => (
                  <li
                    key={i}
                    aria-hidden={i >= WORKS_WITH.length}
                    className="text-[clamp(20px,2.2vw,28px)] font-semibold tracking-[-0.02em] whitespace-nowrap text-dim transition-colors hover:text-ink"
                  >
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <CutDemo />

        <HowItWorks />

        {/* COST */}
        <section aria-labelledby="cost-title" className="border-t border-line-2 bg-bg-2">
          <div className="mx-auto box-border grid max-w-[1440px] items-center gap-10 px-5 py-16 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 lg:px-10">
            <div className="flex flex-col gap-6">
              <h2 id="cost-title" className="h-section">
                The same edit. <span className="text-grad">A fraction of the cost.</span>
              </h2>
              <p className="m-0 max-w-[520px] text-[17px] leading-relaxed text-soft">
                Prompting GPT or Claude yourself to edit a video burns tokens on every attempt. Broll AI is built for editing, so one
                edit costs far less.
              </p>
              <div className="flex items-baseline gap-3">
                <span className="text-grad text-[clamp(56px,7vw,96px)] leading-none font-semibold tracking-[-0.05em]">up to 81×</span>
                <span className="text-[17px] text-soft">cheaper per edit</span>
              </div>
            </div>
            <div data-reveal className="flex min-w-0 flex-col gap-5 rounded-[24px] border border-line bg-surface p-6 sm:p-8">
              <span className="mono-label">ESTIMATED COST PER EDIT · RELATIVE</span>
              {COST.map((c, i) => (
                <div key={c.name} className="flex flex-col gap-2">
                  <div className="flex justify-between gap-3 text-[15px]">
                    <span className={i === 0 ? "font-semibold" : ""}>{c.name}</span>
                    <span className={"font-mono " + (i === 0 ? "text-red" : "text-soft")}>{i === 0 ? "1×" : `~${c.mult}×`}</span>
                  </div>
                  <div className="h-3.5 rounded bg-[#1D2030]">
                    <div
                      data-bar
                      className="h-full min-w-2.5 rounded"
                      style={{
                        width: `${(c.mult / maxCost) * 100}%`,
                        background: i === 0 ? "#BE1E34" : "#565B74",
                        ["--bd" as string]: `${0.2 + i * 0.12}s`,
                      }}
                    />
                  </div>
                </div>
              ))}
              <p className="m-0 text-[13px] text-muted">
                Illustrative estimates from Broll AI&apos;s own comparison, based on publicly listed API rates. Actual costs vary.
              </p>
            </div>
          </div>
        </section>

        <Ruler pos="24%" tc="00:00:42:18" />

        <LayerStack />

        <CrewSheet />

        <Ruler pos="42%" tc="00:03:00:00" />

        <Film />

        {/* WHY TEAMS SWITCH */}
        <section className="mx-auto box-border flex max-w-[1440px] flex-col gap-10 px-6 lg:px-10 pt-4 pb-16 sm:pt-10 sm:pb-24 md:pb-[120px]">
          <SectionHead eyebrow="TC 00:07 — WHY TEAMS SWITCH" title="Manual editing vs. Broll AI." />
          <ul data-stagger className="m-0 flex list-none flex-col gap-2 p-0 sm:hidden">
            {COMPARE.map((r) => (
              <li key={r.step} className="flex flex-col gap-1 rounded-2xl border border-line bg-surface px-4 py-3.5">
                <span className="text-[15px] font-semibold">{r.step}</span>
                <span className="text-[13px] text-muted line-through decoration-dim">{r.manual}</span>
                <span className="flex gap-2 text-sm text-ink-2">
                  <span className="text-red">→</span>
                  {r.broll}
                </span>
              </li>
            ))}
            <li className="mt-1 flex items-center justify-between rounded-2xl border border-wine-line bg-wine/60 px-4 py-4 font-mono">
              <span className="text-sm text-soft line-through">~8 hours</span>
              <span className="text-xl text-red">~12 min</span>
            </li>
          </ul>
          <div className="hidden overflow-x-auto rounded-[20px] border border-line sm:block">
            <table className="w-full min-w-[640px] border-collapse text-[15px]">
              <thead>
                <tr className="bg-surface">
                  <th scope="col" className="px-6 py-[18px] text-left font-mono text-xs font-medium text-muted">STEP</th>
                  <th scope="col" className="px-6 py-[18px] text-left font-mono text-xs font-medium text-muted">MANUAL EDITING</th>
                  <th scope="col" className="px-6 py-[18px] text-left font-mono text-xs font-medium text-red">BROLL AI</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((r) => (
                  <tr key={r.step} className="border-t border-line-2">
                    <th scope="row" className="px-6 py-[18px] text-left font-semibold">{r.step}</th>
                    <td className="px-6 py-[18px] text-soft">{r.manual}</td>
                    <td className="px-6 py-[18px]">{r.broll}</td>
                  </tr>
                ))}
                <tr className="border-t border-line bg-surface">
                  <th scope="row" className="px-6 py-[22px] text-left font-semibold">Typical first cut</th>
                  <td className="px-6 py-[22px] font-mono text-xl text-soft">~8 hours</td>
                  <td className="px-6 py-[22px] font-mono text-xl text-red">~12 minutes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* USE CASES */}
        <section aria-labelledby="uc-title" className="mx-auto box-border flex max-w-[1440px] flex-col gap-10 px-5 py-16 sm:px-6 sm:py-24 lg:px-10">
          <h2 id="uc-title" className="h-section max-w-[820px]">Made for people who publish every week.</h2>
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {USE_CASES.map((u) => (
              <li key={u.title}>
                <Link
                  href={u.href}
                  className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl border border-line bg-surface p-6 transition-transform duration-300 hover:-translate-y-1 focus-visible:-translate-y-1 max-sm:aspect-[16/10]"
                >
                  <Shot src={u.src} position="center" sizes="(min-width: 1024px) 340px, 90vw" tint />
                  <span className="relative flex flex-col gap-1.5">
                    <span className="text-[22px] font-semibold tracking-[-0.03em]">{u.title}</span>
                    <span className="text-[15px] leading-snug text-ink-2">{u.desc}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* PRODUCTS */}
        <section id="products" aria-labelledby="products-title" className="border-t border-line-2 bg-bg-2">
          <Wrap className="flex flex-col items-center gap-10 pt-16 pb-20 sm:pt-24 sm:pb-28 md:pt-28 md:pb-[120px]">
            <SectionHead
              center
              id="products-title"
              eyebrow="TC 00:02 — PRODUCTS"
              title={<>The <span className="text-grad">Broll AI</span> ecosystem.</>}
              lede="Download Broll AI for Windows or DaVinci Resolve, with the same agent inside. It also runs in your browser. The Mac app is coming soon."
            />
            <ProductTabs />
          </Wrap>
        </section>

        <Faq eyebrow="FAQ" heading="AI video editing, answered." items={FAQS} />

        <CtaBand heading="Your next first cut is minutes away." />
      </main>
      <Footer />
    </>
  );
}
