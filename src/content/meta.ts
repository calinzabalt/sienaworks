import type { Locale, RouteId } from "./types";

type PageMeta = { title: string; description: string; absolute?: boolean };

const meta: Record<RouteId, Record<Locale, PageMeta>> = {
  home: {
    en: {
      title: "Sienaworks | WordPress Websites, Redesigns & Care",
      description:
        "New WordPress websites, redesigns and WooCommerce stores written in code, plus fixes, speed work and monthly care for businesses that depend on their site.",
      absolute: true,
    },
    ro: {
      title: "Sienaworks | Creare site, redesign și mentenanță WordPress",
      description:
        "Creare site de prezentare, redesign și magazin online pe WordPress scris în cod, plus reparații, viteză și mentenanță pentru afaceri care depind de site.",
      absolute: true,
    },
  },
  performance: {
    en: {
      title: "Website Performance",
      description:
        "Find what slows a website down and improve how fast the pages load, on mobile and desktop, with a clear note of what changed.",
    },
    ro: {
      title: "Optimizare viteză WordPress",
      description:
        "Aflăm ce încetinește site-ul și îmbunătățim viteza de încărcare pe mobil și desktop, cu o notă clară despre ce s-a schimbat.",
    },
  },
  fix: {
    en: {
      title: "WordPress Fix & Recovery",
      description:
        "Troubleshooting for WordPress errors, failed updates, broken forms and website incidents.",
    },
    ro: {
      title: "Reparații WordPress",
      description:
        "Diagnostic și reparații pentru erori WordPress, actualizări eșuate și formulare care nu merg.",
    },
  },
  maintenance: {
    en: {
      title: "Website Maintenance & Monitoring",
      description:
        "Updates, backups and monitoring so the website stays looked after, and problems are caught before your visitors notice them.",
    },
    ro: {
      title: "Mentenanță WordPress",
      description:
        "Actualizări, copii de siguranță și monitorizare pentru site-ul tău, ca problemele să fie prinse înainte să le vadă vizitatorii.",
    },
  },
  development: {
    en: {
      title: "WordPress Websites for Businesses",
      description:
        "Business websites, redesigns and WooCommerce stores, written in code with no page builder. Prices from 790 EUR, with a prototype before you pay.",
    },
    ro: {
      title: "Creare site web pentru firme, pe WordPress",
      description:
        "Site de prezentare, redesign și magazin online, pe WordPress scris în cod, fără page builder. De la 3.900 lei, cu prototip înainte de avans.",
    },
  },
  businessSite: {
    en: {
      title: "Business Website on WordPress, from 790 EUR",
      description:
        "A WordPress business website written in code, with no page builder. See the prototype before you pay the 50% deposit. From 790 EUR.",
    },
    ro: {
      title: "Creare site de prezentare WordPress, de la 3.900 lei",
      description:
        "Site de prezentare pe WordPress, scris în cod, fără page builder. Vezi prototipul înainte să plătești avansul de 50%. De la 3.900 lei.",
    },
  },
  redesign: {
    en: {
      title: "WordPress Website Redesign, from 990 EUR",
      description:
        "A redesign that keeps your content and Google rankings: new design, clean code, faster pages. Prototype first, then a 50% deposit. From 990 EUR.",
    },
    ro: {
      title: "Redesign site WordPress, de la 4.900 lei",
      description:
        "Redesign care păstrează conținutul și pozițiile din Google: design nou, cod curat, pagini rapide. Prototip întâi, apoi avans 50%. De la 4.900 lei.",
    },
  },
  store: {
    en: {
      title: "WooCommerce Store Development, from 1,790 EUR",
      description:
        "A WooCommerce online store with payments, shipping and legal pages, built in code with no page builder. Prototype before the deposit. From 1,790 EUR.",
    },
    ro: {
      title: "Creare magazin online WooCommerce, de la 8.900 lei",
      description:
        "Magazin online WooCommerce cu plăți, curierat, facturare și pagini legale, în cod, fără page builder. Prototip înainte de avans. De la 8.900 lei.",
    },
  },
  custom: {
    en: {
      title: "Custom Development & Automation",
      description:
        "Custom WordPress functionality, API integrations and practical automation.",
    },
    ro: {
      title: "Dezvoltare WordPress personalizată",
      description:
        "Funcționalități WordPress personalizate, integrări API și automatizări practice.",
    },
  },
  healthCheck: {
    en: {
      title: "Free Website Health Check",
      description:
        "Speed, SEO, mobile, forms and updates. The written reply is emailed as a PDF within 24–48 working hours.",
    },
    ro: {
      title: "Verificare gratuită site",
      description:
        "Viteză, SEO, mobil, formulare și actualizări. Răspunsul pleacă pe e-mail, în PDF, în 24–48 de ore lucrătoare.",
    },
  },
  caseStudies: {
    en: {
      title: "Case Studies",
      description:
        "Real projects by Sienaworks: a crypto membership platform, a lead-generation site for a solar installer and an AI video SaaS.",
    },
    ro: {
      title: "Studii de caz",
      description:
        "Proiecte reale Sienaworks: o platformă crypto cu abonamente, un site de lead-uri pentru panouri solare și un SaaS video cu AI.",
    },
  },
  guides: {
    en: {
      title: "Website Guides for Small Businesses",
      description:
        "Plain guides on business websites: what they cost, what to ask before you order one and how to keep a WordPress site fast and safe.",
    },
    ro: {
      title: "Ghiduri despre site-uri pentru firme",
      description:
        "Ghiduri pe înțeles despre site-ul firmei: cât costă, ce întrebi înainte să comanzi unul și cum îl păstrezi rapid și sigur.",
    },
  },
  pricing: {
    en: {
      title: "Pricing",
      description:
        "Starting prices in EUR for business websites, redesigns, WooCommerce stores, WordPress fixes, speed work and monthly care.",
    },
    ro: {
      title: "Prețuri",
      description:
        "Prețuri de pornire, în lei: site de prezentare, redesign, magazin online, reparații și viteză WordPress, mentenanță lunară.",
    },
  },
  about: {
    en: {
      title: "About",
      description:
        "Sienaworks provides technical website services for businesses with WordPress sites, WooCommerce stores and agency partners.",
    },
    ro: {
      title: "Despre",
      description:
        "Sienaworks oferă servicii tehnice pentru afaceri cu site-uri WordPress, magazine WooCommerce și parteneri agenții.",
    },
  },
  contact: {
    en: {
      title: "Contact",
      description:
        "Tell Sienaworks what is happening with your website. We reply by email.",
    },
    ro: {
      title: "Contact",
      description:
        "Spune-ne ce se întâmplă cu site-ul sau ce vrei să construiești. Îți răspundem pe e-mail, cu pașii următori.",
    },
  },
  privacy: {
    en: {
      title: "Privacy Policy",
      description:
        "Privacy notice for Sienaworks, operated by Cozma Viorel-Călin PFA, CUI 41208077.",
    },
    ro: {
      title: "Politica de confidențialitate",
      description:
        "Nota de confidențialitate pentru Sienaworks, operat de Cozma Viorel-Călin PFA, CUI 41208077.",
    },
  },
  cookies: {
    en: {
      title: "Cookie Policy",
      description:
        "Essential, analytics and marketing cookies on the Sienaworks website, and how to withdraw consent.",
    },
    ro: {
      title: "Politica de cookie-uri",
      description:
        "Cookie-urile esențiale, de analitică și de marketing de pe site-ul Sienaworks și cum retragi acordul.",
    },
  },
  terms: {
    en: {
      title: "Terms",
      description:
        "Terms for using the Sienaworks website. The contracting entity is Cozma Viorel-Călin PFA.",
    },
    ro: {
      title: "Termeni și condiții",
      description:
        "Termenii pentru utilizarea site-ului Sienaworks. Entitatea contractantă este Cozma Viorel-Călin PFA.",
    },
  },
};

export function metaFor(id: RouteId, locale: Locale) {
  return meta[id][locale];
}
