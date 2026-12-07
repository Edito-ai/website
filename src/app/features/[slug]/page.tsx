import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FeatureView from "@/components/v2/FeatureView";
import { FEATURES, getFeature } from "@/lib/features";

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

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = getFeature(slug);
  if (!f) notFound();
  return <FeatureView f={f} path={`/features/${f.slug}`} />;
}
