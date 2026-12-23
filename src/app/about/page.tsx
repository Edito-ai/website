import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageShell from "@/components/v2/PageShell";
import Faq from "@/components/v2/Faq";
import CtaBand from "@/components/v2/CtaBand";
import { ArrowLink, ByDevice, CHAT_URL, PageIntro } from "@/components/v2/ui";
import { breadcrumbJsonLd, faqPageJsonLd, webPageJsonLd } from "@/lib/site";
import { ABOUT_FAQS } from "@/lib/faqs";

const TITLE = "About Broll AI — The AI Video Editor for Creators";
const DESCRIPTION =
  "Explore Broll AI’s mission and vision for video editing, how it turns raw footage into a first cut, and how creators shape the final edit.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/about",
    images: ["/opengraph-image.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    webPageJsonLd({ path: "/about", name: TITLE, description: DESCRIPTION, type: "AboutPage" }),
    breadcrumbJsonLd("About", "/about"),
    faqPageJsonLd(ABOUT_FAQS, "/about"),
  ],
};

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="flex flex-wrap gap-x-16 gap-y-5 border-b border-line-2 py-12 md:py-16">
      <span className="flex-[0_0_220px] font-mono text-[13px] text-muted">{label}</span>
      <div className="flex min-w-0 max-w-[780px] flex-[1_1_520px] flex-col gap-4 text-[17px] leading-[1.7] text-soft">
        {children}
      </div>
    </section>
  );
}

const h2 = "m-0 text-[clamp(26px,3vw,38px)] leading-[1.15] font-semibold tracking-[-0.03em] text-balance text-ink";

