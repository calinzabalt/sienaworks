import type { EnquiryService } from "../lib/enquiry";
import type { GuideId } from "./guide-slugs";
import type { Locale, RouteId } from "./types";

export type ServiceId =
  | "performance"
  | "fix"
  | "maintenance"
  | "development"
  | "businessSite"
  | "redesign"
  | "store"
  | "custom";

type Block = { title: string; text: string };

export type CompareRow = { topic: string; code: string; builder: string };

export type ServiceOffer = { routeId: RouteId; title: string; text: string };

export type ServiceCopy = {
  eyebrow: string;
  h1: string;
  intro: string;
  /** Replaces "Free health check" as the first step in the hero. */
  firstStep?: string;
  /** Linked offer cards: shown after the hero when offersFirst, else before the FAQ. */
  offersTitle?: string;
  offers?: ServiceOffer[];
  offersFirst?: boolean;
  compareTitle?: string;
  compareHeads?: CompareRow;
  compare?: CompareRow[];
  includesTitle: string;
  includes: Block[];
  deliverablesTitle?: string;
  deliverables?: Block[];
  limitsTitle?: string;
  limits?: string[];
  /** A guide linked under the price notes. */
  guide?: GuideId;
  processTitle?: string;
  process?: Block[];
  primaryCta: string;
  secondaryCta?: string;
  secondaryRoute?: RouteId;
};

export type ServiceDefinition = {
  id: ServiceId;
  routeId: RouteId;
  enquiry: EnquiryService;
  en: ServiceCopy;
  ro: ServiceCopy;
};

const compareCopy = {
  en: {
    title: "Why we write the site in code, not with a page builder",
    heads: { topic: "", code: "Code written for the site", builder: "Page builder (Elementor and similar)" },
    rows: [
      {
        topic: "Speed",
        code: "Each page loads only what it uses.",
        builder: "Loads styles and scripts for many elements the page never uses.",
      },
      {
        topic: "Updates",
        code: "Few plugins, so few conflicts when WordPress updates.",
        builder: "The builder and its add-ons update separately and can break pages.",
      },
      {
        topic: "Security",
        code: "Less third-party code to keep an eye on.",
        builder: "More plugins mean more places to check and patch.",
      },
      {
        topic: "Editing",
        code: "You edit text and images; the design stays protected.",
        builder: "You can move anything, which also makes the layout easy to break.",
      },
      {
        topic: "Cost over time",
        code: "No yearly builder licence.",
        builder: "Pro versions and add-ons usually need yearly licences.",
      },
    ],
  },
  ro: {
    title: "De ce scriem site-ul în cod, nu cu un page builder",
    heads: { topic: "", code: "Cod scris pentru site", builder: "Page builder (Elementor și altele)" },
    rows: [
      {
        topic: "Viteză",
        code: "Fiecare pagină încarcă doar ce folosește.",
        builder: "Încarcă stiluri și scripturi pentru multe elemente pe care pagina nu le folosește.",
      },
      {
        topic: "Actualizări",
        code: "Puține module, deci puține conflicte la actualizarea WordPress.",
        builder: "Builderul și extensiile lui se actualizează separat și pot strica pagini.",
      },
      {
        topic: "Securitate",
        code: "Mai puțin cod terț de urmărit.",
        builder: "Mai multe module înseamnă mai multe locuri de verificat și de actualizat.",
      },
      {
        topic: "Editare",
        code: "Editezi texte și imagini; designul rămâne protejat.",
        builder: "Poți muta orice, așa că e ușor să strici și aspectul.",
      },
      {
        topic: "Costuri în timp",
        code: "Fără licență anuală pentru builder.",
        builder: "Versiunile Pro și extensiile cer de obicei licențe anuale.",
      },
    ],
  },
} as const;

function compareFor(locale: Locale) {
  const copy = compareCopy[locale];
  return { compareTitle: copy.title, compareHeads: copy.heads, compare: [...copy.rows] };
}

