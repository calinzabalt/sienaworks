import type { EnquiryService } from "../lib/enquiry";
import type { Locale, RouteId } from "./types";

export type Money = {
  kind: "free" | "from" | "quote";
  amount?: number | null;
  period?: "month";
};

export type PricingPlan = {
  id: string;
  ron: Money;
  eur: Money;
  enquiry?: EnquiryService;
  details?: RouteId;
  en: { name: string; purpose: string; cta: string };
  ro: { name: string; purpose: string; cta: string };
};

/**
 * Starting prices. Romanian pages show RON, English pages show EUR.
 * EUR amounts are the RON price at about 5 RON per EUR, rounded.
 */
export const pricingPlans: PricingPlan[] = [
  {
    id: "health",
    ron: { kind: "free" },
    eur: { kind: "free" },
    details: "healthCheck",
    en: {
      name: "Free Website Health Check",
      purpose: "A written reply, emailed as a PDF within 24–48 working hours.",
      cta: "Check my website",
    },
    ro: {
      name: "Verificare gratuită a site-ului",
      purpose: "Un răspuns scris, pe e-mail, în PDF, în 24–48 de ore lucrătoare.",
      cta: "Verifică site-ul",
    },
  },
  {
    id: "site",
    ron: { kind: "from", amount: 3900 },
    eur: { kind: "from", amount: 790 },
    enquiry: "site",
    details: "businessSite",
    en: {
      name: "Business Website",
      purpose: "A WordPress site made for your business, fast and easy to edit. You see a prototype before you pay.",
      cta: "Ask for a prototype",
    },
    ro: {
      name: "Site de prezentare",
      purpose: "Site WordPress făcut special pentru firma ta, rapid și ușor de modificat. Vezi prototipul înainte să plătești.",
      cta: "Cere un prototip",
    },
  },
  {
    id: "redesign",
    ron: { kind: "from", amount: 4900 },
    eur: { kind: "from", amount: 990 },
    enquiry: "redesign",
    details: "redesign",
    en: {
      name: "Website Redesign",
      purpose: "A new design and a faster build for an existing site, keeping its content and Google rankings.",
      cta: "Discuss a redesign",
    },
    ro: {
      name: "Redesign site",
      purpose: "Design nou și cod rapid pentru un site existent, păstrând conținutul și pozițiile din Google.",
      cta: "Discută un redesign",
    },
  },
  {
    id: "store",
    ron: { kind: "from", amount: 8900 },
    eur: { kind: "from", amount: 1790 },
    enquiry: "store",
    details: "store",
    en: {
      name: "WooCommerce Store",
      purpose: "An online store with payments, shipping and the required legal pages, ready to sell.",
      cta: "Discuss a store",
    },
    ro: {
      name: "Magazin online WooCommerce",
      purpose: "Magazin online cu plăți, livrare și paginile legale obligatorii, gata de vânzare.",
      cta: "Discută un magazin",
    },
  },
  {
    id: "audit",
    ron: { kind: "from", amount: 450 },
    eur: { kind: "from", amount: 90 },
    enquiry: "audit",
    en: {
      name: "Technical Website Audit",
      purpose: "A review of relevant technical issues and prioritised recommendations.",
      cta: "Request an audit",
    },
    ro: {
      name: "Audit tehnic de site",
      purpose: "O analiză a problemelor tehnice relevante și recomandări prioritizate.",
      cta: "Solicită un audit",
    },
  },
  {
    id: "performance",
    ron: { kind: "from", amount: 900 },
    eur: { kind: "from", amount: 180 },
    enquiry: "performance",
    details: "performance",
    en: {
      name: "WordPress Performance Optimization",
      purpose: "We measure what slows the site down and apply the optimisation we agree.",
      cta: "Discuss performance",
    },
    ro: {
      name: "Optimizare performanță WordPress",
      purpose: "Măsurăm ce încetinește site-ul și aplicăm optimizările stabilite.",
      cta: "Discută performanța",
    },
  },
  {
    id: "fix",
    ron: { kind: "from", amount: 350 },
    eur: { kind: "from", amount: 70 },
    enquiry: "fix",
    details: "fix",
    en: {
      name: "WordPress Fix & Recovery",
      purpose: "Troubleshooting and repairs for a specific problem.",
      cta: "Request a fix",
    },
    ro: {
      name: "Reparații și recuperare WordPress",
      purpose: "Diagnostic și reparații pentru o problemă punctuală.",
      cta: "Solicită o reparație",
    },
  },
  {
    id: "care",
    ron: { kind: "from", amount: 299, period: "month" },
    eur: { kind: "from", amount: 60, period: "month" },
    enquiry: "maintenance",
    details: "maintenance",
    en: {
      name: "WordPress Care",
      purpose: "Updates, backups and monitoring, every month.",
      cta: "Discuss maintenance",
    },
    ro: {
      name: "Îngrijire WordPress",
      purpose: "Actualizări, copii de siguranță și monitorizare, în fiecare lună.",
      cta: "Solicită mentenanță",
    },
  },
  {
    id: "woo",
    ron: { kind: "from", amount: 599, period: "month" },
    eur: { kind: "from", amount: 120, period: "month" },
    enquiry: "woocommerce",
    en: {
      name: "WooCommerce Reliability",
      purpose: "Maintenance for a WooCommerce store.",
      cta: "Discuss store care",
    },
    ro: {
      name: "Fiabilitate WooCommerce",
      purpose: "Mentenanță pentru un magazin WooCommerce.",
      cta: "Discută mentenanța magazinului",
    },
  },
  {
    id: "custom",
    ron: { kind: "quote" },
    eur: { kind: "quote" },
    enquiry: "custom",
    details: "custom",
    en: {
      name: "Custom Development",
      purpose: "Custom functionality, integrations and web applications.",
      cta: "Discuss a custom solution",
    },
    ro: {
      name: "Dezvoltare personalizată",
      purpose: "Funcționalități personalizate, integrări și aplicații web.",
      cta: "Discută o soluție personalizată",
    },
  },
];