export default function AboutPage() {
  return (
    <PageShell jsonLd={structuredData}>
      <PageIntro
        size="lg"
        eyebrow="ABOUT BROLL AI"
        title={
          <>
            You know the story. <span className="text-red">Broll AI finds the cut.</span>
          </>
        }
        lede="We build AI editing software for people who shoot video. Give Broll AI your footage and a brief, and it picks the takes, puts them in sequence and gives you a first cut to shape."
        secondary={{ href: "/product", label: "Explore the product" }}
      />

      <div className="border-t border-line-2">
        <div className="mx-auto box-border flex max-w-[1440px] flex-col px-6 lg:px-10">
          <Row label="01 · WHY WE BUILT IT">
            <h2 className={h2}>The best moment is often buried in the footage.</h2>
            <p>
              You remember the moment your guest stopped giving rehearsed answers and told a great story.
              You even remember the look on the host’s face. What you don’t remember is which camera caught it
              or where it sits in two hours of recordings.
            </p>
            <p>
              We built Broll AI to help you find that moment and build an edit around it.
            </p>
          </Row>
          <div className="grid gap-10 border-b border-line-2 py-12 md:grid-cols-2 md:gap-16 md:py-16">
            <section id="mission" className="flex scroll-mt-24 flex-col gap-4">
              <h2 className="font-mono text-[13px] text-red">02 · OUR MISSION</h2>
              <p className={h2}>Give creators more time to shape the story.</p>
              <p className="max-w-[56ch] text-[17px] leading-[1.7] text-soft">
                Broll AI takes on the hours of reviewing takes, syncing cameras and assembling a first cut.
                That leaves you time to try a different opening, find the right rhythm or let a quiet moment breathe.
              </p>
            </section>
            <section id="vision" className="flex scroll-mt-24 flex-col gap-4">
              <h2 className="font-mono text-[13px] text-red">03 · OUR VISION</h2>
              <p className={h2}>Make editing feel like directing.</p>
              <p className="max-w-[56ch] text-[17px] leading-[1.7] text-soft">
                We want anyone with a camera to be able to say, “Let the audience hear the crowd before
                they see the stage,” and see that idea take shape on screen. We’re building toward an editor
                that learns your style and leaves the final call to you.
              </p>
            </section>
          </div>
          <Row label="04 · HOW IT WORKS">
            <h2 className={h2}>An edit can start with a sentence.</h2>
            <blockquote className="my-2 border-l-2 border-red pl-5 text-xl leading-snug tracking-tight text-ink md:text-2xl">
              “Make a 45-second teaser about the guest’s first day on the job, keep the host’s reaction
              and add captions.”
            </blockquote>
            <p>
              Broll AI indexes what people say and what happens on screen. For this brief, it can find the
              guest’s story, sync the camera angles and cut to the host’s reaction. It then times the captions
              to the dialogue and matches the color across cameras.
            </p>
            <div><ArrowLink href="/#sample-edit">Try three edits of the same footage</ArrowLink></div>
          </Row>
          <Row label="05 · WHO WE BUILD FOR">
            <h2 className={h2}>From solo creators to production houses.</h2>
            <p>
              A YouTuber can turn a day of shooting into a rough cut, then pull a vertical short from the
              same footage. A podcast team can cut a full multicamera episode and pick out moments to share
              before the episode goes live.
            </p>
            <p>
              For a production house working across several shows, each series has its own rhythm.
              Share a previous episode as a reference and Broll AI can follow its pacing, layout and caption
              style on the next one.
            </p>
            <div><ArrowLink href="/ai-video-editor-for-production-houses">Broll AI for production houses</ArrowLink></div>
          </Row>
          <Row label="06 · CREATIVE CONTROL">
            <h2 className={h2}>You have the final cut.</h2>
            <p>
              Sometimes you only know what you want once you see the first version. Ask Broll AI to bring
              the opening line forward, hold on a reaction a little longer or swap in a different B-roll shot
              from your library.
            </p>
            <p>
              When the cut feels right, export an MP4. To fine-tune individual frames, export an XML timeline
              and keep editing in Premiere Pro, DaVinci Resolve or Final Cut Pro.
            </p>
            <div><ArrowLink href="/ai-video-editor">Explore the AI video editor</ArrowLink></div>
          </Row>
          <div className="grid grid-cols-1 gap-5 py-16 md:grid-cols-2">
            <div className="flex flex-col gap-3.5 rounded-3xl border border-line bg-surface p-9">
              <span className="font-mono text-[13px] text-muted">07 · OFFICIAL SITE</span>
              <h2 className="m-0 text-[28px] font-semibold tracking-[-0.03em]">Broll AI and trybroll.com</h2>
              <p className="m-0 text-base leading-[1.65] text-soft">
                You’re on the official Broll AI website. Download the desktop app or open Chat in your browser to start a project.
              </p>
              <div className="mt-auto flex flex-wrap gap-5">
                <ByDevice
                  desktop={
                    <>
                      <ArrowLink href="/download">Download Broll AI</ArrowLink>
                      <ArrowLink href={CHAT_URL}>Chat with Broll AI</ArrowLink>
                    </>
                  }
                  other={
                    <>
                      <ArrowLink href={CHAT_URL}>Chat with Broll AI</ArrowLink>
                      <ArrowLink href="/download">Download Broll AI</ArrowLink>
                    </>
                  }
                />
              </div>
            </div>
            <div className="flex flex-col gap-3.5 rounded-3xl border border-line bg-surface p-9">
              <span className="font-mono text-[13px] text-muted">08 · AVAILABLE ON</span>
              <h2 className="m-0 text-[28px] font-semibold tracking-[-0.03em]">On the web, desktop and Resolve.</h2>
              <p className="m-0 text-base leading-[1.65] text-soft">
                Work with footage on your drives using the Mac or Windows app. If you edit in DaVinci Resolve Studio, the plugin brings Broll AI Chat into your workspace.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                <span className="chip">Windows</span>
                <span className="chip">macOS</span>
                <span className="chip chip-hot">DaVinci plugin</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Faq eyebrow="TC 00:07 — ABOUT FAQ" heading="Questions about Broll AI" items={ABOUT_FAQS} />
      <CtaBand heading="See Broll AI on your own footage." />
    </PageShell>
  );
}
