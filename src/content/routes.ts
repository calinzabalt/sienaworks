import { guideIdForSlug, guideSlugsFor } from "./guide-slugs";
import { routeIds, type Locale, type RouteId } from "./types";

export const routes: Record<RouteId, Record<Locale, string>> = {
  home: { en: "/", ro: "/ro" },
  performance: {
    en: "/services/website-performance",
    ro: "/ro/servicii/optimizare-performanta",
  },
  fix: {
    en: "/services/fix-recovery",
    ro: "/ro/servicii/reparatii-recuperare",
  },
  maintenance: {
    en: "/services/maintenance-monitoring",
    ro: "/ro/servicii/mentenanta-monitorizare",
  },
  development: {
    en: "/services/website-development",
    ro: "/ro/servicii/dezvoltare-web",
  },
  businessSite: {
    en: "/services/business-website",
    ro: "/ro/servicii/creare-site-prezentare",
  },
  redesign: {
    en: "/services/website-redesign",
    ro: "/ro/servicii/redesign-site",
  },
  store: {
    en: "/services/woocommerce-store",
    ro: "/ro/servicii/magazin-online-woocommerce",
  },
  custom: {
    en: "/services/custom-development",
    ro: "/ro/servicii/dezvoltare-personalizata",
  },
  healthCheck: {
    en: "/free-website-health-check",
    ro: "/ro/verificare-gratuita-site",
  },
  caseStudies: { en: "/case-studies", ro: "/ro/studii-de-caz" },
  guides: { en: "/guides", ro: "/ro/ghiduri" },
  pricing: { en: "/pricing", ro: "/ro/preturi" },
  about: { en: "/about", ro: "/ro/despre" },
  contact: { en: "/contact", ro: "/ro/contact" },
  privacy: {
    en: "/privacy-policy",
    ro: "/ro/politica-de-confidentialitate",
  },
  cookies: { en: "/cookie-policy", ro: "/ro/politica-de-cookies" },
  terms: { en: "/terms", ro: "/ro/termeni-si-conditii" },
};

export function pathFor(id: RouteId, locale: Locale) {
  return routes[id][locale];
}

export function normalizePath(pathname: string) {
  const path = pathname.split("?")[0]?.split("#")[0] ?? "/";
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path || "/";
}

export function isCurrentPath(pathname: string, href: string) {
  return normalizePath(pathname) === normalizePath(href);
}

export function matchRoute(pathname: string): { id: RouteId; locale: Locale } | null {
  const path = normalizePath(pathname);

  for (const id of routeIds) {
    if (routes[id].en === path) return { id, locale: "en" };
    if (routes[id].ro === path) return { id, locale: "ro" };
  }

  return null;
}

/** Detail page of a case study: /case-studies/{slug} and /ro/studii-de-caz/{slug}. */
export function caseStudyPath(slug: string, locale: Locale) {
  return `${routes.caseStudies[locale]}/${slug}`;
}

/** The slug when the path is a case study detail page, else null. */
export function matchCaseStudy(pathname: string): { slug: string; locale: Locale } | null {
  const path = normalizePath(pathname);
  for (const locale of ["en", "ro"] as const) {
    const prefix = `${routes.caseStudies[locale]}/`;
    if (path.startsWith(prefix)) {
      const slug = path.slice(prefix.length);
      if (slug && !slug.includes("/")) return { slug, locale };
    }
  }
  return null;
}

/** Detail page of a guide: /guides/{slug} and /ro/ghiduri/{slug}. Slugs differ per language. */
export function guidePath(slug: string, locale: Locale) {
  return `${routes.guides[locale]}/${slug}`;
}

/** The slug when the path is a guide detail page, else null. */
export function matchGuide(pathname: string): { slug: string; locale: Locale } | null {
  const path = normalizePath(pathname);
  for (const locale of ["en", "ro"] as const) {
    const prefix = `${routes.guides[locale]}/`;
    if (path.startsWith(prefix)) {
      const slug = path.slice(prefix.length);
      if (slug && !slug.includes("/")) return { slug, locale };
    }
  }
  return null;
}

export function switchLocale(pathname: string, target: Locale) {
  const study = matchCaseStudy(pathname);
  if (study) return caseStudyPath(study.slug, target);
  const guide = matchGuide(pathname);
  if (guide) {
    const id = guideIdForSlug(guide.slug, guide.locale);
    const slugs = id ? guideSlugsFor(id) : undefined;
    return slugs ? guidePath(slugs[target], target) : pathFor("guides", target);
  }
  const match = matchRoute(pathname);
  if (!match) return pathFor("home", target);
  return pathFor(match.id, target);
}
