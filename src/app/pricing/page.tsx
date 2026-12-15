import type { Metadata } from "next";
import PageShell from "@/components/v2/PageShell";
import Faq from "@/components/v2/Faq";
import Link from "next/link";
import { Btn, ByDevice, CHAT_URL, CheckList, DOWNLOAD_CTA, PageIntro } from "@/components/v2/ui";
import { SITE_NAME, SITE_URL, breadcrumbJsonLd, faqPageJsonLd, webPageJsonLd } from "@/lib/site";
import { PRICING_FAQS } from "@/lib/faqs";
import { PLANS, PRICES_SENTENCE, SALES_EMAIL } from "@/lib/pricing";

const TITLE = "Pricing — Broll AI Video Editor";
const DESCRIPTION = `Broll AI monthly plans: ${PRICES_SENTENCE}. Custom pricing for larger teams.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/pricing",
    images: ["/opengraph-image.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    webPageJsonLd({ path: "/pricing", name: TITLE, description: DESCRIPTION }),
    breadcrumbJsonLd("Pricing", "/pricing"),
    faqPageJsonLd(PRICING_FAQS, "/pricing"),
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      url: SITE_URL,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web, Windows, macOS",
      offers: PLANS.map((p) => ({
        "@type": "Offer",
        name: p.name,
        price: p.price,
        priceCurrency: "USD",
        url: `${SITE_URL}/pricing`,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: p.price,
          priceCurrency: "USD",
          unitCode: "MON",
        },
      })),
    },
  ],
};

const INCLUDED = [
  "First cuts from raw footage",
  "AI multicam editing",
  "B-roll from your own footage",
  "Styled captions in every language",
  "Colour grading",
  "Clips from long videos and streams",
  "Export to MP4 or timeline XML",
  "Chat, Windows and Mac apps, Resolve plugin",
];

const STATUS_ROW = "flex items-center justify-between rounded-xl bg-[#161824] px-4 py-3.5";

export default function PricingPage() {
  return (
    <PageShell jsonLd={structuredData}>
      <PageIntro
        center
        eyebrow="PRICING"
        title={
          <>
            Simple <span className="text-grad">monthly plans.</span>
          </>
        }
        lede="Pick the plan that fits how much you publish. Prices are in US dollars, and you can cancel any time."
      />

      <section aria-label="Plans" className="mx-auto box-border max-w-[1440px] px-6 lg:px-10 pt-0">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <article
              key={p.name}
              className={
                "flex flex-col gap-[22px] rounded-3xl p-8 " +
                (p.popular ? "border-[1.5px] border-red bg-[#141620]" : "border border-line bg-surface")
              }
            >
              <div className="flex min-h-6 items-center justify-between gap-3">
                <span className="mono-label">0{i + 1}</span>
                {p.popular && (
                  <span className="rounded-md bg-crimson px-2 py-1 font-mono text-[11px] text-white">MOST POPULAR</span>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <h2 className="m-0 text-[28px] font-semibold tracking-[-0.03em]">{p.name}</h2>
                <span className="text-[15px] text-soft">{p.tag}</span>
              </div>
              <div className="flex flex-col gap-1 border-y border-line py-5">
                <span className="font-mono text-[40px] leading-none font-medium tracking-[-0.02em]">
                  ${p.price}
                  <span className="text-[15px] tracking-normal text-soft"> / month</span>
                </span>
                <span className="mt-1.5 text-[13px] text-muted">USD, billed monthly</span>
              </div>
              <div className="mt-auto flex flex-col gap-3">
                <ByDevice
                  desktop={
                    <>
                      <Btn href={DOWNLOAD_CTA.href} variant={p.popular ? "primary" : "ghost"} className="font-semibold">
                        {DOWNLOAD_CTA.label}
                      </Btn>
                      <a href={CHAT_URL} className="self-center text-sm text-soft underline underline-offset-4 hover:text-ink">
                        or start in Chat
                      </a>
                    </>
                  }
                  other={
                    <>
                      <Btn href={CHAT_URL} variant={p.popular ? "primary" : "ghost"} className="font-semibold">
                        Start in Chat
                      </Btn>
                      <Link href={DOWNLOAD_CTA.href} className="self-center text-sm text-soft underline underline-offset-4 hover:text-ink">
                        or download Broll AI
                      </Link>
                    </>
                  }
                />
              </div>
            </article>
          ))}
        </div>
        <div className="mt-5 rounded-3xl border border-line p-8">
          <h2 className="m-0 mb-5 text-xl font-semibold">Every plan includes</h2>
          <div className="grid gap-x-8 gap-y-3 md:grid-cols-2">
            <CheckList items={INCLUDED.slice(0, 4)} />
            <CheckList items={INCLUDED.slice(4)} />
          </div>
        </div>
        <p className="mt-5 mb-0 text-center text-[15px] text-soft">
          To subscribe, sign in to{" "}
          <a href={CHAT_URL} className="underline underline-offset-4 hover:text-ink">
            Chat
          </a>{" "}
          or the desktop app and open Plans.
        </p>
      </section>

      <section className="mx-auto box-border max-w-[1440px] px-6 lg:px-10 py-24 md:py-28">
        <div
          className="relative flex flex-wrap items-center gap-10 overflow-hidden rounded-[28px] border border-line-strong bg-surface-2"
          style={{ padding: "clamp(32px, 5vw, 64px)" }}
        >
          <div
            aria-hidden
            className="absolute -top-[120px] -right-[120px] size-[460px]"
            style={{ background: "radial-gradient(closest-side, rgba(190,30,52,0.28), rgba(190,30,52,0) 70%)" }}
          />
          <div className="relative flex flex-[2_1_420px] flex-col gap-4">
            <span className="eyebrow">TC 00:01 — ENTERPRISE</span>
            <h2 className="m-0 text-[clamp(30px,3.6vw,48px)] leading-[1.06] font-semibold tracking-[-0.04em]">
              Need more? Let&apos;s build your plan.
            </h2>
            <p className="m-0 text-[17px] leading-[1.7] text-soft">
              Custom volume, seats and invoicing for production houses, agencies and larger teams. Tell us how much
              you shoot and publish, and we will put together a price for you.
            </p>
          </div>
          <div className="relative flex flex-[1_1_280px] flex-col gap-2.5 font-mono text-[13px]">
            {["Volume", "Seats", "Invoicing"].map((label) => (
              <div key={label} className={STATUS_ROW}>
                <span>{label}</span>
                <span className="text-soft">Custom</span>
              </div>
            ))}
            <Btn href={`mailto:${SALES_EMAIL}?subject=Broll%20AI%20Enterprise`} className="mt-1.5 font-sans">
              Talk to sales
            </Btn>
            <span className="self-center font-sans text-sm text-soft">{SALES_EMAIL}</span>
          </div>
        </div>
      </section>

      <section className="mx-auto box-border max-w-[1440px] px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-[20px] border border-line bg-surface p-8">
          <div className="flex flex-col gap-1.5">
            <span className="text-xl font-semibold">Want to see how it works first?</span>
            <span className="text-[15px] text-soft">Read about the editor before you pick a plan.</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Btn href="/ai-video-editor" variant="ghost" size="sm">
              The AI video editor
            </Btn>
            <Btn href="/about" variant="ghost" size="sm">
              About Broll AI
            </Btn>
          </div>
        </div>
      </section>

      <Faq eyebrow="TC 00:03 — PRICING FAQ" heading="Pricing questions, answered honestly." items={PRICING_FAQS} />
    </PageShell>
  );
}
