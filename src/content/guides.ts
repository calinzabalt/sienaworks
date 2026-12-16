import type { EnquiryService } from "../lib/enquiry";
import { plainText } from "../lib/inline";
import { guideIdForSlug, guideSlugsFor, type GuideId } from "./guide-slugs";
import { formatAmount, pricingPlans } from "./pricing";
import type { Locale, RouteId } from "./types";

/**
 * Long-form guides. Text may use the inline markup from `lib/inline`
 * (`**bold**`, `[anchor](route:pricing)`) and `{price:<plan id>}`, which is filled in
 * from `pricing.ts`, so a guide never states a price the pricing page doesn't.
 */
export type GuideBlock =
  | { type: "h2"; id: string; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type GuideCopy = {
  /** H1 on the page. */
  title: string;
  /** <title>, before " | Sienaworks". */
  seoTitle: string;
  seoDescription: string;
  /** Short line on the list page and under the H1. */
  lead: string;
  blocks: GuideBlock[];
  cta: { title: string; text: string; primary: string; secondary: string };
};

export type Guide = {
  id: GuideId;
  /** ISO dates. */
  published: string;
  updated: string;
  /** Contact form preset for the main call to action. */
  enquiry: EnquiryService;
  /** The offer page the guide leads to. */
  related: RouteId;
  en: GuideCopy;
  ro: GuideCopy;
};

const guides: Guide[] = [
  {
    id: "business-website-cost",
    published: "2026-12-16",
    updated: "2026-12-16",
    enquiry: "site",
    related: "businessSite",
    ro: {
      title: "Cât costă un site de prezentare în 2027",
      seoTitle: "Cât costă un site de prezentare în 2027",
      seoDescription:
        "Ce intră în prețul unui site de prezentare, ce îl scumpește și ce plătești după lansare. Plus prețurile Sienaworks: de la {price:site}.",
      lead:
        "Ce plătești de fapt când comanzi un site de prezentare, ce îl scumpește, ce costuri apar după lansare și cum compari două oferte.",
      blocks: [
        {
          type: "p",
          text: "Ofertele pentru un site de prezentare diferă mult de la o firmă la alta, iar diferența vine aproape mereu din ce intră în preț, nu din numărul de pagini. Mai jos găsești ce ar trebui să primești, ce face un proiect mai scump, ce costuri vin după lansare și ce întrebări să pui înainte să alegi. La final sunt prețurile noastre, cu tot ce include fiecare.",
        },
        { type: "h2", id: "raspunsul-scurt", text: "Răspunsul scurt" },
        {
          type: "p",
          text: "La Sienaworks, un site de prezentare pe WordPress, de până la 5 pagini, pornește de la **{price:site}**. Prețul final depinde de patru lucruri: câte pagini ai, cine scrie textele, în câte limbi apare site-ul și ce trebuie legat de el (programări online, CRM, newsletter). Domeniul și găzduirea se plătesc separat, pe numele tău, iar mentenanța după lansare e opțională.",
        },
        {
          type: "p",
          text: "Dacă primești o ofertă mult mai mică sau mult mai mare decât te așteptai, nu te uita întâi la sumă. Uită-te la ce primești pentru ea și la cât te costă site-ul în anii de după.",
        },
        { type: "h2", id: "de-ce-difera-preturile", text: "De ce diferă atât de mult prețurile" },
        {
          type: "p",
          text: "Sub numele de „site de prezentare” se vând lucruri foarte diferite. Cele mai multe oferte intră într-una din patru categorii:",
        },
        {
          type: "ul",
          items: [
            "**Site construit singur pe o platformă online**, cu abonament. Costul de pornire e mic, dar plătești lunar cât timp site-ul există, iar site-ul rămâne legat de platformă.",
            "**Temă gata făcută și page builder** (Elementor sau similar). Se face repede, așa că e de obicei varianta ieftină printre ofertele freelancerilor și ale agențiilor. Costul apare mai târziu: pagini mai grele, multe module de actualizat și un design pe care îl strici ușor când modifici ceva.",
            "**Temă proprie, scrisă în cod.** Designul se face pentru afacerea ta, iar tema conține doar ce folosește site-ul. Costă mai mult la început decât o temă cumpărată, dar rămâne rapid și ieftin de întreținut. Așa lucrăm noi.",
            "**Agenție cu echipă completă**: strategie, texte, fotografie, design și dezvoltare. Primești mai multe servicii într-un singur contract, iar prețul crește pe măsură.",
          ],
        },
        {
          type: "p",
          text: "Niciuna nu e greșită în sine. Întrebarea bună e cât de mult depinde afacerea ta de site: dacă de acolo vin cererile de ofertă, merită un site care se încarcă repede și nu se strică la prima actualizare.",
        },
        { type: "h2", id: "ce-include-pretul", text: "Ce ar trebui să includă prețul" },
        {
          type: "p",
          text: "Oricine l-ar face, un site de prezentare pentru o firmă ar trebui să vină cu lucrurile de mai jos. Dacă oferta nu le pomenește, întreabă:",
        },
        {
          type: "ul",
          items: [
            "Paginile de bază: de obicei Acasă, Servicii, Despre, Proiecte sau Portofoliu și Contact.",
            "Pagini gândite întâi pentru telefon, nu doar „responsive” pe hârtie.",
            "Viteză măsurată: un scor PageSpeed pe mobil arătat la lansare, nu doar o promisiune.",
            "SEO tehnic de bază: titlu și descriere pentru fiecare pagină, adrese curate, hartă a site-ului (sitemap), date structurate și Search Console configurat.",
            "Un formular de contact cu protecție anti-spam, testat, care trimite mesajele unde trebuie.",
            "Google Analytics 4 sau altă măsurare, cu un banner de cookie-uri care cere acordul vizitatorului.",
            "Paginile de confidențialitate și de cookie-uri.",
            "Predarea: contul de administrator și o scurtă instruire despre cum modifici textele și imaginile.",
          ],
        },
        {
          type: "p",
          text: "Toate acestea sunt incluse în oferta noastră de [creare site de prezentare](route:businessSite), de la {price:site}.",
        },
        { type: "h2", id: "ce-scumpeste-un-site", text: "Ce scumpește un site de prezentare" },
        {
          type: "p",
          text: "Un preț „de la” acoperă de obicei un număr fix de pagini, cu textele și imaginile primite de la tine. Iată ce îl crește și de ce:",
        },
        {
          type: "table",
          head: ["Ce adaugi", "De ce costă în plus"],
          rows: [
            ["Pagini în plus", "Fiecare pagină are nevoie de structură, design pentru telefon și calculator, texte așezate și verificări."],
            ["Texte scrise de noi", "Un text bun de prezentare cere discuții despre afacere și câteva runde de corecturi."],
            ["Fotografii sau ilustrații", "Pozele proprii arată mai bine decât cele de stoc, dar înseamnă o ședință foto sau un ilustrator."],
            ["Limbi în plus", "Fiecare limbă înseamnă texte, titluri pentru Google și verificări încă o dată."],
            ["Integrări", "Programările online, CRM-ul sau newsletterul trebuie legate, testate și urmărite."],
            ["Funcții care nu țin de prezentare", "Un magazin, conturi de client sau un calculator de preț sunt alt tip de proiect."],
          ],
        },
        {
          type: "p",
          text: "Dacă vrei să vinzi online, nu lipi un coș de cumpărături pe un site de prezentare. Un [magazin online WooCommerce](route:store) are nevoie de plăți, livrare, facturare și pagini legale proprii și pornește de la {price:store}.",
        },
        { type: "h2", id: "costuri-dupa-lansare", text: "Costuri care apar după lansare" },
        {
          type: "p",
          text: "Prețul site-ului e o plată unică. Unele costuri vin însă în fiecare an sau în fiecare lună și e bine să le știi de la început:",
        },
        {
          type: "ul",
          items: [
            "**Domeniul** (de exemplu numefirma.ro) se plătește la un registrar și trebuie să fie pe numele firmei tale, nu al celui care face site-ul.",
            "**Găzduirea** se plătește la firma de hosting pe care o alegi. Un site de prezentare nu are nevoie de cel mai scump pachet, dar nici de cel mai ieftin, dacă de el depind clienții.",
            "**Mentenanța**: WordPress, tema și modulele primesc actualizări regulat. Le poți face singur sau poți alege un [plan de mentenanță WordPress](route:maintenance), de la {price:care}, cu actualizări, copii de siguranță și monitorizare.",
            "**Modificări mai mari**: o pagină sau o secțiune nouă, peste ce poți edita singur din panou.",
          ],
        },
        {
          type: "p",
          text: "Un site scris în cod, cu puține module, ține jos costul mentenanței: sunt mai puține actualizări care pot strica ceva și mai puțin cod străin de urmărit.",
        },
        { type: "h2", id: "preturi-sienaworks", text: "Cât costă la Sienaworks" },
        {
          type: "p",
          text: "Prețurile noastre de pornire pentru 2027 sunt mai jos. Lista completă, cu reparații și optimizare, e pe pagina de [prețuri pentru creare site și mentenanță](route:pricing).",
        },
        {
          type: "table",
          head: ["Proiect", "Preț de pornire", "Ce primești"],
          rows: [
            ["Site de prezentare", "de la {price:site}", "Până la 5 pagini, temă proprie scrisă în cod, SEO tehnic de bază, formular, analitică și predare."],
            ["Redesign site", "de la {price:redesign}", "Design nou pentru un site existent, conținutul mutat, redirecționări și pozițiile din Google păstrate."],
            ["Magazin online WooCommerce", "de la {price:store}", "Plăți, livrare și paginile legale obligatorii, gata de vânzare."],
            ["Mentenanță WordPress", "de la {price:care}", "Actualizări, copii de siguranță și monitorizare."],
          ],
        },
        { type: "p", text: "Așa ajungi de la primul mesaj la site-ul publicat:" },
        {
          type: "ol",
          items: [
            "Ne scrii ce face afacerea, ce pagini vrei, un buget orientativ și câteva site-uri care îți plac.",
            "În 1–2 zile lucrătoare primești prototipul primei pagini. Până aici nu plătești nimic.",
            "Dacă îți place direcția, confirmăm în scris ce intră și prețul, iar tu plătești un avans de 50%.",
            "Construim restul paginilor, de obicei în 1–2 săptămâni, în funcție de texte și de feedback.",
            "Verifici site-ul pe telefon și pe calculator și ceri corecturi.",
            "Plătești restul de 50%, publicăm site-ul și îți predăm accesul.",
          ],
        },
        {
          type: "p",
          text: "Prototipul e motivul pentru care nu trebuie să ghicești: vezi cum arată site-ul înainte să plătești ceva. Dacă ai deja un site și vrei să-l refaci, citește despre [redesign site WordPress](route:redesign).",
        },
        { type: "h2", id: "cum-compari-ofertele", text: "Cum compari două oferte" },
        {
          type: "p",
          text: "Pune aceleași întrebări fiecărei firme. Răspunsurile spun mai mult decât prețul:",
        },
        {
          type: "ul",
          items: [
            "Câte pagini intră în preț și cât costă o pagină în plus?",
            "Site-ul folosește un page builder sau o temă scrisă pentru el?",
            "Pe numele cui sunt domeniul, găzduirea și contul de administrator?",
            "Ce scor PageSpeed pe mobil are site-ul la lansare și cum îl verific?",
            "Cine scrie textele și cine le plătește?",
            "Văd ceva înainte să plătesc avansul?",
            "Cine face actualizările după lansare și cât costă?",
          ],
        },
        {
          type: "p",
          text: "Dacă o ofertă nu răspunde clar la aceste întrebări, prețul ei mic poate ieși scump mai târziu.",
        },
        { type: "h2", id: "urmatorul-pas", text: "Următorul pas" },
        {
          type: "p",
          text: "Ai deja un site și nu știi dacă merită refăcut sau doar reparat? Începe cu [verificarea gratuită a site-ului](route:healthCheck): primești un răspuns scris, în PDF, în 24–48 de ore lucrătoare. Pornești de la zero? Scrie-ne ce face afacerea ta și îți trimitem un prototip.",
        },
      ],
      cta: {
        title: "Vrei să vezi cum ar arăta site-ul tău?",
        text: "Spune-ne ce face afacerea și ce pagini îți trebuie. Primești prototipul primei pagini în 1–2 zile lucrătoare, înainte de orice plată.",
        primary: "Cere un prototip",
        secondary: "Verificare gratuită",
      },
    },
    en: {
      title: "How much does a business website cost in 2027?",
      seoTitle: "How Much Does a Business Website Cost in 2027?",
      seoDescription:
        "What goes into the price of a business website, what makes it cost more and what you pay after launch. With Sienaworks prices: from {price:site}.",
      lead:
        "What you actually pay for when you order a business website, what makes it cost more, what comes after launch and how to compare two quotes.",
      blocks: [
        {
          type: "p",
          text: "Quotes for a business website vary a lot from one company to the next, and the difference almost always comes from what is included, not from the number of pages. Below you will find what you should get, what makes a project cost more, which costs come after launch and what to ask before you choose. Our own prices are at the end, with what each one includes.",
        },
        { type: "h2", id: "short-answer", text: "The short answer" },
        {
          type: "p",
          text: "At Sienaworks, a WordPress business website of up to 5 pages starts at **{price:site}**. The final price depends on four things: how many pages you need, who writes the text, how many languages the site is in, and what it has to connect to (online booking, a CRM, a newsletter). The domain and hosting are paid separately, in your name, and care after launch is optional.",
        },
        {
          type: "p",
          text: "If a quote is far lower or far higher than you expected, don't look at the amount first. Look at what you get for it, and at what the site will cost you in the years after.",
        },
        { type: "h2", id: "why-prices-differ", text: "Why prices differ so much" },
        {
          type: "p",
          text: "Very different things are sold as a \"business website\". Most quotes fall into one of four groups:",
        },
        {
          type: "ul",
          items: [
            "**A site you build yourself on an online platform**, by subscription. It is cheap to start, but you pay every month for as long as the site exists, and the site stays tied to the platform.",
            "**A ready-made theme and a page builder** (Elementor or similar). It is quick to build, so it is usually the cheaper option among freelancers and agencies. The cost shows up later: heavier pages, many plugins to update and a layout that is easy to break when you edit something.",
            "**A custom theme written in code.** The design is made for your business and the theme holds only what the site uses. It costs more up front than a bought theme, but it stays fast and cheap to look after. This is how we work.",
            "**A full-service agency**: strategy, copywriting, photography, design and development. You get more services in one contract, and the price grows with them.",
          ],
        },
        {
          type: "p",
          text: "None of these is wrong in itself. The useful question is how much your business depends on the site: if that is where enquiries come from, it is worth having a site that loads quickly and doesn't break at the first update.",
        },
        { type: "h2", id: "what-the-price-should-include", text: "What the price should include" },
        {
          type: "p",
          text: "Whoever builds it, a business website should come with the things below. If a quote doesn't mention them, ask:",
        },
        {
          type: "ul",
          items: [
            "The core pages: usually Home, Services, About, Projects or Portfolio, and Contact.",
            "Pages designed for the phone first, not just \"responsive\" on paper.",
            "Measured speed: a mobile PageSpeed score shown at launch, not just a promise.",
            "Technical SEO basics: a title and description for every page, clean addresses, a sitemap, structured data and Search Console set up.",
            "A tested contact form with spam protection that delivers messages where they should go.",
            "Google Analytics 4 or other measurement, behind a cookie banner that asks for consent.",
            "Privacy and cookie pages.",
            "Handover: the admin account and a short walkthrough of how to edit text and images.",
          ],
        },
        {
          type: "p",
          text: "All of this is included in our [business website offer](route:businessSite), from {price:site}.",
        },
        { type: "h2", id: "what-makes-it-cost-more", text: "What makes a business website cost more" },
        {
          type: "p",
          text: "A \"from\" price usually covers a fixed number of pages, with text and images you provide. This is what raises it, and why:",
        },
        {
          type: "table",
          head: ["What you add", "Why it costs more"],
          rows: [
            ["Extra pages", "Each page needs structure, a phone and desktop layout, text put in place and checks."],
            ["Text written for you", "Good service copy takes conversations about the business and a few rounds of edits."],
            ["Photography or illustration", "Your own photos look better than stock, but they mean a photo shoot or an illustrator."],
            ["Extra languages", "Every language means the text, the titles for Google and the checks once more."],
            ["Integrations", "Online booking, a CRM or a newsletter has to be connected, tested and kept working."],
            ["Features beyond a brochure site", "A shop, customer accounts or a price calculator are a different kind of project."],
          ],
        },
        {
          type: "p",
          text: "If you want to sell online, don't bolt a cart onto a business website. A [WooCommerce store](route:store) needs its own payments, shipping, invoicing and legal pages, and starts from {price:store}.",
        },
        { type: "h2", id: "costs-after-launch", text: "Costs that come after launch" },
        {
          type: "p",
          text: "The price of the site is a one-off payment. Some costs come every year or every month, though, and it helps to know them from the start:",
        },
        {
          type: "ul",
          items: [
            "**The domain** (for example yourcompany.com) is paid to a registrar and should be in your company's name, not the developer's.",
            "**Hosting** is paid to the hosting company you choose. A business website doesn't need the most expensive plan, but not the cheapest either if clients depend on it.",
            "**Care**: WordPress, the theme and the plugins get regular updates. You can apply them yourself or choose a [WordPress care plan](route:maintenance) from {price:care}, with updates, backups and monitoring.",
            "**Bigger changes**: a new page or section, beyond what you can edit yourself in the admin.",
          ],
        },
        {
          type: "p",
          text: "A site written in code, with few plugins, keeps care costs down: there are fewer updates that can break something and less third-party code to keep an eye on.",
        },
        { type: "h2", id: "sienaworks-prices", text: "What it costs at Sienaworks" },
        {
          type: "p",
          text: "Our starting prices for 2027 are below. The full list, with repairs and speed work, is on the [website pricing page](route:pricing).",
        },
        {
          type: "table",
          head: ["Project", "Starting price", "What you get"],
          rows: [
            ["Business website", "from {price:site}", "Up to 5 pages, a custom theme written in code, technical SEO basics, a form, analytics and handover."],
            ["Website redesign", "from {price:redesign}", "A new design for an existing site, content moved across, redirects and Google rankings kept."],
            ["WooCommerce store", "from {price:store}", "Payments, shipping and the required legal pages, ready to sell."],
            ["WordPress care", "from {price:care}", "Updates, backups and monitoring."],
          ],
        },
        { type: "p", text: "This is how you get from the first message to a live site:" },
        {
          type: "ol",
          items: [
            "You tell us what the business does, which pages you need, a rough budget and a few sites you like.",
            "Within 1–2 working days you get a prototype of the home page. You pay nothing up to here.",
            "If you like the direction, we confirm the scope and price in writing and you pay a 50% deposit.",
            "We build the other pages, usually in 1–2 weeks, depending on the text and feedback.",
            "You review the site on a phone and a computer and ask for corrections.",
            "You pay the other 50%, we publish the site and hand over access.",
          ],
        },
        {
          type: "p",
          text: "The prototype is why you don't have to guess: you see the site before you pay anything. If you already have a site and want it rebuilt, read about our [WordPress website redesign](route:redesign).",
        },
        { type: "h2", id: "comparing-quotes", text: "How to compare two quotes" },
        {
          type: "p",
          text: "Ask every company the same questions. The answers tell you more than the price:",
        },
        {
          type: "ul",
          items: [
            "How many pages are included, and what does an extra page cost?",
            "Does the site use a page builder, or a theme written for it?",
            "Whose name are the domain, the hosting and the admin account in?",
            "What mobile PageSpeed score will the site have at launch, and how can I check it?",
            "Who writes the text, and who pays for it?",
            "Do I see anything before I pay the deposit?",
            "Who applies updates after launch, and what does that cost?",
          ],
        },
        {
          type: "p",
          text: "If a quote can't answer these clearly, its low price may turn out expensive later.",
        },
        { type: "h2", id: "next-step", text: "Next step" },
        {
          type: "p",
          text: "Already have a site and not sure whether it needs a rebuild or just a fix? Start with the [free website health check](route:healthCheck): you get a written reply, as a PDF, within 24–48 working hours. Starting from scratch? Tell us what your business does and we'll send you a prototype.",
        },
      ],
      cta: {
        title: "Want to see what your site could look like?",
        text: "Tell us what the business does and which pages you need. You get a prototype of the home page within 1–2 working days, before any payment.",
        primary: "Ask for a prototype",
        secondary: "Free health check",
      },
    },
  },
];

export function allGuides() {
  return guides;
}

export function guideById(id: GuideId) {
  return guides.find((guide) => guide.id === id);
}

export function guideBySlug(slug: string, locale: Locale) {
  const id = guideIdForSlug(slug, locale);
  return id ? guideById(id) : undefined;
}

export function guideSlug(guide: Guide, locale: Locale) {
  return guideSlugsFor(guide.id)?.[locale] ?? guide.id;
}

/** "3.900 lei" / "790 EUR", with "pe lună" / "a month" for monthly plans. */
export function guidePrice(planId: string, locale: Locale) {
  const plan = pricingPlans.find((item) => item.id === planId);
  const money = plan ? (locale === "ro" ? plan.ron : plan.eur) : undefined;
  if (!money || money.kind !== "from" || money.amount == null) {
    throw new Error(`Guide price "${planId}" has no starting amount in pricing.ts`);
  }
  const amount = formatAmount(money.amount, locale);
  const base = locale === "ro" ? `${amount} lei` : `${amount} EUR`;
  if (money.period !== "month") return base;
  return locale === "ro" ? `${base} pe lună` : `${base} a month`;
}

/** Replaces each `{price:<plan id>}` with the price from pricing.ts. */
export function fillPrices(text: string, locale: Locale) {
  return text.replace(/\{price:([a-z]+)\}/g, (_, id: string) => guidePrice(id, locale));
}

/** Minutes to read, at about 200 words a minute. */
export function readingMinutes(copy: GuideCopy) {
  const words = copy.blocks
    .flatMap((block) => {
      if (block.type === "table") return [...block.head, ...block.rows.flat()];
      if (block.type === "ul" || block.type === "ol") return block.items;
      return [block.text];
    })
    .map((text) => plainText(text).split(/\s+/).filter(Boolean).length)
    .reduce((sum, count) => sum + count, 0);
  return Math.max(1, Math.round(words / 200));
}
