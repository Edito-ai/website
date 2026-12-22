import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import ReelMotion from "@/components/v2/home/ReelMotion";
import r from "@/components/v2/home/Reel.module.css";
import StudioHero from "@/components/v2/home/StudioHero";
import LayerStack from "@/components/v2/home/LayerStack";
import CrewSheet from "@/components/v2/home/CrewSheet";
import HowItWorks from "@/components/v2/home/HowItWorks";
import FootageSearch from "@/components/v2/home/FootageSearch";
import ProductTabs from "@/components/v2/home/ProductTabs";
import Film from "@/components/v2/home/Film";
import Shot, { CLIPS } from "@/components/v2/Shot";
import { MainCtas, CHAT_URL } from "@/components/v2/ui";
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
      <main className={r.home}>
        <ReelMotion />
        <StudioHero />
        <section aria-label="Works with" data-reel className={r.partners}>
          <span className={r.label}>Exports to &amp; works with</span>
          <div className={r.rail}>
            {[0, 1].map(n => (
              <ul key={n} aria-hidden={n === 1}>
                {WORKS_WITH.map(w => <li key={w}><i />{w}</li>)}
              </ul>
            ))}
          </div>
        </section>

        <HowItWorks />
        <FootageSearch />
        <LayerStack />
        <CrewSheet />
        <Film />

        <section className={r.cost} aria-labelledby="cost-title">
          <div className={r.wrap}>
            <div>
              <span className={r.label}>Cost per edit</span>
              <h2 id="cost-title">How far does your <em>budget go?</em></h2>
              <p>Our estimate compares one Broll AI edit with the same job run directly through general-purpose AI models.</p>
              <Link href="/pricing" className={r.link}>See monthly plans <span>↗</span></Link>
            </div>
            <div data-reel className={r.meters}>
              <div className={r.readout}>
                <strong><span data-count={maxCost}>{maxCost}</span>×</strong>
                <span>Largest estimated<br />cost difference</span>
              </div>
              {COST.map((c, i) => (
                <div className={r.meter} key={c.name}>
                  <span>{c.name}</span><b>{i ? "~" : ""}{c.mult}×</b>
                  <div><i style={{ width: c.mult / maxCost * 100 + "%", animationDelay: i * 120 + "ms" }} /></div>
                </div>
              ))}
              <small>Relative estimates based on public API rates. Actual costs vary by project.</small>
            </div>
          </div>
        </section>

        <section className={r.compare} aria-labelledby="compare-title">
          <div className={r.wrap}>
            <span className={r.label}>The first cut</span>
            <h2 id="compare-title">Manual editing <em>vs. Broll AI.</em></h2>
            <div className={r.race} data-reel>
              <div>Manual <b>~8 hours</b><i /></div>
              <div>Broll AI <b>~12 minutes</b><i /></div>
            </div>
            <div className={r.legend} aria-hidden><span>Editing task</span><span>Manual</span><span>Broll AI</span></div>
            <dl className={r.rows}>
              {COMPARE.map(row => (
                <div key={row.step} data-reel>
                  <dt>{row.step}</dt>
                  <dd><span className="sr-only">Manual editing. </span>{row.manual}</dd>
                  <dd><span className="sr-only">Broll AI. </span>{row.broll}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={r.cases} aria-labelledby="uc-title">
          <div className={r.wrap}>
            <span className={r.label}>Who it’s for</span>
            <h2 id="uc-title">What do you <em>shoot?</em></h2>
            <ul className={r.posters}>
              {USE_CASES.map((u,i) => (
                <li key={u.title} data-reel>
                  <Link href={u.href}>
                    <div><Shot src={u.src} sizes="(min-width: 950px) 35vw, 96vw" tint={false} /></div>
                    <span>0{i + 1} <b>↗</b></span>
                    <strong>{u.title}</strong>
                    <p>{u.desc}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="products" data-reel className={r.products} aria-labelledby="products-title">
          <div className={r.wrap}>
            <span className={r.label}>Get Broll AI</span>
            <h2 id="products-title">Choose your <em>workspace.</em></h2>
            <ProductTabs />
          </div>
        </section>

        <section className={r.questions} id="faq" aria-labelledby="faq-heading">
          <div className={r.wrap}>
            <div>
              <span className={r.label}>FAQ</span>
              <h2 id="faq-heading">Before you <em>roll.</em></h2>
              <a href={CHAT_URL} className={r.link}>Ask in Chat <span>↗</span></a>
            </div>
            <div className={r.qa}>
              {FAQS.map((item,i) => (
                <details key={item.q} data-reel open={i === 0}>
                  <summary><span>{String(i + 1).padStart(2, "0")}</span>{item.q}<i /></summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section data-reel className={r.outro} aria-labelledby="outro-title">
          <div className={r.sunset} aria-hidden />
          <span className={r.label}>Start a project</span>
          <h2 id="outro-title">Your footage.<br /><em>Your move.</em></h2>
          <div className={r.actions}><MainCtas /></div>
          <Link href="/product" className={r.link}>Explore the product <span>↗</span></Link>
        </section>
      </main>
      <div className={r.credits} data-reel><Footer /></div>
    </>
  );
}
