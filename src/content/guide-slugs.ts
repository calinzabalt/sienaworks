import type { Locale } from "./types";

/**
 * Guide slugs per language, kept apart from the guide text so the language switcher
 * (a client component) can map a guide to its pair without loading the articles.
 */
export const guideSlugs = [
  {
    id: "business-website-cost",
    en: "business-website-cost",
    ro: "cat-costa-un-site-de-prezentare",
  },
  {
    id: "redesign-or-new-site",
    en: "website-redesign-or-new-website",
    ro: "redesign-sau-site-nou",
  },
  {
    id: "wordpress-without-page-builder",
    en: "wordpress-without-page-builder",
    ro: "wordpress-fara-page-builder",
  },
] as const satisfies readonly ({ id: string } & Record<Locale, string>)[];

export type GuideId = (typeof guideSlugs)[number]["id"];

export function guideSlugsFor(id: GuideId) {
  return guideSlugs.find((item) => item.id === id);
}

/** The guide behind a slug in one language, if any. */
export function guideIdForSlug(slug: string, locale: Locale): GuideId | undefined {
  return guideSlugs.find((item) => item[locale] === slug)?.id;
}
