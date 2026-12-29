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
    updated: "2026-12-29",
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
          text: "Un site scris în cod, cu puține module, ține jos costul mentenanței: sunt mai puține actualizări care pot strica ceva și mai puțin cod străin de urmărit. Diferențele, cu bune și rele, sunt în ghidul [WordPress fără page builder](/ro/ghiduri/wordpress-fara-page-builder).",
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
          text: "A site written in code, with few plugins, keeps care costs down: there are fewer updates that can break something and less third-party code to keep an eye on. The trade-offs are in our guide to [WordPress without a page builder](/guides/wordpress-without-page-builder).",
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
    updated: "2026-12-21",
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
          text: "Un redesign pornește de la un preț mai mare decât un site nou pentru că are mai multă muncă în spate: analizăm site-ul actual, mutăm conținutul, păstrăm adresele, pregătim redirecționările și măsurăm viteza înainte și după. Designul și codul se fac de la zero în ambele cazuri, cu o temă proprie, fără page builder.",
        },
        { type: "h2", id: "cand-ajunge-redesignul", text: "Semne că ai nevoie de un redesign" },
        {
          type: "ul",
          items: [
            "Site-ul primește vizite din Google, dar puțini vizitatori îți scriu sau te sună.",
            "Arată vechi pe telefon: text mic, butoane greu de apăsat, meniuri care nu se deschid bine.",
            "Se încarcă greu, iar cauza e tema sau page builderul, nu un singur modul.",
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
          text: "Atunci e mai simplu și mai ieftin să pornești curat. [Creare site de prezentare](route:businessSite) înseamnă până la 5 pagini, temă scrisă în cod, SEO tehnic de bază, formular și analitică, de la {price:site}. Dacă domeniul vechi are vechime, îl poți păstra chiar și cu un site complet nou. Dacă vrei să vinzi online, ai nevoie de un [magazin online WooCommerce](route:store), care e alt tip de proiect.",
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
          text: "A redesign starts at a higher price than a new site because there is more work behind it: we review the current site, move the content across, keep the addresses, set up redirects and measure speed before and after. The design and the code are made from scratch in both cases, as a custom theme with no page builder.",
        },
        { type: "h2", id: "when-a-redesign-is-enough", text: "Signs you need a redesign" },
        {
          type: "ul",
          items: [
            "The site gets visits from Google, but few visitors write or call.",
            "It looks dated on a phone: small text, buttons that are hard to tap, menus that don't open properly.",
            "It loads slowly, and the cause is the theme or the page builder, not one plugin.",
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
          text: "Then it is simpler and cheaper to start clean. Our [business website](route:businessSite) offer is up to 5 pages, a theme written in code, technical SEO basics, a form and analytics, from {price:site}. If the old domain has some age, you can keep it even with a completely new site. If you want to sell online, you need a [WooCommerce store](route:store), which is a different kind of project.",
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
    id: "wordpress-without-page-builder",
    published: "2026-12-29",
    updated: "2026-12-29",
    enquiry: "site",
    related: "businessSite",
    ro: {
      title: "WordPress fără page builder: ce câștigi și ce pierzi",
      seoTitle: "WordPress fără page builder: ce câștigi, ce pierzi",
      seoDescription:
        "Ce se schimbă la viteză, actualizări, costuri și editare când site-ul WordPress e scris în cod, fără Elementor. Și când un page builder e destul.",
      lead:
        "Ce se schimbă la viteză, actualizări, costuri și editare când site-ul e scris în cod, când un page builder e o alegere bună și cum verifici pe ce e făcut site-ul tău.",
      blocks: [
        {
          type: "p",
          text: "Dacă ai cerut oferte pentru un site WordPress, probabil ai auzit și „îl facem în Elementor”, și „îl scriem în cod”. Pentru vizitator, cele două pot arăta la fel în ziua lansării. Diferența se vede mai târziu: la viteza pe telefon, la actualizări, la prima modificare făcută de tine și la costurile de peste un an. Noi construim fără page builder, deci avem o preferință. De aceea găsești mai jos și ce pierzi, și situațiile în care un page builder e alegerea mai bună.",
        },
        { type: "h2", id: "raspunsul-scurt", text: "Răspunsul scurt" },
        {
          type: "ul",
          items: [
            "**Câștigi** pagini mai ușoare, mai puține module de actualizat, un design care nu se strică atunci când schimbi un text și niciun abonament pentru builder.",
            "**Pierzi** libertatea de a muta singur orice element din pagină. Pentru o secțiune cu o așezare nouă ai nevoie de un programator.",
            "**Merită** dacă site-ul îți aduce clienți și modifici mai ales texte, imagini și articole. **Nu merită** dacă vrei să construiești singur pagini noi în fiecare săptămână.",
          ],
        },
        { type: "h2", id: "ce-este-un-page-builder", text: "Ce este un page builder" },
        {
          type: "p",
          text: "Un page builder este un modul WordPress cu care așezi pagina vizual: tragi coloane, butoane și imagini cu mouse-ul, fără să scrii cod. Elementor, Divi și WPBakery sunt exemple cunoscute. Modulul ține minte așezarea și o transformă în pagină de fiecare dată când o cere cineva.",
        },
        {
          type: "p",
          text: "La un site fără page builder, așezarea este scrisă direct în tema site-ului. Tu lucrezi în editorul obișnuit WordPress, cel care vine cu platforma, și schimbi conținutul: texte, imagini, articole. Site-ul rămâne WordPress în ambele cazuri, cu același panou de administrare.",
        },
        { type: "h2", id: "comparatie", text: "Cod sau page builder, pe scurt" },
        {
          type: "table",
          head: ["Ce compari", "Temă scrisă în cod", "Page builder"],
          rows: [
            ["Viteză", "Pagina încarcă doar ce folosește", "Pagina încarcă și codul builderului și al extensiilor lui"],
            ["Actualizări", "WordPress și câteva module", "În plus, builderul, versiunea lui Pro și extensiile"],
            ["Editare", "Schimbi texte și imagini, așezarea e protejată", "Schimbi orice, inclusiv ce nu voiai"],
            ["Pagini cu așezare nouă", "Le face un programator", "Le poți face singur"],
            ["Costul la început", "Mai mare decât o temă cumpărată", "De obicei mai mic"],
            ["Costul în timp", "Fără licență de builder", "De obicei licență anuală pentru Pro și extensii"],
          ],
        },
        { type: "h2", id: "viteza", text: "Viteza: de unde vine diferența" },
        {
          type: "p",
          text: "Un page builder trebuie să fie pregătit pentru orice pagină posibilă, așa că vine cu cod pentru multe elemente. O temă scrisă pentru site-ul tău conține doar elementele lui. Mai puțin cod înseamnă mai puțin de descărcat și de prelucrat, iar asta se simte mai ales pe telefon.",
        },
        {
          type: "p",
          text: "Builderele au progresat aici. Elementor, de exemplu, are o funcție care [încarcă doar funcțiile de care are nevoie pagina](https://elementor.com/help/optimized-assets-loading). Un site făcut cu grijă în Elementor poate fi mai rapid decât unul scris prost în cod. Doar că rezultatul bun cere reglaje și disciplină, iar fiecare extensie adăugată trage înapoi.",
        },
        {
          type: "p",
          text: "Nu te lua după promisiuni, nici după ale noastre. Google publică [pragurile pentru o experiență bună](https://web.dev/articles/vitals), iar orice site poate fi măsurat gratuit în PageSpeed Insights:",
        },
        {
          type: "ul",
          items: [
            "**LCP** (când apare elementul principal din pagină): cel mult 2,5 secunde.",
            "**INP** (cât de repede răspunde pagina la o atingere): cel mult 200 de milisecunde.",
            "**CLS** (cât „sare” pagina în timp ce se încarcă): cel mult 0,1.",
          ],
        },
        {
          type: "p",
          text: "Dacă ai deja un site care nu ajunge la aceste valori, nu înseamnă automat că trebuie refăcut. Uneori cauza sunt imaginile sau găzduirea, iar o [optimizare de viteză WordPress](route:performance), de la {price:performance}, e destul.",
        },
        { type: "h2", id: "actualizari", text: "Actualizări și securitate" },
        {
          type: "p",
          text: "Fiecare modul instalat e cod scris de altcineva, pe care trebuie să-l ții la zi. Ghidul oficial WordPress recomandă [să actualizezi mereu modulele și să le ștergi pe cele nefolosite](https://developer.wordpress.org/advanced-administration/security/hardening/). Cu un page builder, lista crește: builderul, versiunea Pro și, de multe ori, extensii pentru formulare, galerii sau meniuri.",
        },
        {
          type: "p",
          text: "Problema nu e numărul în sine, ci legătura dintre ele. Dacă unul se actualizează și celălalt nu, o pagină se poate strica. O temă în cod nu te scapă de actualizări, pentru că WordPress și modulele rămase le cer în continuare. Lista e însă mai scurtă, iar un [plan de mentenanță WordPress](route:maintenance) are mai puține lucruri de verificat după fiecare actualizare.",
        },
        { type: "h2", id: "editare", text: "Cum modifici site-ul fără page builder" },
        {
          type: "p",
          text: "Întrebarea firească e dacă mai poți schimba ceva singur. Da. La un site făcut de noi, împărțirea arată așa:",
        },
        {
          type: "ul",
          items: [
            "**Faci singur:** schimbi texte și imagini și publici articole noi, din editorul obișnuit WordPress.",
            "**Rămâne protejat:** structura paginilor. Când schimbi un titlu, nu se mută coloana de lângă el.",
            "**Ne ceri nouă sau altui programator:** o secțiune cu o așezare nouă, un tip nou de pagină, o funcție în plus.",
          ],
        },
        {
          type: "p",
          text: "Aici e și dezavantajul real. Dacă ai un om de marketing care face pagini de campanie de la zero, din mers, va simți lipsa builderului. Dacă actualizezi site-ul de câteva ori pe lună, probabil nu.",
        },
        { type: "h2", id: "costuri", text: "Costurile, la început și peste un an" },
        {
          type: "p",
          text: "Un site pe o temă cumpărată, asamblat într-un page builder, se face mai repede și costă de obicei mai puțin la început. O temă scrisă în cod cere mai multă muncă. La noi, [un site de prezentare WordPress scris în cod](route:businessSite) pornește de la **{price:site}**, pentru până la 5 pagini.",
        },
        {
          type: "p",
          text: "După lansare, versiunile Pro ale builderelor se plătesc de regulă anual. Merită să știi ce se întâmplă dacă nu mai plătești. La Elementor Pro, [documentația oficială](https://elementor.com/help/what-happens-to-my-site-if-i-cancel-elementor-pro/) spune că nu mai poți actualiza versiunea Pro și că accesul la funcțiile ei poate fi limitat, iar partea gratuită merge mai departe. Tot acolo scrie că pot apărea probleme de compatibilitate dacă actualizezi doar versiunea gratuită.",
        },
        {
          type: "p",
          text: "Nu e un motiv să fugi de Elementor. E un cost de trecut în calcul de la început, lângă domeniu și găzduire. Pentru restul cheltuielilor, vezi ghidul [cât costă un site de prezentare](/ro/ghiduri/cat-costa-un-site-de-prezentare).",
        },
        { type: "h2", id: "cand-e-bun-un-page-builder", text: "Când un page builder e alegerea bună" },
        {
          type: "ul",
          items: [
            "Faci site-ul singur și nu vrei să înveți cod.",
            "Testezi o idee și nu știi dacă site-ul va mai exista peste șase luni.",
            "Ai în echipă pe cineva care construiește des pagini noi și știe să folosească builderul.",
            "Ai deja un site în Elementor care se încarcă bine, e la zi și aduce clienți. Nu-l reface doar pentru că e în Elementor.",
          ],
        },
        {
          type: "p",
          text: "Dacă vrei să continui să editezi cu un page builder, nu suntem firma potrivită pentru acel proiect și ți-o spunem de la început.",
        },
        { type: "h2", id: "cum-verifici", text: "Cum verifici pe ce e făcut site-ul tău" },
        {
          type: "ol",
          items: [
            "Intră în panoul WordPress, la Module. Caută Elementor, Divi, WPBakery sau alt nume cu „builder”. Atenție: unele, precum Divi, pot fi instalate ca temă, deci uită-te și la Aspect → Teme.",
            "Deschide o pagină pentru editare. Un buton de tipul „Editează cu Elementor” spune tot.",
            "Nu ai acces la panou? Deschide site-ul pe calculator, apasă Ctrl+U și caută cuvântul „elementor” în codul paginii.",
            "Rulează prima pagină în PageSpeed Insights și uită-te la rezultatul pentru mobil, nu doar la cel pentru desktop.",
          ],
        },
        { type: "h2", id: "trecerea-la-cod", text: "Cum treci de la Elementor la cod" },
        {
          type: "p",
          text: "Textele și imaginile se pot muta. Așezarea făcută în builder nu se convertește curat, așa că paginile se refac în tema nouă. Practic, e un [redesign de site WordPress](route:redesign), de la {price:redesign}: lucrăm pe o copie, păstrăm adresele unde se poate și punem redirecționări unde se schimbă, ca să nu pierzi pozițiile din Google.",
        },
        {
          type: "p",
          text: "Nu ești sigur că merită? Ghidul [redesign sau site nou](/ro/ghiduri/redesign-sau-site-nou) te ajută să alegi, inclusiv varianta în care doar repari ce nu merge.",
        },
        { type: "h2", id: "ce-intrebi", text: "Ce să întrebi înainte să semnezi" },
        {
          type: "ul",
          items: [
            "Folosiți un page builder? Care, și de ce ar fi potrivit pentru site-ul meu?",
            "Ce licențe se plătesc anual și pe numele cui sunt?",
            "Câte module va avea site-ul la lansare și la ce folosește fiecare?",
            "Ce pot modifica singur și pentru ce va trebui să vă chem?",
            "Ce scor PageSpeed pe mobil va avea site-ul și mi-l arătați la lansare?",
            "Poate prelua alt programator site-ul, dacă nu mai lucrăm împreună?",
          ],
        },
        {
          type: "p",
          text: "Ultima întrebare contează mai ales la site-urile în cod. O temă proprie trebuie scrisă curat, după regulile WordPress, ca s-o poată continua și altcineva. Întreabă asta pe oricine îți face site-ul, inclusiv pe noi.",
        },
        { type: "h2", id: "urmatorul-pas", text: "Următorul pas" },
        {
          type: "p",
          text: "Ai deja un site? [Verificarea gratuită a site-ului](route:healthCheck) îți spune în scris cum stă la viteză, actualizări și securitate, în 24–48 de ore lucrătoare. Vrei unul nou? Vezi [prețurile pentru creare site WordPress](route:pricing) sau scrie-ne ce face afacerea ta: primești prototipul primei pagini înainte să plătești ceva.",
        },
      ],
      cta: {
        title: "Vrei un site WordPress fără page builder?",
        text: "Spune-ne ce face afacerea și ce pagini îți trebuie. Primești prototipul primei pagini în 1–2 zile lucrătoare, înainte de orice plată.",
        primary: "Cere un prototip",
        secondary: "Verificare gratuită",
      },
    },
    en: {
      title: "WordPress without a page builder: what you gain and lose",
      seoTitle: "WordPress Without a Page Builder: Pros and Cons",
      seoDescription:
        "What changes in speed, updates, cost and editing when a WordPress site is written in code, without Elementor. And when a page builder is enough.",
      lead:
        "What changes in speed, updates, cost and editing when a site is written in code, when a page builder is a good choice, and how to check what your own site is built with.",
      blocks: [
        {
          type: "p",
          text: "If you've asked for quotes for a WordPress site, you have probably heard both \"we'll build it in Elementor\" and \"we'll write it in code\". To a visitor, the two can look the same on launch day. The difference shows later: in speed on a phone, in updates, in the first change you make yourself and in the costs a year on. We build without a page builder, so we have a preference. That is why this guide also covers what you lose, and when a page builder is the better choice.",
        },
        { type: "h2", id: "short-answer", text: "The short answer" },
        {
          type: "ul",
          items: [
            "**You gain** lighter pages, fewer plugins to update, a design that doesn't break when you change a sentence, and no builder subscription.",
            "**You lose** the freedom to move anything on the page yourself. A section with a new layout needs a developer.",
            "**It's worth it** if the site brings you clients and you mostly change text, images and posts. **It isn't** if you want to build new pages yourself every week.",
          ],
        },
        { type: "h2", id: "what-is-a-page-builder", text: "What a page builder is" },
        {
          type: "p",
          text: "A page builder is a WordPress plugin for laying out pages visually: you drag columns, buttons and images with the mouse, without writing code. Elementor, Divi and WPBakery are well-known examples. The plugin stores the layout and turns it into a page whenever someone asks for it.",
        },
        {
          type: "p",
          text: "On a site without a page builder, the layout is written directly into the site's theme. You work in the regular WordPress editor, the one that comes with the platform, and change the content: text, images, posts. It is still WordPress in both cases, with the same admin panel.",
        },
        { type: "h2", id: "comparison", text: "Code or page builder, side by side" },
        {
          type: "table",
          head: ["Compared", "Theme written in code", "Page builder"],
          rows: [
            ["Speed", "The page loads only what it uses", "The page also loads the code of the builder and its add-ons"],
            ["Updates", "WordPress and a few plugins", "Also the builder, its Pro version and the add-ons"],
            ["Editing", "You change text and images, the layout is protected", "You can change anything, including what you didn't mean to"],
            ["Pages with a new layout", "A developer makes them", "You can make them yourself"],
            ["Cost up front", "Higher than a bought theme", "Usually lower"],
            ["Cost over time", "No builder licence", "Usually a yearly licence for Pro and add-ons"],
          ],
        },
        { type: "h2", id: "speed", text: "Speed: where the difference comes from" },
        {
          type: "p",
          text: "A page builder has to be ready for any possible page, so it comes with code for many elements. A theme written for your site holds only the elements your site has. Less code means less to download and process, and you notice that most on a phone.",
        },
        {
          type: "p",
          text: "Builders have improved here. Elementor, for example, has a feature that [loads only the functions a page needs](https://elementor.com/help/optimized-assets-loading). A carefully made Elementor site can be faster than a badly coded one. But a good result takes tuning and discipline, and every add-on pulls the other way.",
        },
        {
          type: "p",
          text: "Don't go by promises, ours included. Google publishes [the thresholds for a good experience](https://web.dev/articles/vitals), and anyone can measure a site for free in PageSpeed Insights:",
        },
        {
          type: "ul",
          items: [
            "**LCP** (when the main element of the page appears): 2.5 seconds or less.",
            "**INP** (how quickly the page responds to a tap): 200 milliseconds or less.",
            "**CLS** (how much the page jumps while loading): 0.1 or less.",
          ],
        },
        {
          type: "p",
          text: "If your current site misses these values, that doesn't automatically mean it has to be rebuilt. Sometimes the cause is the images or the hosting, and [WordPress speed optimisation](route:performance), from {price:performance}, is enough.",
        },
        { type: "h2", id: "updates", text: "Updates and security" },
        {
          type: "p",
          text: "Every plugin you install is code written by someone else that has to be kept current. The official WordPress guide recommends [keeping plugins updated and deleting the ones you don't use](https://developer.wordpress.org/advanced-administration/security/hardening/). With a page builder the list grows: the builder, its Pro version and often add-ons for forms, galleries or menus.",
        },
        {
          type: "p",
          text: "The number itself isn't the problem; the links between them are. If one updates and another doesn't, a page can break. A theme in code doesn't free you from updates, because WordPress and the remaining plugins still need them. But the list is shorter, and a [WordPress care plan](route:maintenance) has fewer things to check after each update.",
        },
        { type: "h2", id: "editing", text: "How you edit a site without a page builder" },
        {
          type: "p",
          text: "The natural question is whether you will be able to change anything yourself. Yes. On a site we build, the split looks like this:",
        },
        {
          type: "ul",
          items: [
            "**You do it yourself:** change text and images and publish new posts, in the regular WordPress editor.",
            "**Stays protected:** the structure of the pages. When you change a heading, the column next to it doesn't move.",
            "**You ask us or another developer:** a section with a new layout, a new type of page, an extra feature.",
          ],
        },
        {
          type: "p",
          text: "This is also the real drawback. If you have a marketing person who builds campaign pages from scratch as they go, they will miss the builder. If you update the site a few times a month, you probably won't.",
        },
        { type: "h2", id: "costs", text: "Costs, up front and a year later" },
        {
          type: "p",
          text: "A site on a bought theme, put together in a page builder, is quicker to make and usually costs less up front. A theme written in code takes more work. With us, [a WordPress business website written in code](route:businessSite) starts at **{price:site}**, for up to 5 pages.",
        },
        {
          type: "p",
          text: "After launch, the Pro versions of page builders are usually paid yearly. It helps to know what happens if you stop paying. For Elementor Pro, the [official documentation](https://elementor.com/help/what-happens-to-my-site-if-i-cancel-elementor-pro/) says you can no longer update the Pro version and may have only limited access to its features, while the free part keeps working. It also says that updating only the free version can cause compatibility problems.",
        },
        {
          type: "p",
          text: "That's no reason to run from Elementor. It is a cost to plan for from the start, next to the domain and hosting. For the other expenses, see our guide on [how much a business website costs](/guides/business-website-cost).",
        },
        { type: "h2", id: "when-a-builder-is-right", text: "When a page builder is the right choice" },
        {
          type: "ul",
          items: [
            "You're building the site yourself and don't want to learn code.",
            "You're testing an idea and don't know whether the site will still exist in six months.",
            "Someone on your team often builds new pages and knows how to use the builder.",
            "You already have an Elementor site that loads well, is up to date and brings in clients. Don't rebuild it just because it's in Elementor.",
          ],
        },
        {
          type: "p",
          text: "If you want to keep editing with a page builder, we are not the right company for that project, and we'll say so from the start.",
        },
        { type: "h2", id: "how-to-check", text: "How to check what your site is built with" },
        {
          type: "ol",
          items: [
            "In the WordPress admin, open Plugins. Look for Elementor, Divi, WPBakery or another name with \"builder\" in it. Some, like Divi, can be installed as a theme, so check Appearance → Themes too.",
            "Open a page for editing. A button like \"Edit with Elementor\" tells you everything.",
            "No admin access? Open the site on a computer, press Ctrl+U and search the page code for the word \"elementor\".",
            "Run the home page through PageSpeed Insights and look at the mobile result, not just the desktop one.",
          ],
        },
        { type: "h2", id: "moving-to-code", text: "Moving from Elementor to code" },
        {
          type: "p",
          text: "Text and images can be moved. A layout made in a builder doesn't convert cleanly, so the pages are rebuilt in the new theme. In practice it is a [WordPress website redesign](route:redesign), from {price:redesign}: we work on a copy, keep page addresses where possible and add redirects where they change, so you don't lose your Google rankings.",
        },
        {
          type: "p",
          text: "Not sure it's worth it? Our guide on [a website redesign or a new website](/guides/website-redesign-or-new-website) helps you choose, including the option of just fixing what doesn't work.",
        },
        { type: "h2", id: "what-to-ask", text: "What to ask before you sign" },
        {
          type: "ul",
          items: [
            "Do you use a page builder? Which one, and why does it suit my site?",
            "Which licences are paid yearly, and whose name are they in?",
            "How many plugins will the site have at launch, and what is each one for?",
            "What can I change myself, and what will I need you for?",
            "What mobile PageSpeed score will the site have, and will you show it to me at launch?",
            "Can another developer take the site over if we stop working together?",
          ],
        },
        {
          type: "p",
          text: "The last question matters most for sites written in code. A custom theme has to be written cleanly, following WordPress conventions, so someone else can carry on with it. Ask this of anyone who builds your site, us included.",
        },
        { type: "h2", id: "next-step", text: "Next step" },
        {
          type: "p",
          text: "Already have a site? The [free website health check](route:healthCheck) tells you in writing how it does on speed, updates and security, within 24–48 working hours. Want a new one? See our [WordPress website prices](route:pricing), or tell us what your business does: you get a prototype of the home page before you pay anything.",
        },
      ],
      cta: {
        title: "Want a WordPress site without a page builder?",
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