export const serviceList: ServiceDefinition[] = [
  {
    id: "performance",
    routeId: "performance",
    enquiry: "performance",
    en: {
      eyebrow: "Website performance",
      h1: "Make your website faster.",
      intro:
        "A slow website can frustrate visitors and make important tasks harder. We investigate the factors affecting performance and prioritise improvements based on measurable evidence.",
      includesTitle: "What the work can cover",
      includes: [
        {
          title: "Performance audit",
          text: "A structured look at the pages and symptoms that matter to the business.",
        },
        {
          title: "Page speed",
          text: "We measure how the pages load and what slows them down.",
        },
        {
          title: "How the page feels",
          text: "Loading time, how quickly someone can use the page, and whether things jump while it loads.",
        },
        {
          title: "Images and assets",
          text: "Review of file size, formats and how front-end assets are loaded.",
        },
        {
          title: "Caching and resource loading",
          text: "How caching and the order of resources affect repeat and first visits.",
        },
        {
          title: "Front-end investigation",
          text: "Scripts, styles and third-party tags that add weight or delay.",
        },
        {
          title: "Server",
          text: "How quickly the server answers, when we have access to the hosting.",
        },
        {
          title: "WordPress and database checks",
          text: "Queries, plugins and other WordPress factors when they are relevant.",
        },
        {
          title: "Before and after",
          text: "We compare the speed before the work and after it.",
        },
      ],
      deliverablesTitle: "What you receive",
      deliverables: [
        { title: "Findings and severity", text: "What was observed, and how serious it appears." },
        { title: "Prioritised recommendations", text: "What deserves attention first." },
        { title: "Agreed fixes", text: "The changes we agree before we start." },
        {
          title: "Retesting",
          text: "We measure the pages again after the changes.",
        },
      ],
      primaryCta: "Request a Performance Audit",
    },
    ro: {
      eyebrow: "Performanță",
      h1: "Un site mai rapid.",
      intro:
        "Un site lent poate afecta experiența vizitatorilor și funcționarea unor procese importante. Investigăm factorii care influențează performanța și prioritizăm îmbunătățirile pe baza măsurătorilor.",
      includesTitle: "Ce poate include lucrul",
      includes: [
        {
          title: "Audit de performanță",
          text: "O analiză structurată a paginilor și simptomelor care contează pentru afacere.",
        },
        {
          title: "Viteza paginilor",
          text: "Măsurăm cum se încarcă paginile și ce le încetinește.",
        },
        {
          title: "Cum se simte pagina",
          text: "Timpul de încărcare, cât de repede poate fi folosită pagina și dacă elementele sar în timpul încărcării.",
        },
        {
          title: "Imagini și resurse",
          text: "Dimensiunea fișierelor, formatele și modul în care se încarcă resursele.",
        },
        {
          title: "Cache și încărcarea resurselor",
          text: "Cum influențează cache-ul și ordinea resurselor prima vizită și vizitele următoare.",
        },
        {
          title: "Investigație de front-end",
          text: "Scripturi, stiluri și etichete terțe care adaugă greutate sau întârziere.",
        },
        {
          title: "Server",
          text: "Cât de repede răspunde serverul, când avem acces la găzduire.",
        },
        {
          title: "WordPress și baza de date",
          text: "Interogări, module și alți factori WordPress, atunci când sunt relevanți pentru optimizarea vitezei.",
        },
        {
          title: "Înainte și după",
          text: "Comparăm viteza înainte de lucrare și după.",
        },
      ],
      deliverablesTitle: "Ce primești",
      deliverables: [
        { title: "Constatări și gravitate", text: "Ce s-a observat și cât de important pare." },
        { title: "Recomandări prioritizate", text: "Ce merită atenție mai întâi." },
        { title: "Remedieri convenite", text: "Modificările pe care le stabilim înainte să începem." },
        {
          title: "Retestare",
          text: "Măsurăm paginile din nou după modificări.",
        },
      ],
      primaryCta: "Solicită un audit de performanță",
    },
  },
  {
    id: "fix",
    routeId: "fix",
    enquiry: "fix",
    en: {
      eyebrow: "Fix and recovery",
      h1: "Something broken on your website? Let's find the cause.",
      intro:
        "From WordPress errors and failed updates to broken forms and unexpected downtime, we investigate technical issues and work towards a reliable fix.",
      includesTitle: "Situations we can investigate",
      includes: [
        { title: "WordPress troubleshooting", text: "Errors, white screens and behaviour that changed without a clear reason." },
        { title: "Broken pages and functionality", text: "Pages, navigation and features that no longer work as expected." },
        { title: "Failed updates", text: "Core, plugin or theme updates that leave the site unstable." },
        { title: "Plugin and theme conflicts", text: "Interactions between components that break a page or a workflow." },
        { title: "PHP and server errors", text: "Errors that come from the application or the server." },
        { title: "Forms and email delivery", text: "Forms that fail to send, and mail that does not arrive." },
        { title: "WooCommerce checkout", text: "Checkout errors and store flows that stop orders completing." },
        { title: "Security incidents", text: "We look at whether the site was compromised and what can be recovered." },
        { title: "Backups and recovery", text: "We see which backups exist and how the site can be brought back." },
      ],
      processTitle: "How a fix proceeds",
      process: [
        { title: "Describe the symptoms", text: "What broke, when it changed, and what you have already tried." },
        { title: "Confirm access", text: "Which systems we can look at, and what stays a separate piece of work." },
        { title: "Investigate the cause", text: "Look for the change or conflict behind the symptom." },
        { title: "Agree on the fix", text: "Confirm the work before it is implemented." },
        { title: "Implement and verify", text: "Make the agreed change and retest the affected path." },
        { title: "Recommend prevention", text: "Suggest practical follow-up when it would reduce a repeat." },
      ],
      primaryCta: "Request a Fix",
      secondaryCta: "Start with a Free Website Health Check",
      secondaryRoute: "healthCheck",
    },
    ro: {
      eyebrow: "Reparații",
      h1: "Ai o problemă cu site-ul? Hai să-i găsim cauza.",
      intro:
        "De la erori WordPress și actualizări eșuate până la formulare defecte sau întreruperi, investigăm problemele tehnice și căutăm o soluție potrivită.",
      includesTitle: "Situații pe care le putem investiga",
      includes: [
        { title: "Diagnostic WordPress", text: "Erori, ecrane albe și comportamente care s-au schimbat fără o cauză clară." },
        { title: "Pagini și funcții defecte", text: "Pagini, navigație și funcții care nu mai merg cum ar trebui." },
        { title: "Actualizări eșuate", text: "Actualizări de nucleu, module sau teme care lasă site-ul instabil." },
        { title: "Conflicte între module și teme", text: "Interacțiuni care strică o pagină sau un flux de lucru." },
        { title: "Erori PHP și de server", text: "Erori care vin din aplicație sau din server." },
        { title: "Formulare și e-mail", text: "Formulare care nu trimit și mesaje care nu ajung." },
        { title: "Comenzi WooCommerce", text: "Erori la finalizarea comenzii și fluxuri care opresc comenzile." },
        { title: "Incidente de securitate", text: "Vedem dacă site-ul a fost compromis și ce se poate recupera." },
        { title: "Copii de siguranță și recuperare", text: "Vedem ce copii există și cum poate fi readus site-ul." },
      ],
      processTitle: "Cum decurge o reparație",
      process: [
        { title: "Descrii simptomele", text: "Ce s-a stricat, când s-a schimbat și ce ai încercat deja." },
        { title: "Confirmăm accesul", text: "Ce sisteme putem vedea și ce rămâne o lucrare separată." },
        { title: "Investigăm cauza", text: "Căutăm modificarea sau conflictul din spatele simptomului." },
        { title: "Stabilim remedierea", text: "Confirmăm lucrarea înainte de implementare." },
        { title: "Implementăm și verificăm", text: "Facem modificarea convenită și retestăm fluxul afectat." },
        { title: "Recomandăm prevenirea", text: "Propunem măsuri practice când pot reduce repetarea problemei." },
      ],
      primaryCta: "Solicită o reparație",
      secondaryCta: "Începe cu o verificare gratuită",
      secondaryRoute: "healthCheck",
    },
  },
  {
    id: "maintenance",
    routeId: "maintenance",
    enquiry: "maintenance",
    en: {
      eyebrow: "Maintenance and monitoring",
      h1: "Keep your website maintained, monitored and easier to manage.",
      intro:
        "We update the website, keep backups and let you know when the site stops responding.",
      includesTitle: "Care that can be agreed",
      includes: [
        { title: "WordPress updates", text: "Core, theme and plugin updates, on the plan we agree." },
        { title: "Backups", text: "Configuration and verification where the host or plugin supports it." },
        { title: "Availability", text: "We check whether the website is online." },
        { title: "SSL expiry", text: "A check that the certificate is approaching expiry." },
        { title: "Routine security checks", text: "Updates and signs that something needs attention." },
        { title: "Incident notifications", text: "Alerts for the checks that have actually been configured." },
        { title: "Monthly technical summary", text: "A short account of updates, checks and issues in the period." },
        { title: "Planned maintenance", text: "Changes scheduled so they are not a surprise." },
        { title: "Support in the plan", text: "Help for what we agree is included." },
      ],
      primaryCta: "Discuss Website Maintenance",
    },
    ro: {
      eyebrow: "Mentenanță",
      h1: "Menține-ți site-ul actualizat, monitorizat și ușor de administrat.",
      intro:
        "Actualizăm site-ul, păstrăm copii de siguranță și te anunțăm când site-ul nu mai răspunde.",
      includesTitle: "Ce se poate stabili",
      includes: [
        { title: "Actualizări WordPress", text: "Nucleu, temă și module, după planul stabilit împreună." },
        { title: "Copii de siguranță", text: "Configurare și verificare acolo unde găzduirea sau modulul permite." },
        { title: "Disponibilitate", text: "Verificăm dacă site-ul este online." },
        { title: "Expirarea certificatului SSL", text: "O verificare că certificatul se apropie de expirare." },
        { title: "Verificări de securitate de rutină", text: "Actualizări și semne că ceva are nevoie de atenție." },
        { title: "Notificări", text: "Alerte pentru verificările care au fost configurate." },
        { title: "Rezumat tehnic lunar", text: "O prezentare scurtă a actualizărilor, verificărilor și problemelor din perioadă." },
        { title: "Mentenanță planificată", text: "Modificări programate, ca să nu apară pe neașteptate." },
        { title: "Suport în plan", text: "Ajutor pentru ce stabilim că este inclus." },
      ],
      primaryCta: "Solicită o ofertă de mentenanță",
    },
  },
  {
    id: "development",
    routeId: "development",
    enquiry: "development",
    en: {
      eyebrow: "Website development",
      h1: "WordPress websites for businesses.",
      intro:
        "Business websites, redesigns and WooCommerce stores, written in code with no page builder, so they stay fast and easy to maintain. You see a prototype before you pay anything.",
      firstStep: "Prototype before the deposit",
      offersFirst: true,
      offersTitle: "Choose the project",
      offers: [
        {
          routeId: "businessSite",
          title: "Business website",
          text: "A new site of up to 5 pages that explains what you do and brings in enquiries.",
        },
        {
          routeId: "redesign",
          title: "Website redesign",
          text: "A new design and clean code for an existing site, keeping its content and Google rankings.",
        },
        {
          routeId: "store",
          title: "WooCommerce store",
          text: "An online store with payments, shipping and the legal pages it needs.",
        },
      ],
      includesTitle: "Projects this can include",
      includes: [
        { title: "Business websites", text: "Sites that explain a service and generate enquiries." },
        { title: "WordPress websites", text: "A maintainable WordPress build when WordPress is the right base." },
        { title: "Landing pages", text: "Focused pages for a campaign or a specific offer." },
        { title: "Redesigns", text: "A clearer structure for a site that no longer fits the business." },
        { title: "WooCommerce", text: "Store development scoped around the catalogue and checkout you need." },
        { title: "Migrations", text: "Moving a site with care for URLs, content and the launch window." },
        { title: "Themes and templates", text: "Custom presentation when an off-the-shelf theme is a poor fit." },
        { title: "Technical SEO", text: "A clear structure, titles, descriptions and addresses that search engines can read." },
        { title: "Analytics and forms", text: "Measurement and enquiry forms, integrated as agreed." },
      ],
      processTitle: "How a build is delivered",
      process: [
        { title: "Discovery", text: "The business goal, the audience and the constraints." },
        { title: "Scope", text: "What will be built, and what is outside the project." },
        { title: "Prototype", text: "A prototype of the home page, before any payment." },
        { title: "Development", text: "The agreed pages and functionality." },
        { title: "Quality checks", text: "Review of the work against the scope." },
        { title: "Launch", text: "The release plan for the agreed site." },
        { title: "Post-launch support", text: "The support we agree for the period after launch." },
      ],
      limitsTitle: "Agreed separately",
      limits: [
        "Writing, photography, hosting and ongoing support are agreed separately, when you need them.",
      ],
      guide: "wordpress-without-page-builder",
      primaryCta: "Discuss Your Website Project",
    },
    ro: {
      eyebrow: "Dezvoltare web",
      h1: "Creare site-uri web pentru firme.",
      intro:
        "Site de prezentare, redesign sau magazin online, pe WordPress scris în cod, fără page builder, ca să rămână rapid și ușor de întreținut. Vezi un prototip înainte să plătești ceva.",
      firstStep: "Prototip înainte de avans",
      offersFirst: true,
      offersTitle: "Alege proiectul",
      offers: [
        {
          routeId: "businessSite",
          title: "Creare site de prezentare",
          text: "Un site nou, de până la 5 pagini, care explică ce faci și aduce cereri de ofertă.",
        },
        {
          routeId: "redesign",
          title: "Redesign site",
          text: "Design nou și cod curat pentru un site existent, cu conținutul și pozițiile din Google păstrate.",
        },
        {
          routeId: "store",
          title: "Magazin online WooCommerce",
          text: "Magazin cu plăți online, curierat, facturare și paginile legale obligatorii.",
        },
      ],
      includesTitle: "Ce poate include un proiect",
      includes: [
        { title: "Site-uri de prezentare", text: "Site-uri care explică un serviciu și aduc cereri de ofertă." },
        { title: "Site-uri WordPress", text: "O construcție WordPress ușor de întreținut, când WordPress este baza potrivită." },
        { title: "Pagini de destinație", text: "Pagini concentrate pentru o campanie sau o ofertă." },
        { title: "Redesign", text: "O structură mai clară pentru un site care nu mai susține afacerea." },
        { title: "WooCommerce", text: "Dezvoltare de magazin, stabilită în jurul catalogului și al comenzii." },
        { title: "Migrări", text: "Mutarea unui site, cu grijă pentru adrese, conținut și momentul lansării." },
        { title: "Teme și șabloane", text: "Prezentare personalizată când o temă gata făcută nu se potrivește." },
        { title: "SEO tehnic", text: "Structură clară, titluri, descrieri și adrese pe care motoarele de căutare le pot citi." },
        { title: "Analitică și formulare", text: "Măsurare și formulare de contact, integrate cum s-a stabilit." },
      ],
      processTitle: "Cum se livrează",
      process: [
        { title: "Descoperire", text: "Obiectivul afacerii, publicul și constrângerile." },
        { title: "Domeniu", text: "Ce se construiește și ce rămâne în afara proiectului." },
        { title: "Prototip", text: "Un prototip al primei pagini, înainte de orice plată." },
        { title: "Dezvoltare", text: "Paginile și funcțiile convenite." },
        { title: "Verificări de calitate", text: "Revizia lucrării față de domeniul stabilit." },
        { title: "Lansare", text: "Planul de publicare pentru site-ul convenit." },
        { title: "Suport după lansare", text: "Suportul stabilit pentru perioada de după lansare." },
      ],
      limitsTitle: "Stabilite separat",
      limits: [
        "Textele, fotografiile, găzduirea și suportul continuu se stabilesc separat, când ai nevoie de ele.",
      ],
      guide: "wordpress-without-page-builder",
      primaryCta: "Discută proiectul tău",
    },
  },
  {
    id: "businessSite",
    routeId: "businessSite",
    enquiry: "site",
    en: {
      eyebrow: "Business website",
      h1: "A WordPress business website, from 790 EUR.",
      intro:
        "A fast site, written in code with no page builder, that explains clearly what you do and brings in enquiries. You see the prototype of the home page before you pay the deposit.",
      firstStep: "Prototype before the deposit",
      includesTitle: "What a business website includes",
      includes: [
        { title: "Up to 5 pages", text: "Usually Home, Services, About, Projects or Portfolio, and Contact." },
        { title: "A design made for your business", text: "Not a bought template. We start from the prototype you approved." },
        { title: "WordPress written in code", text: "A theme of its own, with no Elementor or other page builder. Fewer plugins, fewer updates that can break something." },
        { title: "Built for phones first", text: "Pages are designed for the small screen first, where most visitors arrive." },
        { title: "Speed", text: "We aim for 90+ in PageSpeed on mobile and show you the measurement at launch." },
        { title: "Technical SEO basics", text: "Titles, descriptions, clean addresses, a sitemap, structured data and Search Console set up." },
        { title: "Contact form and analytics", text: "A form with spam protection, and Google Analytics 4 behind a cookie banner." },
        { title: "Privacy and cookie pages", text: "The pages and the consent banner a business site needs. The legal text comes from you." },
        { title: "Handover", text: "We show you how to edit text and images, and you get the admin account." },
      ],
      processTitle: "How it works: the prototype comes before payment",
      process: [
        { title: "You write to us", text: "What the business does, which pages you need, a rough budget and a few sites you like." },
        { title: "Prototype", text: "Within 1–2 working days you get a prototype of the home page. You pay nothing up to here." },
        { title: "Deposit", text: "If you like the direction, we confirm the scope and price in writing and you pay 50%." },
        { title: "Build", text: "We build the other pages. Usually 1–2 weeks, depending on the text and feedback." },
        { title: "Checks", text: "Phone and desktop, speed, forms and SEO basics. You review and ask for corrections." },
        { title: "Launch", text: "You pay the other 50%, we publish the site and hand over access." },
      ],
      limitsTitle: "What changes the price",
      limits: [
        "Pages beyond the 5 included.",
        "Text written by us, photography or illustrations.",
        "Extra languages.",
        "Integrations: online booking, CRM, newsletter or other services.",
        "Hosting and the domain are paid separately, in your name.",
      ],
      guide: "business-website-cost",
      ...compareFor("en"),
      offersTitle: "Related services",
      offers: [
        { routeId: "redesign", title: "Website redesign", text: "Already have a site? We rebuild it and keep its content and rankings." },
        { routeId: "store", title: "WooCommerce store", text: "Selling online? A store with payments, shipping and legal pages." },
        { routeId: "maintenance", title: "WordPress care", text: "Updates, backups and monitoring after launch, every month." },
      ],
      primaryCta: "Ask for a prototype",
    },
    ro: {
      eyebrow: "Site de prezentare",
      h1: "Site de prezentare pe WordPress, de la 3.900 lei.",
      intro:
        "Un site rapid, scris în cod, fără page builder, care explică clar ce faci și aduce cereri de ofertă. Vezi prototipul primei pagini înainte să plătești avansul.",
      firstStep: "Prototip înainte de avans",
      includesTitle: "Ce include un site de prezentare",
      includes: [
        { title: "Până la 5 pagini", text: "De obicei: Acasă, Servicii, Despre, Proiecte sau Portofoliu și Contact." },
        { title: "Design făcut pentru afacerea ta", text: "Nu un șablon cumpărat. Pornim de la prototipul aprobat de tine." },
        { title: "WordPress scris în cod", text: "Temă proprie, fără Elementor sau alt page builder. Mai puține module, mai puține actualizări care pot strica ceva." },
        { title: "Gândit întâi pentru telefon", text: "Paginile sunt făcute întâi pentru ecranul mic, de unde vin cei mai mulți vizitatori." },
        { title: "Viteză", text: "Țintim peste 90 în PageSpeed pe mobil și îți arătăm măsurătoarea la lansare." },
        { title: "SEO tehnic de bază", text: "Titluri, descrieri, adrese curate, hartă a site-ului, date structurate și Search Console configurat." },
        { title: "Formular de contact și analitică", text: "Formular cu protecție anti-spam și Google Analytics 4, cu banner de cookie-uri." },
        { title: "Pagini de confidențialitate și cookie-uri", text: "Paginile și bannerul de acord de care are nevoie un site de firmă. Textul juridic îl furnizezi tu." },
        { title: "Predare", text: "Îți arătăm cum modifici textele și imaginile și primești contul de administrator." },
      ],
      processTitle: "Cum lucrăm: prototipul vine înainte de plată",
      process: [
        { title: "Ne scrii", text: "Ce face afacerea, ce pagini vrei, un buget orientativ și câteva site-uri care îți plac." },
        { title: "Prototip", text: "În 1–2 zile lucrătoare primești prototipul primei pagini. Până aici nu plătești nimic." },
        { title: "Avans", text: "Dacă îți place direcția, confirmăm în scris ce intră și prețul, iar tu plătești 50%." },
        { title: "Construcție", text: "Facem restul paginilor. De obicei 1–2 săptămâni, în funcție de texte și feedback." },
        { title: "Verificări", text: "Telefon și calculator, viteză, formulare și SEO de bază. Tu verifici și ceri corecturi." },
        { title: "Lansare", text: "Plătești restul de 50%, publicăm site-ul și îți predăm accesul." },
      ],
      limitsTitle: "Ce influențează prețul",
      limits: [
        "Pagini în plus față de cele 5 incluse.",
        "Texte scrise de noi, fotografii sau ilustrații.",
        "Limbi în plus.",
        "Integrări: programări online, CRM, newsletter sau alte servicii.",
        "Găzduirea și domeniul se plătesc separat, pe numele tău.",
      ],
      guide: "business-website-cost",
      ...compareFor("ro"),
      offersTitle: "Servicii înrudite",
      offers: [
        { routeId: "redesign", title: "Redesign site", text: "Ai deja un site? Îl refacem și păstrăm conținutul și pozițiile din Google." },
        { routeId: "store", title: "Magazin online WooCommerce", text: "Vinzi online? Magazin cu plăți, curierat și pagini legale." },
        { routeId: "maintenance", title: "Mentenanță WordPress", text: "Actualizări, copii de siguranță și monitorizare după lansare, lunar." },
      ],
      primaryCta: "Cere un prototip",
    },
  },
  {
    id: "redesign",
    routeId: "redesign",
    enquiry: "redesign",
    en: {
      eyebrow: "Website redesign",
      h1: "A redesign for the website that no longer brings in clients.",
      intro:
        "Does the site look dated, load slowly or feel hard to change? We rebuild it in code, with no page builder, and keep its content and Google rankings. You see a prototype of the new home page before the deposit.",
      firstStep: "Free check or a prototype",
      includesTitle: "What a redesign includes",
      includes: [
        { title: "A look at the current site", text: "What works, what doesn't, and which pages bring visits (from Analytics and Search Console, if you have them)." },
        { title: "A new design", text: "Built from the prototype you approve, with your logo and colours." },
        { title: "Rebuilt in code", text: "A theme of its own, with no page builder. Plugins that are no longer needed come out." },
        { title: "Content moved across", text: "Text, images and posts move to the new design. Up to 5 pages are included." },
        { title: "Addresses and redirects", text: "Pages keep their URLs where possible; changed ones redirect (301) to the new page." },
        { title: "SEO carried over", text: "Titles, descriptions, structured data and the sitemap, then a Search Console check after launch." },
        { title: "Speed before and after", text: "We measure the old site and the new one, so you see the difference." },
        { title: "Work on a copy", text: "The live site stays unchanged until you approve the new version." },
        { title: "Handover", text: "We show you how to edit the site, and you keep the admin account." },
      ],
      processTitle: "How a redesign works",
      process: [
        { title: "Start", text: "Send the address. A free health check shows what the redesign should fix first." },
        { title: "Prototype", text: "Within 1–2 working days you get a prototype of the new home page. You pay nothing up to here." },
        { title: "Deposit", text: "If you like it, we confirm the scope and price in writing and you pay 50%." },
        { title: "Build on a copy", text: "We rebuild the pages on a separate copy, with the content and redirects in place." },
        { title: "Checks", text: "Redirects, forms, speed and phone layout. You review and ask for corrections." },
        { title: "Launch", text: "You pay the other 50%, we switch the site over and check Search Console in the days after." },
      ],
      guide: "redesign-or-new-site",
      limitsTitle: "What changes the price",
      limits: [
        "Pages beyond the 5 included.",
        "A store, or features the current site doesn't have.",
        "Rewriting the text, or new photography.",
        "Extra languages.",
        "Moving to a new host or domain.",
      ],
      ...compareFor("en"),
      offersTitle: "Related services",
      offers: [
        { routeId: "businessSite", title: "Business website", text: "Starting from scratch? A new site of up to 5 pages." },
        { routeId: "store", title: "WooCommerce store", text: "Want to sell online? A store with payments and shipping." },
        { routeId: "maintenance", title: "WordPress care", text: "Keep the new site updated, backed up and monitored." },
      ],
      primaryCta: "Discuss a redesign",
      secondaryCta: "Start with a Free Website Health Check",
      secondaryRoute: "healthCheck",
    },
    ro: {
      eyebrow: "Redesign site",
      h1: "Redesign pentru site-ul care nu mai aduce clienți.",
      intro:
        "Site-ul arată vechi, se încarcă greu sau e greu de modificat? Îl refacem în cod, fără page builder, și păstrăm conținutul și pozițiile din Google. Vezi un prototip al noii prime pagini înainte de avans.",
      firstStep: "Verificare gratuită sau prototip",
      includesTitle: "Ce include un redesign",
      includes: [
        { title: "Analiza site-ului actual", text: "Ce funcționează, ce nu și ce pagini aduc vizite (din Analytics și Search Console, dacă le ai)." },
        { title: "Design nou", text: "Pornind de la prototipul aprobat de tine, cu logo-ul și culorile tale." },
        { title: "Refăcut în cod", text: "Temă proprie, fără page builder. Scoatem modulele care nu mai sunt necesare." },
        { title: "Conținutul mutat", text: "Textele, imaginile și articolele trec în noul design. Sunt incluse până la 5 pagini." },
        { title: "Adrese și redirecționări", text: "Paginile își păstrează adresele unde se poate; cele schimbate redirecționează (301) spre pagina nouă." },
        { title: "SEO păstrat", text: "Titluri, descrieri, date structurate și harta site-ului, apoi o verificare în Search Console după lansare." },
        { title: "Viteză înainte și după", text: "Măsurăm site-ul vechi și pe cel nou, ca să vezi diferența." },
        { title: "Lucru pe o copie", text: "Site-ul live rămâne neschimbat până aprobi noua versiune." },
        { title: "Predare", text: "Îți arătăm cum modifici site-ul și păstrezi contul de administrator." },
      ],
      processTitle: "Cum decurge un redesign",
      process: [
        { title: "Început", text: "Trimiți adresa. Verificarea gratuită arată ce ar trebui să rezolve întâi redesignul." },
        { title: "Prototip", text: "În 1–2 zile lucrătoare primești prototipul noii prime pagini. Până aici nu plătești nimic." },
        { title: "Avans", text: "Dacă îți place, confirmăm în scris ce intră și prețul, iar tu plătești 50%." },
        { title: "Construcție pe copie", text: "Refacem paginile pe o copie separată, cu conținutul și redirecționările pregătite." },
        { title: "Verificări", text: "Redirecționări, formulare, viteză și afișare pe telefon. Tu verifici și ceri corecturi." },
        { title: "Lansare", text: "Plătești restul de 50%, trecem site-ul pe noua versiune și verificăm Search Console în zilele următoare." },
      ],
      guide: "redesign-or-new-site",
      limitsTitle: "Ce influențează prețul",
      limits: [
        "Pagini în plus față de cele 5 incluse.",
        "Un magazin sau funcții pe care site-ul actual nu le are.",
        "Rescrierea textelor sau fotografii noi.",
        "Limbi în plus.",
        "Mutarea pe altă găzduire sau alt domeniu.",
      ],
      ...compareFor("ro"),
      offersTitle: "Servicii înrudite",
      offers: [
        { routeId: "businessSite", title: "Creare site de prezentare", text: "Pornești de la zero? Un site nou, de până la 5 pagini." },
        { routeId: "store", title: "Magazin online WooCommerce", text: "Vrei să vinzi online? Magazin cu plăți și curierat." },
        { routeId: "maintenance", title: "Mentenanță WordPress", text: "Site-ul nou rămâne actualizat, cu copii de siguranță și monitorizat." },
      ],
      primaryCta: "Discută un redesign",
      secondaryCta: "Începe cu o verificare gratuită",
      secondaryRoute: "healthCheck",
    },
  },
  {
    id: "store",
    routeId: "store",
    enquiry: "store",
    en: {
      eyebrow: "WooCommerce store",
      h1: "A WooCommerce online store, from 1,790 EUR.",
      intro:
        "A fast store, written in code with no page builder, with online payments, shipping and the legal pages a shop needs. You see the prototype before you pay the deposit.",
      firstStep: "Prototype before the deposit",
      includesTitle: "What a WooCommerce store includes",
      includes: [
        { title: "Catalogue", text: "Categories, filters, product variations (size, colour) and search." },
        { title: "A simple checkout", text: "Cart and checkout designed to be easy on a phone." },
        { title: "Payments", text: "Card payments through a processor such as Stripe, plus bank transfer or cash on delivery where you offer them." },
        { title: "Shipping", text: "Your couriers, shipping rules and free delivery above a threshold." },
        { title: "Invoicing", text: "A link to your invoicing software, where it has a WooCommerce integration." },
        { title: "Legal pages", text: "Terms, privacy, cookies, delivery and returns, and the consumer-protection links your market requires." },
        { title: "Order emails", text: "Order and shipping emails with your business details." },
        { title: "Speed and SEO", text: "Fast product pages and product structured data, so search engines can read prices and stock." },
        { title: "Analytics", text: "Google Analytics 4 with shop events (view, cart, purchase), behind the cookie banner." },
      ],
      processTitle: "How a store is built",
      process: [
        { title: "You write to us", text: "What you sell, roughly how many products, how you take payment and ship, and a rough budget." },
        { title: "Prototype", text: "Within 1–2 working days you get a prototype of the home page or a product page. You pay nothing up to here." },
        { title: "Deposit", text: "If you like it, we confirm the scope and price in writing and you pay 50%." },
        { title: "Build", text: "Catalogue, checkout, payments, shipping and invoicing. Usually 2–3 weeks." },
        { title: "Test orders", text: "We place test orders through each payment and shipping option. You review and ask for corrections." },
        { title: "Launch", text: "You pay the other 50%, we publish the store and show you how to manage orders and products." },
      ],
      limitsTitle: "What changes the price",
      limits: [
        "How many products we import, and from where.",
        "Extra integrations: ERP, stock sync, marketplaces.",
        "Extra languages or currencies.",
        "Product text and photography.",
        "Hosting and the domain are paid separately, in your name.",
      ],
      ...compareFor("en"),
      offersTitle: "Related services",
      offers: [
        { routeId: "businessSite", title: "Business website", text: "No shop needed? A business site of up to 5 pages." },
        { routeId: "redesign", title: "Website redesign", text: "Already have a store? We rebuild it and keep its rankings." },
        { routeId: "maintenance", title: "WordPress care", text: "Updates, backups and monitoring for the store, every month." },
      ],
      primaryCta: "Discuss a store",
    },
    ro: {
      eyebrow: "Magazin online",
      h1: "Magazin online WooCommerce, de la 8.900 lei.",
      intro:
        "Un magazin rapid, scris în cod, fără page builder, cu plăți online, curierat, facturare și paginile legale obligatorii. Vezi prototipul înainte să plătești avansul.",
      firstStep: "Prototip înainte de avans",
      includesTitle: "Ce include un magazin online",
      includes: [
        { title: "Catalog", text: "Categorii, filtre, variante de produs (mărime, culoare) și căutare." },
        { title: "Comandă simplă", text: "Coș și finalizarea comenzii gândite să fie ușoare pe telefon." },
        { title: "Plăți", text: "Card prin procesatori precum Netopia, EuPlătesc sau Stripe, plus transfer bancar și ramburs." },
        { title: "Livrare", text: "Curierii tăi (de exemplu FAN Courier, Sameday, Cargus), reguli de cost și livrare gratuită peste un prag." },
        { title: "Facturare", text: "Legătură cu programul de facturare, de exemplu SmartBill sau Oblio, dacă are modul pentru WooCommerce." },
        { title: "Pagini legale", text: "Termeni, confidențialitate, cookie-uri, livrare și retur, plus linkurile ANPC și SAL/SOL." },
        { title: "E-mailuri de comandă", text: "Confirmări de comandă și de livrare în română, cu datele firmei." },
        { title: "Viteză și SEO", text: "Pagini de produs rapide și date structurate, ca motoarele de căutare să citească prețul și stocul." },
        { title: "Analitică", text: "Google Analytics 4 cu evenimente de magazin (vizualizare, coș, comandă), cu banner de cookie-uri." },
      ],
      processTitle: "Cum construim un magazin",
      process: [
        { title: "Ne scrii", text: "Ce vinzi, cam câte produse, cum încasezi și cum livrezi, plus un buget orientativ." },
        { title: "Prototip", text: "În 1–2 zile lucrătoare primești prototipul primei pagini sau al unei pagini de produs. Până aici nu plătești nimic." },
        { title: "Avans", text: "Dacă îți place, confirmăm în scris ce intră și prețul, iar tu plătești 50%." },
        { title: "Construcție", text: "Catalog, comandă, plăți, curierat și facturare. De obicei 2–3 săptămâni." },
        { title: "Comenzi de test", text: "Plasăm comenzi de test prin fiecare metodă de plată și livrare. Tu verifici și ceri corecturi." },
        { title: "Lansare", text: "Plătești restul de 50%, publicăm magazinul și îți arătăm cum gestionezi comenzile și produsele." },
      ],
      limitsTitle: "Ce influențează prețul",
      limits: [
        "Câte produse importăm și de unde.",
        "Integrări în plus: ERP, sincronizare de stoc, marketplace-uri.",
        "Limbi sau monede în plus.",
        "Texte și fotografii de produs.",
        "Găzduirea și domeniul se plătesc separat, pe numele tău.",
      ],
      ...compareFor("ro"),
      offersTitle: "Servicii înrudite",
      offers: [
        { routeId: "businessSite", title: "Creare site de prezentare", text: "Nu ai nevoie de magazin? Un site de până la 5 pagini." },
        { routeId: "redesign", title: "Redesign site", text: "Ai deja un magazin? Îl refacem și păstrăm pozițiile din Google." },
        { routeId: "maintenance", title: "Mentenanță WordPress", text: "Actualizări, copii de siguranță și monitorizare pentru magazin, lunar." },
      ],
      primaryCta: "Discută un magazin",
    },
  },
  {
    id: "custom",
    routeId: "custom",
    enquiry: "custom",
    en: {
      eyebrow: "Custom development",
      h1: "Custom functionality for the way your business works.",
      intro:
        "When a website or an internal process needs something specific, the work is scoped after the problem and the constraints are understood. The simplest reliable solution is preferred.",
      includesTitle: "Examples of custom work",
      includes: [
        { title: "WordPress plugins and features", text: "Functionality written for the site, rather than stacked from unrelated plugins." },
        { title: "API integrations", text: "Connections to services the business already uses." },
        { title: "Data synchronisation", text: "Moving or matching records between systems on an agreed schedule." },
        { title: "Workflow automation", text: "Removing a repeated manual step when a reliable integration can do it." },
        { title: "AI when it helps", text: "We use it when it is the simplest way to solve a concrete problem." },
        { title: "Internal tools", text: "Small dashboards or tools for a team, scoped as their own project." },
        { title: "Web applications", text: "A custom application when a website plugin is the wrong shape." },
        { title: "Third-party services", text: "Payments, CRM, stock or other services, connected within their limits." },
      ],
      limitsTitle: "How scope is set",
      limits: [
        "Each solution is priced after we understand the problem and the systems you already use.",
      ],
      primaryCta: "Discuss a Custom Solution",
    },
    ro: {
      eyebrow: "Dezvoltare personalizată",
      h1: "Funcționalități personalizate pentru modul în care lucrează afacerea ta.",
      intro:
        "Când un site sau un proces intern are nevoie de ceva specific, lucrarea se stabilește după ce sunt clare problema și constrângerile. Preferăm cea mai simplă soluție fiabilă.",
      includesTitle: "Exemple de lucrări personalizate",
      includes: [
        { title: "Module și funcții WordPress", text: "Funcționalitate scrisă pentru site, nu adăugată din module fără legătură." },
        { title: "Integrări API", text: "Legături cu serviciile pe care afacerea le folosește deja." },
        { title: "Sincronizare de date", text: "Transfer sau potrivire de înregistrări între sisteme, după un program stabilit." },
        { title: "Automatizarea fluxurilor", text: "Scoaterea unui pas manual repetat, când o integrare fiabilă îl poate face." },
        { title: "AI când ajută", text: "Îl folosim când este cea mai simplă cale pentru o problemă concretă." },
        { title: "Unelte interne", text: "Panouri sau unelte mici pentru o echipă, ca proiect separat." },
        { title: "Aplicații web", text: "O aplicație dedicată când un modul de site nu este forma potrivită." },
        { title: "Servicii terțe", text: "Plăți, CRM, stoc sau alte servicii, conectate în limitele lor." },
      ],
      limitsTitle: "Cum se stabilește domeniul",
      limits: [
        "Fiecare soluție se evaluează după ce înțelegem problema și sistemele pe care le folosești deja.",
      ],
      primaryCta: "Discută o soluție personalizată",
    },
  },
];

export function getService(id: ServiceId) {
  const service = serviceList.find((item) => item.id === id);
  if (!service) throw new Error(`Unknown service: ${id}`);
  return service;
}

export function serviceCopy(id: ServiceId, locale: Locale) {
  const service = getService(id);
  return { ...service, copy: service[locale] };
}
