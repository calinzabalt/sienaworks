import { notFound } from "next/navigation";
import { GuidePage } from "@/components/pages/GuidePage";
import { allGuides, guideBySlug, guideSlug } from "@/content/guides";
import { createGuideMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return allGuides().map((guide) => ({ slug: guideSlug(guide, "ro") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideBySlug(slug, "ro");
  return guide ? createGuideMetadata(guide, "ro") : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideBySlug(slug, "ro");
  if (!guide) notFound();
  return <GuidePage guide={guide} locale="ro" />;
}
