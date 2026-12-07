import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/v2/PageShell";
import Faq from "@/components/v2/Faq";
import CtaBand from "@/components/v2/CtaBand";
import Shot, { CLIPS } from "@/components/v2/Shot";
import { ArrowLink, MainCtas } from "@/components/v2/ui";
import { FEATURES, getFeature, type Feature } from "@/lib/features";
import { breadcrumbJsonLd, faqPageJsonLd, webPageJsonLd } from "@/lib/site";

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const f = getFeature(slug);
  if (!f) return {};
  const path = `/features/${f.slug}`;
  return {
    title: { absolute: f.title },
    description: f.description,
    alternates: { canonical: path },
    openGraph: { title: f.title, description: f.description, url: path, images: ["/opengraph-image.png"] },
  };
}

/** A small DOM mock per feature, so each page shows what the agent produces. */
function Visual({ slug }: { slug: Feature["slug"] }) {
  if (slug === "multicam-editing") {
    const angles = [
      { src: CLIPS.interview, label: "CAM A · WIDE", on: false },
      { src: CLIPS.set, label: "CAM B · HOST", on: true },
      { src: CLIPS.city, label: "CAM C · GUEST", on: false },
    ];
    // Which angle is live across the sequence: index into `angles`.
    const cuts = [0, 1, 1, 2, 1, 0, 2, 2, 1, 1, 0, 1];
    return (
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2">
          {angles.map((a) => (
            <div
              key={a.label}
              className={
                "relative aspect-video overflow-hidden rounded-xl bg-[#1E2132] " +
                (a.on ? "border-[1.5px] border-crimson" : "border border-line-strong")
              }
            >
              <Shot src={a.src} position="center" sizes="(min-width: 768px) 140px, 30vw" />
              <span className="absolute bottom-1.5 left-2 rounded bg-bg/80 px-1.5 py-0.5 font-mono text-[10px] max-sm:text-[9px]">
                {a.label}
              </span>
            </div>
          ))}
        </div>
        <div aria-hidden className="flex h-9 gap-[3px]">
          {cuts.map((c, i) => (
            <span
              key={i}
              className="flex-1 rounded-[3px]"
              style={{ background: c === 1 ? "#BE1E34" : c === 0 ? "#33384E" : "#565B74" }}
            />
          ))}
        </div>
        <span className="font-mono text-xs text-muted">3 angles synced · 12 cuts · follows the speaker</span>
      </div>
    );
  }
  if (slug === "ai-broll") {
    return (
      <div className="flex flex-col gap-3">
        <div className="relative aspect-video overflow-hidden rounded-xl border border-line-strong bg-[#1E2132]">
          <Shot src={CLIPS.interview} position="center" sizes="(min-width: 768px) 420px, 90vw" />
          <div className="absolute right-3 bottom-3 aspect-video w-[34%] overflow-hidden rounded-lg border-[1.5px] border-crimson">
            <Shot src={CLIPS.city} position="center" sizes="140px" />
          </div>
        </div>
        <div aria-hidden className="flex h-9 gap-[3px]">
          {[0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1, 1].map((c, i) => (
            <span key={i} className="flex-1 rounded-[3px]" style={{ background: c ? "#BE1E34" : "#33384E" }} />
          ))}
        </div>
        <div className="rounded-[10px] border border-line-strong px-3 py-2.5 font-mono text-[13px] text-ink-2">
          city at night, wide <span className="text-muted">· 4 matches in your library</span>
        </div>
      </div>
    );
  }
  if (slug === "ai-captions") {
    return (
      <div className="flex flex-col gap-3">
        <div className="relative mx-auto aspect-[9/14] w-[56%] max-w-[220px] overflow-hidden rounded-xl border border-line-strong bg-[#1E2132]">
          <Shot src={CLIPS.creator} position="center" sizes="220px" />
          <span className="absolute top-[64%] left-1/2 -translate-x-1/2 rounded bg-bg px-2 py-1 text-sm font-bold whitespace-nowrap">
            this changes <span className="text-red">everything</span>
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <span className="chip">EN</span>
          <span className="chip chip-hot">HI</span>
          <span className="chip">ES</span>
          <span className="chip">PT</span>
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-2.5 font-mono text-[13px]">
      <span className="text-muted">DRAFTED FROM THE FINAL CUT</span>
      {[
        ["TITLE", "I let an AI edit my whole shoot"],
        ["HOOK", "Three cameras, six hours, one prompt."],
        ["DESCRIPTION", "What happens when the first cut is done before you sit down."],
      ].map(([k, v]) => (
        <div key={k} className="flex flex-col gap-1 rounded-[10px] bg-[#181A27] px-3.5 py-3">
          <span className="text-red">{k}</span>
          <span className="text-ink-2">{v}</span>
        </div>
      ))}
    </div>
  );
}

const h2 = "m-0 text-[clamp(28px,3.2vw,42px)] leading-[1.1] font-semibold tracking-[-0.035em] text-balance";

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = getFeature(slug);
  if (!f) notFound();
  const path = `/features/${f.slug}`;
  const others = FEATURES.filter((x) => x.slug !== f.slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      webPageJsonLd({ path, name: f.title, description: f.description }),
      breadcrumbJsonLd(f.name, path),
      faqPageJsonLd(f.faqs, path),
      {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: `How to use ${f.keyword} in Broll`,
        step: f.steps.map((st) => ({ "@type": "HowToStep", name: st.title, text: st.body })),
      },
    ],
  };

  return (
    <PageShell jsonLd={structuredData}>
      <section className="mx-auto box-border flex max-w-[1440px] flex-wrap items-center gap-10 px-5 pt-14 pb-14 sm:px-6 md:gap-14 md:pt-24 md:pb-[72px] lg:px-10">
        <div className="flex flex-[1_1_480px] flex-col gap-6">
          <span className="eyebrow">{f.role}</span>
          <h1 className="m-0 text-[clamp(36px,5.2vw,72px)] leading-[1.03] font-semibold tracking-[-0.045em] text-balance">
            {f.h1}
          </h1>
          <p className="m-0 max-w-[560px] text-[clamp(17px,1.5vw,19px)] leading-[1.55] text-soft">{f.lede}</p>
          <div className="flex flex-wrap gap-3">
            <MainCtas chatLabel="Try Broll in Chat" />
          </div>
        </div>
        <div aria-hidden className="flex-[1_1_380px] rounded-3xl border border-line bg-surface p-5 sm:p-7">
          <Visual slug={f.slug} />
        </div>
      </section>

      <section className="border-t border-line-2">
        <div className="mx-auto box-border flex max-w-[1440px] flex-col gap-10 px-5 py-16 sm:px-6 md:py-24 lg:px-10">
          <h2 className={h2}>What the agent does</h2>
          <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {f.does.map((d) => (
              <li key={d.title} className="flex flex-col gap-2.5 rounded-2xl border border-line bg-surface p-6">
                <h3 className="m-0 text-lg font-semibold tracking-[-0.02em]">{d.title}</h3>
                <p className="m-0 text-[15px] leading-relaxed text-soft">{d.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line-2 bg-bg-2">
        <div className="mx-auto box-border flex max-w-[1440px] flex-col gap-10 px-5 py-16 sm:px-6 md:py-24 lg:px-10">
          <h2 className={h2}>How it works</h2>
          <ol className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {f.steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-2.5 border-t-2 border-crimson pt-5">
                <span className="font-mono text-xs text-red">STEP {i + 1}</span>
                <h3 className="m-0 text-lg font-semibold tracking-[-0.02em]">{s.title}</h3>
                <p className="m-0 text-[15px] leading-relaxed text-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line-2">
        <div className="mx-auto box-border flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-5 py-12 sm:px-6 lg:px-10">
          <span className="text-[17px] text-soft">The rest of the crew:</span>
          <div className="flex flex-wrap gap-x-7 gap-y-1">
            {others.map((o) => (
              <ArrowLink key={o.slug} href={`/features/${o.slug}`}>
                {o.name}
              </ArrowLink>
            ))}
            <ArrowLink href="/agentic-video-editing">Agentic video editing</ArrowLink>
            <ArrowLink href="/ai-video-editor-for-production-houses">For production houses</ArrowLink>
          </div>
        </div>
      </section>

      <Faq eyebrow="FAQ" heading={`${f.name}, answered.`} items={f.faqs} />
      <CtaBand heading={f.ctaHeading} secondaryLabel="See all capabilities" secondaryHref="/product" />
    </PageShell>
  );
}
