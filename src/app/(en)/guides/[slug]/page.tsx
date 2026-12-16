import { notFound } from "next/navigation";
import { GuidePage } from "@/components/pages/GuidePage";
import { allGuides, guideBySlug, guideSlug } from "@/content/guides";
import { createGuideMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return allGuides().map((guide) => ({ slug: guideSlug(guide, "en") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideBySlug(slug, "en");
  return guide ? createGuideMetadata(guide, "en") : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideBySlug(slug, "en");
  if (!guide) notFound();
  return <GuidePage guide={guide} locale="en" />;
}
