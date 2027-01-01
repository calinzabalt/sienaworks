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
    updated: "2027-01-01",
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
            "**Șablon cumpărat, adaptat pentru tine.** Se face repede, așa că e de obicei varianta ieftină printre ofertele freelancerilor și ale agențiilor. Costul apare mai târziu: pagini mai grele, multe module de actualizat și un design pe care îl strici ușor când modifici ceva.",
            "**Site făcut special pentru firma ta.** Designul pornește de la afacerea ta, iar site-ul conține doar ce folosește. Costă mai mult la început decât un șablon cumpărat, dar rămâne rapid și ieftin de întreținut. Așa lucrăm noi.",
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
          text: "Un site cu puține module ține jos costul mentenanței: sunt mai puține actualizări care pot strica ceva. Ce se poate strica și cum eviți asta găsești în ghidul [de ce se strică un site WordPress după actualizări](/ro/ghiduri/site-wordpress-stricat-dupa-actualizare).",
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
            ["Site de prezentare", "de la {price:site}", "Până la 5 pagini, design făcut pentru firma ta, SEO tehnic de bază, formular, analitică și predare."],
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
            "Site-ul pornește de la un șablon cumpărat sau e făcut pentru firma mea?",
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
          text: "Ai deja un site și nu știi dacă merită refăcut sau doar reparat? Citește ghidul [redesign sau site nou](/ro/ghiduri/redesign-sau-site-nou) sau începe cu [verificarea gratuită a site-ului](route:healthCheck): primești un răspuns scris, în PDF, în 24–48 de ore lucrătoare. Pornești de la zero? Scrie-ne ce face afacerea ta și îți trimitem un prototip.",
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
            "**A bought template, adapted for you.** It is quick to build, so it is usually the cheaper option among freelancers and agencies. The cost shows up later: heavier pages, many plugins to update and a layout that is easy to break when you edit something.",
            "**A site made for your business.** The design starts from what you do and the site holds only what it uses. It costs more up front than a bought template, but it stays fast and cheap to look after. This is how we work.",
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
          text: "A site with few plugins keeps care costs down: there are fewer updates that can break something. What can break, and how to avoid it, is in our guide on [why a WordPress site breaks after updates](/guides/wordpress-site-broken-after-update).",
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
            ["Business website", "from {price:site}", "Up to 5 pages, a design made for your business, technical SEO basics, a form, analytics and handover."],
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
            "Does the site start from a bought template, or is it made for my business?",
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
          text: "Already have a site and not sure whether it needs a rebuild or just a fix? Read our guide on [website redesign or a new website](/guides/website-redesign-or-new-website), or start with the [free website health check](route:healthCheck): you get a written reply, as a PDF, within 24–48 working hours. Starting from scratch? Tell us what your business does and we'll send you a prototype.",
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
  {
    id: "redesign-or-new-site",
    published: "2026-12-21",
    updated: "2027-01-01",
    enquiry: "redesign",
    related: "redesign",
    ro: {
      title: "Redesign sau site nou? Cum alegi pentru firma ta",
      seoTitle: "Redesign sau site nou? Cum alegi pentru firma ta",
      seoDescription:
        "Când ajunge un redesign, când merită un site nou și când e destulă o reparație. Ce se întâmplă cu pozițiile din Google și cât costă fiecare.",
      lead:
        "Cum îți dai seama dacă site-ul actual merită refăcut, dacă e mai bine să pornești de la zero sau dacă îl poți doar repara, fără să pierzi clienții care te găsesc pe Google.",
      blocks: [
        {
          type: "p",
          text: "Când site-ul nu mai aduce cereri de ofertă, prima reacție e de obicei „hai să facem altul”. Uneori asta e soluția bună. Alteori arunci pagini care aduc vizite de ani de zile, adrese pe care Google le cunoaște și texte care încă vând. Și uneori problema e mai mică decât pare: un modul stricat sau un site lent, care se repară fără să schimbi nimic din design. Ghidul de mai jos te ajută să alegi între cele trei variante înainte să ceri oferte.",
        },
        { type: "h2", id: "raspunsul-scurt", text: "Răspunsul scurt" },
        {
          type: "ul",
          items: [
            "**Alegi un redesign** când afacerea e aceeași, site-ul are conținut și pagini care aduc vizite, dar arată vechi, se încarcă greu sau e greu de modificat.",
            "**Alegi un site nou** când afacerea s-a schimbat mult, când site-ul vechi nu are nimic de păstrat sau când nu ai încă un site.",
            "**Alegi o reparație** când site-ul îți place și doar ceva nu merge: o eroare, un formular care nu trimite, o pagină lentă.",
          ],
        },
        {
          type: "p",
          text: "Dacă nu ești sigur în ce categorie intri, nu e nevoie să ghicești. [Verificarea gratuită a site-ului](route:healthCheck) îți arată, în scris, cum stă site-ul la viteză, actualizări, securitate și disponibilitate. De acolo se vede mai ușor dacă ajunge o reparație.",
        },
        { type: "h2", id: "diferentele", text: "Ce înseamnă fiecare variantă" },
        {
          type: "p",
          text: "Cuvintele se folosesc diferit de la o firmă la alta, așa că merită să știi ce primești sub fiecare nume. La noi, diferența arată așa:",
        },
        {
          type: "table",
          head: ["Ce compari", "Redesign", "Site nou", "Reparație"],
          rows: [
            ["Punctul de pornire", "Site-ul actual, cu conținutul și adresele lui", "O pagină goală și ce ne spui despre afacere", "Site-ul actual, așa cum e"],
            ["Ce se schimbă", "Designul, codul și structura, unde e nevoie", "Totul", "Doar ce e stricat sau lent"],
            ["Ce păstrezi", "Textele, imaginile, articolele, adresele și pozițiile din Google", "Domeniul și ce texte vrei să refolosești", "Tot"],
            ["Preț de pornire", "de la {price:redesign}", "de la {price:site}", "de la {price:fix}"],
          ],
        },
        {
          type: "p",
          text: "Un redesign pornește de la un preț mai mare decât un site nou pentru că are mai multă muncă în spate: analizăm site-ul actual, mutăm conținutul, păstrăm adresele, pregătim redirecționările și măsurăm viteza înainte și după. Designul și paginile se fac de la zero în ambele cazuri.",
        },
        { type: "h2", id: "cand-ajunge-redesignul", text: "Semne că ai nevoie de un redesign" },
        {
          type: "ul",
          items: [
            "Site-ul primește vizite din Google, dar puțini vizitatori îți scriu sau te sună.",
            "Arată vechi pe telefon: text mic, butoane greu de apăsat, meniuri care nu se deschid bine.",
            "Se încarcă greu, iar cauza e felul în care a fost construit, nu un singur modul.",
            "Te temi să schimbi un text pentru că se strică așezarea paginii.",
            "Are zeci de module instalate, din care multe nu mai folosesc la nimic.",
            "Serviciile sunt aceleași, dar felul în care le prezinți nu mai seamănă cu firma de azi.",
          ],
        },
        {
          type: "p",
          text: "În toate aceste cazuri, conținutul și adresele au valoare. Un [redesign site WordPress](route:redesign) le păstrează și schimbă doar ce îi ține pe clienți departe.",
        },
        { type: "h2", id: "cand-merita-site-nou", text: "Semne că merită un site nou" },
        {
          type: "ul",
          items: [
            "Ai schimbat ce vinzi sau cui vinzi, iar paginile vechi descriu altă afacere.",
            "Site-ul nu primește aproape nicio vizită din Google, deci nu ai poziții de pierdut.",
            "Textele sunt puține, vechi sau copiate, și oricum le-ai rescrie pe toate.",
            "Nu mai ai acces la administrare sau nu știi cine a făcut site-ul și unde e găzduit.",
            "Ai o firmă nouă și nu ai încă un site.",
          ],
        },
        {
          type: "p",
          text: "Atunci e mai simplu și mai ieftin să pornești curat. [Creare site de prezentare](route:businessSite) înseamnă până la 5 pagini, design făcut pentru firma ta, SEO tehnic de bază, formular și analitică, de la {price:site}. Dacă domeniul vechi are vechime, îl poți păstra chiar și cu un site complet nou. Dacă vrei să vinzi online, ai nevoie de un [magazin online WooCommerce](route:store), care e alt tip de proiect.",
        },
        { type: "h2", id: "cand-e-destula-o-reparatie", text: "Când nu ai nevoie de niciuna" },
        {
          type: "p",
          text: "Nu orice problemă cere un site refăcut. Dacă designul îți place și clienții îl înțeleg, de multe ori e destul să repari ce nu merge:",
        },
        {
          type: "ul",
          items: [
            "O eroare după o actualizare, un ecran alb sau un formular care nu mai trimite mesaje: [reparații WordPress](route:fix), de la {price:fix}.",
            "Un site care arată bine, dar se încarcă greu pe telefon: [optimizare viteză WordPress](route:performance), de la {price:performance}.",
            "Actualizări care se adună și copii de siguranță pe care nu le face nimeni: un [plan de mentenanță WordPress](route:maintenance), de la {price:care}.",
          ],
        },
        {
          type: "p",
          text: "Dacă reparațiile revin lună de lună sau viteza nu crește oricât ai optimiza, e un semn că problema e în fundația site-ului și că un redesign iese mai ieftin pe termen lung.",
        },
        { type: "h2", id: "pozitiile-din-google", text: "Ce se întâmplă cu pozițiile din Google" },
        {
          type: "p",
          text: "Aici se pierd cei mai mulți clienți la un redesign făcut în grabă. Google ține minte adresele paginilor tale. Dacă ele dispar sau se schimbă fără redirecționare, cine caută serviciul tău ajunge pe o pagină de eroare, iar pozițiile scad. Un redesign bun face câteva lucruri ca să evite asta:",
        },
        {
          type: "ol",
          items: [
            "Face lista paginilor care aduc vizite, din Google Analytics și Search Console, dacă le ai.",
            "Păstrează adresele paginilor acolo unde se poate.",
            "Pune o redirecționare permanentă (301) de la fiecare adresă schimbată spre pagina nouă.",
            "Mută titlurile, descrierile, datele structurate și harta site-ului.",
            "Lucrează pe o copie, iar site-ul live rămâne neschimbat până aprobi noua versiune.",
            "Verifică Search Console în zilele de după lansare, ca erorile să fie prinse repede.",
          ],
        },
        {
          type: "p",
          text: "Toți acești pași sunt incluși în oferta noastră de redesign. Dacă primești o ofertă care nu pomenește redirecționările, întreabă înainte să semnezi.",
        },
        { type: "h2", id: "ce-pregatesti", text: "Ce să pregătești înainte să ceri oferte" },
        {
          type: "ul",
          items: [
            "Adresa site-ului și, dacă le ai, accesul de administrator, la găzduire și la domeniu.",
            "Accesul la Google Analytics și Search Console, ca să vedem ce pagini contează.",
            "Lista paginilor pe care clienții le folosesc cel mai des și a celor pe care nu le mai vrei.",
            "Ce nu îți place la site-ul actual, în cuvintele tale.",
            "Trei-patru site-uri care îți plac, chiar și din alt domeniu.",
            "Un buget orientativ și o dată până la care ai vrea site-ul gata.",
          ],
        },
        {
          type: "p",
          text: "Cu acestea, orice firmă îți poate spune mai precis dacă merită un redesign sau un site nou și cât costă. Pentru o imagine a prețurilor pe piață, citește și [cât costă un site de prezentare](/ro/ghiduri/cat-costa-un-site-de-prezentare).",
        },
        { type: "h2", id: "cum-lucram", text: "Cum decidem împreună la Sienaworks" },
        {
          type: "ol",
          items: [
            "Ne trimiți adresa site-ului. În 24–48 de ore lucrătoare primești verificarea gratuită, în PDF, cu ce ar trebui rezolvat întâi.",
            "Dacă alegi redesignul sau un site nou, în 1–2 zile lucrătoare primești prototipul noii prime pagini. Până aici nu plătești nimic.",
            "Dacă îți place direcția, confirmăm în scris ce intră și prețul, iar tu plătești un avans de 50%.",
            "Construim paginile pe o copie separată, cu conținutul și redirecționările pregătite.",
            "Verifici site-ul pe telefon și pe calculator și ceri corecturi.",
            "Plătești restul de 50%, trecem site-ul pe noua versiune și urmărim Search Console în zilele următoare.",
          ],
        },
        {
          type: "p",
          text: "Toate prețurile de pornire, pentru proiecte noi, reparații și mentenanță, sunt pe pagina de [prețuri pentru creare site și redesign](route:pricing).",
        },
        { type: "h2", id: "urmatorul-pas", text: "Următorul pas" },
        {
          type: "p",
          text: "Dacă ai deja un site, începe cu [verificarea gratuită](route:healthCheck): e cel mai rapid mod de a afla dacă îl repari, îl refaci sau o iei de la capăt. Dacă știi deja că vrei un site refăcut, scrie-ne și îți trimitem prototipul.",
        },
      ],
      cta: {
        title: "Vrei să vezi cum ar arăta site-ul tău refăcut?",
        text: "Trimite-ne adresa site-ului actual. Primești prototipul noii prime pagini în 1–2 zile lucrătoare, înainte de orice plată.",
        primary: "Discută un redesign",
        secondary: "Verificare gratuită",
      },
    },
    en: {
      title: "Website redesign or a new website? How to choose",
      seoTitle: "Website Redesign or New Website? How to Choose",
      seoDescription:
        "When a redesign is enough, when a new site is worth it and when a fix will do. What happens to your Google rankings, and what each one costs.",
      lead:
        "How to tell whether your current site is worth rebuilding, whether you should start from scratch or whether it just needs fixing, without losing the clients who find you on Google.",
      blocks: [
        {
          type: "p",
          text: "When a site stops bringing in enquiries, the first reaction is usually \"let's make a new one\". Sometimes that is the right call. Other times you throw away pages that have brought visits for years, addresses Google knows and text that still sells. And sometimes the problem is smaller than it looks: a broken plugin or a slow site that can be fixed without touching the design. This guide helps you choose between the three before you ask for quotes.",
        },
        { type: "h2", id: "short-answer", text: "The short answer" },
        {
          type: "ul",
          items: [
            "**Choose a redesign** when the business is the same and the site has content and pages that bring visits, but it looks dated, loads slowly or is hard to change.",
            "**Choose a new website** when the business has changed a lot, when the old site has nothing worth keeping or when you don't have a site yet.",
            "**Choose a fix** when you like the site and only something isn't working: an error, a form that doesn't send, a slow page.",
          ],
        },
        {
          type: "p",
          text: "If you're not sure which group you're in, you don't have to guess. The [free website health check](route:healthCheck) shows you, in writing, how the site does on speed, updates, security and availability. From there it is easier to see whether a fix is enough.",
        },
        { type: "h2", id: "the-differences", text: "What each option means" },
        {
          type: "p",
          text: "These words mean different things at different companies, so it's worth knowing what you get under each name. With us, the difference looks like this:",
        },
        {
          type: "table",
          head: ["Compared", "Redesign", "New website", "Fix"],
          rows: [
            ["Starting point", "The current site, with its content and addresses", "A blank page and what you tell us about the business", "The current site, as it is"],
            ["What changes", "The design, the code and the structure where needed", "Everything", "Only what is broken or slow"],
            ["What you keep", "Text, images, posts, addresses and Google rankings", "The domain and any text you want to reuse", "Everything"],
            ["Starting price", "from {price:redesign}", "from {price:site}", "from {price:fix}"],
          ],
        },
        {
          type: "p",
          text: "A redesign starts at a higher price than a new site because there is more work behind it: we review the current site, move the content across, keep the addresses, set up redirects and measure speed before and after. The design and the pages are made from scratch in both cases.",
        },
        { type: "h2", id: "when-a-redesign-is-enough", text: "Signs you need a redesign" },
        {
          type: "ul",
          items: [
            "The site gets visits from Google, but few visitors write or call.",
            "It looks dated on a phone: small text, buttons that are hard to tap, menus that don't open properly.",
            "It loads slowly, and the cause is the way it was built, not one plugin.",
            "You're afraid to change a sentence because the page layout breaks.",
            "It has dozens of plugins installed, many of which no longer do anything.",
            "The services are the same, but the way you present them no longer looks like the company you are today.",
          ],
        },
        {
          type: "p",
          text: "In all of these cases the content and the addresses are worth something. A [WordPress website redesign](route:redesign) keeps them and changes only what keeps clients away.",
        },
        { type: "h2", id: "when-a-new-site-is-worth-it", text: "Signs a new website is worth it" },
        {
          type: "ul",
          items: [
            "You've changed what you sell or who you sell to, and the old pages describe a different business.",
            "The site gets almost no visits from Google, so there are no rankings to lose.",
            "The text is thin, old or copied, and you would rewrite all of it anyway.",
            "You no longer have admin access, or you don't know who built the site and where it is hosted.",
            "You have a new company and no site yet.",
          ],
        },
        {
          type: "p",
          text: "Then it is simpler and cheaper to start clean. Our [business website](route:businessSite) offer is up to 5 pages, a design made for your business, technical SEO basics, a form and analytics, from {price:site}. If the old domain has some age, you can keep it even with a completely new site. If you want to sell online, you need a [WooCommerce store](route:store), which is a different kind of project.",
        },
        { type: "h2", id: "when-a-fix-will-do", text: "When you need neither" },
        {
          type: "p",
          text: "Not every problem calls for a rebuilt site. If you like the design and clients understand it, fixing what doesn't work is often enough:",
        },
        {
          type: "ul",
          items: [
            "An error after an update, a white screen or a form that has stopped sending: [WordPress fixes](route:fix), from {price:fix}.",
            "A site that looks good but loads slowly on a phone: [WordPress speed optimisation](route:performance), from {price:performance}.",
            "Updates piling up and backups nobody makes: a [WordPress care plan](route:maintenance), from {price:care}.",
          ],
        },
        {
          type: "p",
          text: "If the fixes come back month after month, or the speed won't improve however much you optimise, the problem is in the site's foundations, and a redesign will cost less in the long run.",
        },
        { type: "h2", id: "google-rankings", text: "What happens to your Google rankings" },
        {
          type: "p",
          text: "This is where a rushed redesign loses the most clients. Google remembers your page addresses. If they disappear or change without a redirect, people searching for your service land on an error page, and rankings drop. A good redesign does a few things to avoid that:",
        },
        {
          type: "ol",
          items: [
            "It lists the pages that bring visits, from Google Analytics and Search Console if you have them.",
            "It keeps page addresses wherever possible.",
            "It adds a permanent (301) redirect from every changed address to the new page.",
            "It carries over titles, descriptions, structured data and the sitemap.",
            "It works on a copy, and the live site stays unchanged until you approve the new version.",
            "It checks Search Console in the days after launch, so errors are caught quickly.",
          ],
        },
        {
          type: "p",
          text: "All of these steps are part of our redesign offer. If a quote doesn't mention redirects, ask before you sign.",
        },
        { type: "h2", id: "what-to-prepare", text: "What to prepare before asking for quotes" },
        {
          type: "ul",
          items: [
            "The site's address and, if you have them, the admin, hosting and domain logins.",
            "Access to Google Analytics and Search Console, so we can see which pages matter.",
            "A list of the pages clients use most, and of the ones you no longer want.",
            "What you don't like about the current site, in your own words.",
            "Three or four sites you like, even from another industry.",
            "A rough budget and the date you'd like the site ready by.",
          ],
        },
        {
          type: "p",
          text: "With these, any company can tell you more precisely whether you need a redesign or a new site, and what it costs. For a picture of prices, read [how much a business website costs](/guides/business-website-cost) as well.",
        },
        { type: "h2", id: "how-we-work", text: "How we decide together at Sienaworks" },
        {
          type: "ol",
          items: [
            "You send us the site's address. Within 24–48 working hours you get the free health check, as a PDF, with what should be dealt with first.",
            "If you choose a redesign or a new site, you get a prototype of the new home page within 1–2 working days. You pay nothing up to here.",
            "If you like the direction, we confirm the scope and price in writing and you pay a 50% deposit.",
            "We build the pages on a separate copy, with the content and redirects in place.",
            "You review the site on a phone and a computer and ask for corrections.",
            "You pay the other 50%, we switch the site over and keep an eye on Search Console in the days after.",
          ],
        },
        {
          type: "p",
          text: "All starting prices, for new projects, fixes and care, are on the [website and redesign pricing page](route:pricing).",
        },
        { type: "h2", id: "next-step", text: "Next step" },
        {
          type: "p",
          text: "If you already have a site, start with the [free health check](route:healthCheck): it is the quickest way to find out whether to fix it, rebuild it or start again. If you already know you want it rebuilt, write to us and we'll send you a prototype.",
        },
      ],
      cta: {
        title: "Want to see your site rebuilt?",
        text: "Send us the address of your current site. You get a prototype of the new home page within 1–2 working days, before any payment.",
        primary: "Discuss a redesign",
        secondary: "Free health check",
      },
    },
  },
  {
    id: "wordpress-breaks-after-updates",
    published: "2027-01-01",
    updated: "2027-01-01",
    enquiry: "fix",
    related: "maintenance",
    ro: {
      title: "De ce se strică un site WordPress după actualizări și cum eviți asta",
      seoTitle: "Site WordPress stricat după actualizare: ce faci",
      seoDescription:
        "De ce se strică un site WordPress după o actualizare, ce faci dacă s-a întâmplat deja și cum actualizezi fără surprize. Pași simpli, fără termeni tehnici.",
      lead:
        "Ai apăsat „Actualizează” și site-ul arată altfel, dă o eroare sau nu mai trimite mesaje. Iată de ce se întâmplă, ce faci acum și cum eviți să se repete.",
      blocks: [
        {
          type: "p",
          text: "Un site WordPress e făcut din mai multe bucăți: WordPress, o temă (aspectul site-ului) și module (formularul, magazinul, galeria). Fiecare e făcută de altcineva și se actualizează separat. De cele mai multe ori totul merge bine. Când o bucată nu se mai potrivește cu celelalte, se strică o pagină, un formular sau tot site-ul.",
        },
        { type: "h2", id: "raspunsul-scurt", text: "Răspunsul scurt" },
        {
          type: "ul",
          items: [
            "**De ce se strică:** două bucăți ale site-ului nu se mai potrivesc după ce una s-a schimbat.",
            "**Ce faci acum:** nu mai actualiza nimic, notează ce vezi pe ecran și caută ultima copie de siguranță.",
            "**Cum eviți:** faci o copie înainte, actualizezi pe rând și verifici paginile importante după fiecare pas.",
            "**Ce nu ajută:** să nu mai actualizezi deloc. Versiunile vechi sunt mai ușor de spart.",
          ],
        },
        { type: "h2", id: "de-ce-se-strica", text: "De ce se strică" },
        {
          type: "ul",
          items: [
            "**Două module nu se mai înțeleg.** Unul s-a schimbat, celălalt a rămas pe versiunea veche.",
            "**Un modul nu mai e îngrijit de autorul lui.** Merge o vreme, apoi o versiune nouă de WordPress îl lasă în urmă.",
            "**Cineva a modificat direct tema.** Actualizarea pune fișierele noi peste cele vechi, iar modificarea dispare.",
            "**Serverul folosește o versiune veche de PHP**, limbajul în care e scris WordPress. WordPress [recomandă acum PHP 8.3 sau mai nou](https://wordpress.org/about/requirements/).",
            "**Actualizarea s-a oprit la jumătate**, de exemplu pentru că s-a închis pagina sau serverul a răspuns prea greu.",
          ],
        },
        { type: "h2", id: "ce-vezi", text: "Ce vezi pe ecran și ce înseamnă" },
        {
          type: "table",
          head: ["Ce vezi", "Ce înseamnă de obicei și ce faci întâi"],
          rows: [
            ["Un mesaj despre o eroare critică", "Un modul sau tema nu mai pornește. Caută în e-mailul de administrator un mesaj de la WordPress."],
            ["Un mesaj de mentenanță care nu mai dispare", "Actualizarea a rămas neterminată. Așteaptă câteva minute, apoi cere ajutor."],
            ["Pagina e albă", "E o eroare care nu se afișează. Notează ultima actualizare făcută."],
            ["Textele și pozele sunt amestecate", "Aspectul nu se mai încarcă bine. Deschide site-ul într-o fereastră privată și compară."],
            ["Formularul spune „trimis”, dar nu primești nimic", "Mesajele nu mai pleacă de pe site. Trimite unul de test și verifică și în spam."],
            ["Comanda nu se finalizează", "Plata sau livrarea nu mai comunică cu magazinul. Fă o comandă de test, ca un client."],
          ],
        },
        {
          type: "p",
          text: "Primele două mesaje sunt descrise și în [lista oficială de erori WordPress](https://developer.wordpress.org/advanced-administration/wordpress/common-errors/). La o eroare critică, WordPress [trimite un e-mail administratorului](https://make.wordpress.org/core/2019/04/16/fatal-error-recovery-mode-in-5-2/), cu un link special prin care poți intra în panou și poți opri modulul cu probleme.",
        },
        { type: "h2", id: "ce-faci-acum", text: "Ce faci dacă s-a stricat deja" },
        {
          type: "ol",
          items: [
            "**Oprește-te din actualizat.** Încă o actualizare poate ascunde cauza.",
            "**Notează ce ai schimbat ultima dată** și la ce oră. De obicei, acolo e problema.",
            "**Fă o poză la ecran** cu mesajul, exact cum apare.",
            "**Dezactivează ultimul modul actualizat**, dacă poți intra în panou. Dacă site-ul revine, ai găsit cauza.",
            "**Caută ultima copie de siguranță.** Multe firme de găzduire păstrează copii; întreabă din ce zi sunt.",
            "**Ai grijă la magazine.** O copie de ieri nu conține comenzile de azi, așa că salvează-le înainte să o pui la loc.",
          ],
        },
        {
          type: "p",
          text: "Nu șterge modulul doar ca să vezi ce se întâmplă: la unele, ștergerea elimină și datele lor. Dezactivarea ajunge pentru test. Dacă nu ai acces sau nu ești sigur, [o reparație WordPress](route:fix) pornește de la {price:fix} și confirmăm lucrarea cu tine înainte să schimbăm ceva.",
        },
        { type: "h2", id: "cum-actualizezi", text: "Cum actualizezi fără surprize" },
        {
          type: "ol",
          items: [
            "**Fă o copie de siguranță înainte**, cu tot cu baza de date. E și [recomandarea oficială WordPress](https://developer.wordpress.org/advanced-administration/security/backup/).",
            "**Încearcă întâi pe o copie a site-ului**, dacă ai magazin sau multe cereri. Unele firme de găzduire o pot face din panou.",
            "**Actualizează pe rând**, nu toate deodată. Dacă se strică ceva, știi de la ce.",
            "**Verifică după fiecare pas:** prima pagină, formularul de contact și, la magazin, o comandă de test.",
            "**Alege un moment liniștit**, nu vineri seara și nu în ziua unei campanii.",
            "**Șterge modulele pe care nu le folosești.** Mai puține module înseamnă mai puține lucruri care se pot strica.",
          ],
        },
        {
          type: "p",
          text: "WordPress poate face o parte din actualizări și singur. Înainte să pornești opțiunea pentru module și teme, [ai nevoie de copii de siguranță regulate](https://wordpress.org/documentation/article/plugins-themes-auto-updates/), ca să te poți întoarce dacă ceva nu merge.",
        },
        { type: "h2", id: "de-ce-sa-actualizezi", text: "De ce nu e o soluție să nu mai actualizezi" },
        {
          type: "p",
          text: "Actualizările aduc și reparații de securitate. Când o problemă e reparată, ea devine publică, iar site-urile rămase pe versiunea veche sunt mai expuse. De aceea [ghidul oficial de securitate](https://developer.wordpress.org/advanced-administration/security/hardening/) îți cere să ții la zi WordPress și modulele și să ștergi ce nu folosești.",
        },
        {
          type: "p",
          text: "Cu cât aștepți mai mult, cu atât se schimbă mai multe lucruri deodată și e mai greu de găsit cauza. Câteva actualizări pe lună sunt mai ușor de verificat decât cele strânse într-un an.",
        },
        { type: "h2", id: "cand-merita-refacut", text: "Când se strică mereu" },
        {
          type: "p",
          text: "Dacă site-ul se strică la aproape fiecare actualizare, problema e felul în care a fost construit: prea multe module, unele abandonate, sau o temă care nu mai primește versiuni noi. O reparație îl pornește din nou, dar nu schimbă cauza.",
        },
        {
          type: "p",
          text: "Atunci compară costul reparațiilor cu cel al unui [redesign](route:redesign), de la {price:redesign}. Ghidul [redesign sau site nou](/ro/ghiduri/redesign-sau-site-nou) te ajută să alegi, inclusiv varianta în care doar repari.",
        },
        { type: "h2", id: "cine-se-ocupa", text: "Cine se ocupă de actualizări" },
        {
          type: "ul",
          items: [
            "**Tu**, dacă ai timp în fiecare lună, o copie de siguranță care chiar merge și răbdare să verifici.",
            "**Cineva plătit lunar**, dacă site-ul îți aduce clienți și nu vrei să afli de la ei că s-a stricat.",
          ],
        },
        {
          type: "p",
          text: "La noi, [mentenanța WordPress](route:maintenance) pornește de la {price:care}, cu actualizări, copii de siguranță și monitorizare. Oricui ai da site-ul în grijă, întreabă trei lucruri: unde se păstrează copiile, ce se verifică după o actualizare și cine repară dacă se strică ceva.",
        },
        { type: "h2", id: "urmatorul-pas", text: "Următorul pas" },
        {
          type: "p",
          text: "Site-ul merge, dar nu știi cât de la zi e? [Verificarea gratuită](route:healthCheck) îți spune în scris cum stă la viteză, actualizări și securitate, în 24–48 de ore lucrătoare. S-a stricat deja? Scrie-ne ce vezi pe ecran și când a început.",
        },
      ],
      cta: {
        title: "S-a stricat site-ul după o actualizare?",
        text: "Spune-ne ce vezi pe ecran și când a început. Îți răspundem în scris, în 24–48 de ore lucrătoare.",
        primary: "Spune-ne ce s-a stricat",
        secondary: "Verificare gratuită",
      },
    },
    en: {
      title: "Why a WordPress site breaks after updates, and how to avoid it",
      seoTitle: "WordPress Site Broken After an Update: What to Do",
      seoDescription:
        "Why a WordPress site breaks after an update, what to do if it has already happened and how to update without surprises. Simple steps, no jargon.",
      lead:
        "You clicked \"Update\" and now the site looks different, shows an error or no longer sends messages. Here is why it happens, what to do now and how to stop it happening again.",
      blocks: [
        {
          type: "p",
          text: "A WordPress site is made of several pieces: WordPress, a theme (how the site looks) and plugins (the form, the shop, the gallery). Each is made by someone else and updates separately. Most of the time it all goes well. When one piece no longer fits the others, a page, a form or the whole site breaks.",
        },
        { type: "h2", id: "short-answer", text: "The short answer" },
        {
          type: "ul",
          items: [
            "**Why it breaks:** two pieces of the site stop fitting together after one of them changes.",
            "**What to do now:** stop updating, write down what you see on the screen and find the latest backup.",
            "**How to avoid it:** make a backup first, update one thing at a time and check the important pages after each step.",
            "**What doesn't help:** never updating at all. Old versions are easier to hack.",
          ],
        },
        { type: "h2", id: "why-it-breaks", text: "Why it breaks" },
        {
          type: "ul",
          items: [
            "**Two plugins no longer get along.** One has changed, the other is still on its old version.",
            "**A plugin is no longer looked after by its author.** It works for a while, then a new WordPress version leaves it behind.",
            "**Someone edited the theme directly.** The update puts new files over the old ones, and the change disappears.",
            "**The server runs an old version of PHP**, the language WordPress is written in. WordPress [now recommends PHP 8.3 or newer](https://wordpress.org/about/requirements/).",
            "**The update stopped halfway**, for example because the page was closed or the server was too slow to respond.",
          ],
        },
        { type: "h2", id: "what-you-see", text: "What you see and what it means" },
        {
          type: "table",
          head: ["What you see", "What it usually means and what to do first"],
          rows: [
            ["A message about a critical error", "A plugin or the theme no longer starts. Look for a WordPress message in the admin email inbox."],
            ["\"Briefly unavailable\" that doesn't go away", "The update didn't finish. Wait a few minutes, then ask for help."],
            ["A blank page", "There is an error that isn't shown. Write down the last update you made."],
            ["Text and photos are jumbled", "The design isn't loading properly. Open the site in a private window and compare."],
            ["The form says \"sent\", but nothing arrives", "The site no longer sends email. Send a test message and check spam too."],
            ["Orders can't be completed", "Payment or shipping no longer talks to the shop. Place a test order, as a customer would."],
          ],
        },
        {
          type: "p",
          text: "The first two messages are also explained in the [official list of WordPress errors](https://developer.wordpress.org/advanced-administration/wordpress/common-errors/). After a critical error, WordPress [emails the administrator](https://make.wordpress.org/core/2019/04/16/fatal-error-recovery-mode-in-5-2/) a special link that lets you into the admin panel to switch off the plugin causing it.",
        },
        { type: "h2", id: "what-to-do-now", text: "What to do if it has already broken" },
        {
          type: "ol",
          items: [
            "**Stop updating.** One more update can hide the cause.",
            "**Write down what you changed last** and at what time. That is usually where the problem is.",
            "**Take a screenshot** of the message, exactly as it appears.",
            "**Deactivate the plugin you updated last**, if you can get into the admin panel. If the site comes back, you've found the cause.",
            "**Find the latest backup.** Many hosting companies keep copies; ask which day they are from.",
            "**Be careful with shops.** Yesterday's copy doesn't have today's orders, so save them before you restore it.",
          ],
        },
        {
          type: "p",
          text: "Don't delete the plugin just to see what happens: with some, deleting also removes their data. Deactivating is enough for a test. If you have no access or aren't sure, [a WordPress fix](route:fix) starts at {price:fix}, and we confirm the work with you before we change anything.",
        },
        { type: "h2", id: "how-to-update", text: "How to update without surprises" },
        {
          type: "ol",
          items: [
            "**Make a backup first**, including the database. It is also [what WordPress itself recommends](https://developer.wordpress.org/advanced-administration/security/backup/).",
            "**Try it on a copy of the site first** if you have a shop or get many enquiries. Some hosting companies can make one from their panel.",
            "**Update one thing at a time**, not everything at once. If something breaks, you know what did it.",
            "**Check after each step:** the home page, the contact form and, for a shop, a test order.",
            "**Pick a quiet moment**, not Friday evening and not the day of a campaign.",
            "**Delete plugins you don't use.** Fewer plugins means fewer things that can break.",
          ],
        },
        {
          type: "p",
          text: "WordPress can also do some of the updates by itself. Before you switch that on for plugins and themes, [you need regular backups](https://wordpress.org/documentation/article/plugins-themes-auto-updates/), so you can go back if something goes wrong.",
        },
        { type: "h2", id: "why-update", text: "Why not updating isn't the answer" },
        {
          type: "p",
          text: "Updates also bring security fixes. Once a problem is fixed it becomes public, and sites still on the old version are more exposed. That is why the [official security guide](https://developer.wordpress.org/advanced-administration/security/hardening/) tells you to keep WordPress and its plugins up to date and delete what you don't use.",
        },
        {
          type: "p",
          text: "The longer you wait, the more things change at once and the harder it is to find the cause. A few updates a month are easier to check than a year's worth together.",
        },
        { type: "h2", id: "when-to-rebuild", text: "When it keeps breaking" },
        {
          type: "p",
          text: "If the site breaks at almost every update, the problem is the way it was built: too many plugins, some of them abandoned, or a theme that no longer gets new versions. A repair gets it going again, but doesn't change the cause.",
        },
        {
          type: "p",
          text: "At that point, compare the cost of repairs with a [redesign](route:redesign), from {price:redesign}. Our guide on [a website redesign or a new website](/guides/website-redesign-or-new-website) helps you choose, including the option of just fixing it.",
        },
        { type: "h2", id: "who-does-it", text: "Who looks after the updates" },
        {
          type: "ul",
          items: [
            "**You**, if you have time every month, a backup that really works and the patience to check.",
            "**Someone you pay monthly**, if the site brings you clients and you don't want to hear from them that it broke.",
          ],
        },
        {
          type: "p",
          text: "With us, [WordPress care](route:maintenance) starts at {price:care}, with updates, backups and monitoring. Whoever you choose, ask three things: where the backups are kept, what gets checked after an update, and who fixes it if something breaks.",
        },
        { type: "h2", id: "next-step", text: "Next step" },
        {
          type: "p",
          text: "The site works, but you don't know how up to date it is? The [free website health check](route:healthCheck) tells you in writing how it does on speed, updates and security, within 24–48 working hours. Already broken? Tell us what you see on the screen and when it started.",
        },
      ],
      cta: {
        title: "Did an update break your website?",
        text: "Tell us what you see on the screen and when it started. We reply in writing within 24–48 working hours.",
        primary: "Tell us what broke",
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
