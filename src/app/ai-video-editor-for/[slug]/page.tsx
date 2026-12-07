import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FeatureView from "@/components/v2/FeatureView";
import { USE_CASE_PAGES, getUseCasePage } from "@/lib/features";

export function generateStaticParams() {
  return USE_CASE_PAGES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const f = getUseCasePage(slug);
  if (!f) return {};
  const path = `/ai-video-editor-for/${f.slug}`;
  return {
    title: { absolute: f.title },
    description: f.description,
    alternates: { canonical: path },
    openGraph: { title: f.title, description: f.description, url: path, images: ["/opengraph-image.png"] },
  };
}

export default async function UseCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = getUseCasePage(slug);
  if (!f) notFound();
  return <FeatureView f={f} path={`/ai-video-editor-for/${f.slug}`} />;
}
