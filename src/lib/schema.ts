import { pathFor } from "@/content/routes";
import { absoluteUrl, site } from "@/content/site";
import type { FaqItem } from "@/content/faq";
import type { Locale } from "@/content/types";

const organizationDescription: Record<Locale, string> = {
  en: "WordPress websites, redesigns and WooCommerce stores written in code, plus repairs, speed work, maintenance and custom development.",
  ro: "Creare site de prezentare, redesign și magazin online pe WordPress scris în cod, plus reparații, viteză, mentenanță și dezvoltare personalizată.",
};

export function organizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/apple-icon.png"),
    email: site.email,
    telephone: site.phone,
    description: organizationDescription[locale],
    areaServed: { "@type": "Country", name: "Romania" },
    ...(site.profiles.length > 0 ? { sameAs: [...site.profiles] } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Zăbalț",
      addressRegion: "Arad",
      addressCountry: "RO",
    },
  };
}

export function websiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: absoluteUrl(pathFor("home", locale)),
    inLanguage: locale,
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: absoluteUrl("/"),
    },
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  /** Starting price, shown as a minimum price. */
  price?: { amount: number; currency: string };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: {
      "@type": "Organization",
      name: site.name,
      url: absoluteUrl("/"),
    },
    ...(input.price
      ? {
          offers: {
            "@type": "Offer",
            url: absoluteUrl(input.path),
            priceCurrency: input.price.currency,
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: input.price.amount,
              priceCurrency: input.price.currency,
            },
          },
        }
      : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function caseStudyJsonLd(input: {
  name: string;
  description: string;
  path: string;
  locale: Locale;
  client: string;
  website?: string;
  video?: { name: string; poster: string; src: string; seconds: number };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    inLanguage: input.locale,
    author: { "@type": "Organization", name: site.name, url: absoluteUrl("/") },
    about: input.website ? { "@type": "WebSite", name: input.client, url: input.website } : { "@type": "Organization", name: input.client },
    ...(input.video
      ? {
          video: {
            "@type": "VideoObject",
            name: input.video.name,
            description: input.description,
            thumbnailUrl: absoluteUrl(input.video.poster),
            contentUrl: absoluteUrl(input.video.src),
            duration: `PT${input.video.seconds}S`,
            uploadDate: "2026-11-21",
          },
        }
      : {}),
  };
}

export function articleJsonLd(input: {
  headline: string;
  description: string;
  path: string;
  locale: Locale;
  published: string;
  updated: string;
}) {
  const url = absoluteUrl(input.path);
  const organization = { "@type": "Organization", name: site.name, url: absoluteUrl("/") };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    inLanguage: input.locale,
    datePublished: input.published,
    dateModified: input.updated,
    image: absoluteUrl(`/share/${input.locale}`),
    author: organization,
    publisher: { ...organization, logo: { "@type": "ImageObject", url: absoluteUrl("/apple-icon.png") } },
  };
}