/** 3900 → "3.900" in Romanian, "3,900" in English. */
export function formatAmount(amount: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-GB", {
    useGrouping: true,
  }).format(amount);
}

export function formatPrice(money: Money, locale: Locale, currency: "RON" | "EUR") {
  if (money.kind === "free") return locale === "ro" ? "Gratuit" : "Free";
  if (money.kind === "quote") {
    return locale === "ro" ? "Ofertă individuală" : "Individually quoted";
  }

  if (money.amount == null) {
    const monthly = money.period === "month";
    if (locale === "ro") return monthly ? "Lunar, confirmat la cerere" : "Confirmat la cerere";
    return monthly ? "Monthly, confirmed on request" : "Confirmed on request";
  }

  const period =
    money.period === "month" ? (locale === "ro" ? " / lună" : " / month") : "";
  const prefix = locale === "ro" ? "De la" : "Starting at";
  return `${prefix} ${formatAmount(money.amount, locale)} ${currency}${period}`;
}

const planForRoute: Partial<Record<RouteId, string>> = {
  healthCheck: "health",
  performance: "performance",
  fix: "fix",
  maintenance: "care",
  development: "site",
  businessSite: "site",
  redesign: "redesign",
  store: "store",
  custom: "custom",
};

/** The pricing plan behind a service page, if it has one. */
export function planFor(routeId: RouteId) {
  return pricingPlans.find((item) => item.id === planForRoute[routeId]);
}

/** Short price for a service card: "de la 900 RON", "Free", "Individual quote", "On request". */
export function shortPrice(routeId: RouteId, locale: Locale) {
  const plan = planFor(routeId);
  if (!plan) return locale === "ro" ? "ofertă individuală" : "individual quote";
  const money = locale === "ro" ? plan.ron : plan.eur;
  if (money.kind === "free") return locale === "ro" ? "gratuit" : "free";
  if (money.kind === "quote") return locale === "ro" ? "ofertă individuală" : "individual quote";
  if (money.amount == null) return locale === "ro" ? "la cerere" : "on request";
  const period = money.period === "month" ? (locale === "ro" ? " / lună" : " / month") : "";
  const currency = locale === "ro" ? "RON" : "EUR";
  const amount = formatAmount(money.amount, locale);
  return locale === "ro" ? `de la ${amount} ${currency}${period}` : `from ${amount} ${currency}${period}`;
}
