import type { Locale, RouteId } from "./types";

export type FaqItem = { question: string; answer: string };

const faqs: Partial<Record<RouteId, Record<Locale, FaqItem[]>>> = {
  home: {
    en: [
      {
        question: "What does Sienaworks do?",
        answer:
          "Technical work on business websites: speed, repairs, maintenance, new sites and custom features. The work starts from the problem you describe.",
      },
      {
        question: "How do I start?",
        answer:
          "Send the website address for a free check, or write on WhatsApp or by email and describe the repair, the shop or the new site you want.",
      },
      {
        question: "Do you only work with WordPress?",
        answer:
          "WordPress and WooCommerce are common, and so are custom features, integrations and new business websites. The base is chosen for the job.",
      },
      {
        question: "Can you work on a site someone else built?",
        answer:
          "Yes. Most jobs start from an existing site: a slow page, a form that stopped working, an update that went wrong, or a shop that needs attention.",
      },
    ],
    ro: [
      {
        question: "Ce face Sienaworks?",
        answer:
          "Lucru tehnic pe site-uri de afaceri: viteză, reparații, mentenanță, site-uri noi și funcții personalizate. Pornește de la problema pe care o descrii.",
      },
      {
        question: "Cum încep?",
        answer:
          "Trimiți adresa site-ului pentru verificarea gratuită sau scrii pe WhatsApp ori pe e-mail și spui dacă vrei o reparație, un magazin sau un site nou.",
      },
      {
        question: "Lucrați doar cu WordPress?",
        answer:
          "WordPress și WooCommerce sunt frecvente, la fel și funcțiile personalizate, integrările și site-urile noi. Baza se alege după lucrare.",
      },
      {
        question: "Puteți lucra pe un site făcut de altcineva?",
        answer:
          "Da. Cele mai multe lucrări pornesc de la un site existent: o pagină lentă, un formular care nu mai merge, o actualizare care a stricat ceva sau un magazin care are nevoie de atenție.",
      },
    ],
  },
  healthCheck: {
    en: [
      {
        question: "What does the free check cover?",
        answer:
          "Speed, SEO, mobile use, forms and navigation, updates, security and whether the site opens. For a shop, it also follows the path to checkout.",
      },
      {
        question: "When do I receive the answer?",
        answer:
          "By email, as a PDF, within 24–48 working hours. The PDF says what we found and what is worth doing next.",
      },
      {
        question: "Does the check cost anything?",
        answer: "No. The check is free. Any work after the PDF is agreed separately, in writing.",
      },
      {
        question: "What if I want a new website, not a repair?",
        answer:
          "Say so in the message, or write on the contact page. A new site, a redesign and a repair can all start from the same conversation.",
      },
    ],
    ro: [
      {
        question: "Ce cuprinde verificarea gratuită?",
        answer:
          "Viteză, SEO, folosirea pe mobil, formulare și navigare, actualizări, securitate și dacă site-ul se deschide. La un magazin, urmărește și drumul până la comandă.",
      },
      {
        question: "Când primesc răspunsul?",
        answer:
          "Pe e-mail, în PDF, în 24–48 de ore lucrătoare. PDF-ul spune ce am găsit și ce merită făcut mai departe.",
      },
      {
        question: "Verificarea costă ceva?",
        answer: "Nu. Verificarea este gratuită. Lucrarea de după PDF se stabilește separat, în scris.",
      },
      {
        question: "Dacă vreau un site nou, nu o reparație?",
        answer:
          "Spune asta în mesaj sau scrie pe pagina de contact. Un site nou, un redesign și o reparație pot porni din aceeași conversație.",
      },
    ],
  },
  performance: {
    en: [
      {
        question: "What do you look at for speed?",
        answer:
          "How the pages load on a phone and on a computer, images, caching, scripts and, when we have hosting access, the server.",
      },
      {
        question: "What access do you need?",
        answer:
          "We agree it before the work: the site, WordPress, or the hosting. The check itself only needs the public address.",
      },
      {
        question: "Can you speed up a WooCommerce shop?",
        answer:
          "Yes. A shop is measured the same way, including the pages a buyer actually uses.",
      },
    ],
    ro: [
      {
        question: "Ce urmăriți la viteză?",
        answer:
          "Cum se încarcă paginile pe telefon și pe calculator, imaginile, cache-ul, scripturile și, când avem acces la găzduire, serverul.",
      },
      {
        question: "Ce acces vă trebuie?",
        answer:
          "Îl stabilim înainte de lucrare: site-ul, WordPress sau găzduirea. Verificarea gratuită are nevoie doar de adresa publică.",
      },
      {
        question: "Puteți grăbi un magazin WooCommerce?",
        answer: "Da. Magazinul se măsoară la fel, inclusiv paginile pe care le folosește un cumpărător.",
      },
    ],
  },
  fix: {
    en: [
      {
        question: "What can you repair?",
        answer:
          "WordPress errors, failed updates, broken pages, forms that do not send, checkout problems and a site that stopped opening.",
      },
      {
        question: "The site is down. What should I send?",
        answer:
          "The address, what changed and when, and whether you have a backup. Write on the contact page or on WhatsApp.",
      },
      {
        question: "Do you need a backup before a repair?",
        answer:
          "Tell us what backups exist before we change anything. Recovery follows the copies and the access that are actually there.",
      },
    ],
    ro: [
      {
        question: "Ce puteți repara?",
        answer:
          "Erori WordPress, actualizări eșuate, pagini stricate, formulare care nu trimit, probleme la comandă și un site care nu se mai deschide.",
      },
      {
        question: "Site-ul este picat. Ce trimit?",
        answer:
          "Adresa, ce s-a schimbat și când, și dacă există o copie de siguranță. Scrie pe pagina de contact sau pe WhatsApp.",
      },
      {
        question: "Vă trebuie o copie de siguranță înainte de reparație?",
        answer:
          "Spune-ne ce copii există înainte să modificăm ceva. Recuperarea urmează copiile și accesul care există.",
      },
    ],
  },
  maintenance: {
    en: [
      {
        question: "What is in a maintenance plan?",
        answer:
          "WordPress updates, backups, a check that the site is online, the SSL certificate, routine security checks and a short monthly summary.",
      },
      {
        question: "Is support available all day and night?",
        answer: "Support is during working hours. We agree the plan before it starts.",
      },
      {
        question: "Can the plan cover a WooCommerce store?",
        answer:
          "Yes. Store care is a separate plan, with the same idea: updates, backups and watching the shop.",
      },
    ],
    ro: [
      {
        question: "Ce intră într-un plan de mentenanță?",
        answer:
          "Actualizări WordPress, copii de siguranță, verificarea că site-ul este online, certificatul SSL, verificări de securitate de rutină și un rezumat lunar scurt.",
      },
      {
        question: "Suportul este non-stop?",
        answer: "Suportul este în timpul programului de lucru. Planul se stabilește înainte să înceapă.",
      },
      {
        question: "Planul poate acoperi un magazin WooCommerce?",
        answer:
          "Da. Îngrijirea magazinului este un plan separat, cu aceeași idee: actualizări, copii și urmărirea magazinului.",
      },
    ],
  },
  development: {
    en: [
      {
        question: "What can you build?",
        answer:
          "Business websites, WordPress sites, landing pages, redesigns, WooCommerce shops and migrations.",
      },
      {
        question: "Are the text and the photos included?",
        answer:
          "Writing, photography, hosting and ongoing support are agreed separately, when you need them.",
      },
      {
        question: "When does a build start?",
        answer:
          "After you have seen the prototype and we have agreed in writing what will be built and what it costs. The work starts once the 50% deposit is paid. A form message is a request, not an order.",
      },
    ],
    ro: [
      {
        question: "Ce puteți construi?",
        answer:
          "Site-uri de prezentare, site-uri WordPress, pagini de destinație, redesign, magazine WooCommerce și migrări.",
      },
      {
        question: "Textele și fotografiile sunt incluse?",
        answer:
          "Textele, fotografiile, găzduirea și suportul continuu se stabilesc separat, când ai nevoie de ele.",
      },
      {
        question: "Când începe construcția?",
        answer:
          "După ce vezi prototipul și stabilim în scris ce se construiește și cât costă. Lucrul începe după plata avansului de 50%. Mesajul din formular este o solicitare, nu o comandă.",
      },
    ],
  },
  businessSite: {
    en: [
      {
        question: "How much does a business website cost?",
        answer:
          "From 790 EUR for a site of up to 5 pages. The final price depends on the number of pages, whether we write the text, extra languages and integrations. We confirm it in writing before you pay anything.",
      },
      {
        question: "How long does it take?",
        answer:
          "You receive the prototype of the home page within 1–2 working days of agreeing the brief. After you approve it, the site is usually ready in 1–2 weeks, depending on the text, the photos and how quickly feedback comes back.",
      },
      {
        question: "Do I pay before I see anything?",
        answer:
          "No. You see the prototype first. If you like the direction, you pay a 50% deposit and we build the site. The other 50% is paid before launch.",
      },
      {
        question: "Can I edit the site myself?",
        answer:
          "Yes. Text, images and new posts are edited in the standard WordPress editor. The layout is protected, so an edit can't break the design. We show you how it works at launch.",
      },
      {
        question: "Who writes the text?",
        answer:
          "Usually you send the text and we arrange it on the pages. We can also write it, agreed and priced separately.",
      },
      {
        question: "Who owns the site, the domain and the hosting?",
        answer:
          "You do. The domain and the hosting are in your name, and you get the admin account. Hosting is paid separately, to the host you choose; we can recommend one.",
      },
      {
        question: "What happens after launch?",
        answer:
          "You can look after the site yourself, or choose a care plan from 60 EUR a month for updates, backups and monitoring.",
      },
    ],
    ro: [
      {
        question: "Cât costă un site de prezentare?",
        answer:
          "De la 3.900 lei, pentru un site de până la 5 pagini. Prețul final depinde de numărul de pagini, de cine scrie textele, de limbile în plus și de integrări. Îl confirmăm în scris înainte să plătești ceva.",
      },
      {
        question: "Cât durează?",
        answer:
          "Prototipul primei pagini îl primești în 1–2 zile lucrătoare după ce stabilim ce trebuie să conțină site-ul. După aprobare, site-ul este de obicei gata în 1–2 săptămâni, în funcție de texte, fotografii și cât de repede vine feedbackul.",
      },
      {
        question: "Plătesc înainte să văd ceva?",
        answer:
          "Nu. Vezi întâi prototipul. Dacă îți place direcția, plătești un avans de 50% și construim site-ul. Restul de 50% se plătește înainte de lansare.",
      },
      {
        question: "Pot modifica singur site-ul?",
        answer:
          "Da. Textele, imaginile și articolele noi se editează din editorul obișnuit WordPress. Aspectul paginilor este protejat, așa că o modificare nu strică designul. La lansare îți arătăm cum se lucrează.",
      },
      {
        question: "Cine scrie textele?",
        answer:
          "De obicei ne trimiți textele și le așezăm noi în pagini. Le putem și scrie noi, stabilit și plătit separat.",
      },
      {
        question: "Ale cui sunt site-ul, domeniul și găzduirea?",
        answer:
          "Ale tale. Domeniul și găzduirea sunt pe numele tău și primești contul de administrator. Găzduirea se plătește separat, la firma pe care o alegi; îți putem recomanda una.",
      },
      {
        question: "Ce se întâmplă după lansare?",
        answer:
          "Poți administra site-ul singur sau poți alege un plan de mentenanță de la 299 lei pe lună, cu actualizări, copii de siguranță și monitorizare.",
      },
    ],
  },
  redesign: {
    en: [
      {
        question: "How much does a redesign cost?",
        answer:
          "From 990 EUR for a site of up to 5 pages. Larger sites, a store, text rewriting or extra languages raise the price. We confirm it in writing before you pay anything.",
      },
      {
        question: "Will I lose my Google rankings?",
        answer:
          "We work to keep them. Pages keep their addresses where possible; where an address changes, the old one redirects (301) to the new page. Titles, descriptions and structured data move across, and after launch we check Search Console for errors.",
      },
      {
        question: "Can I keep my current content?",
        answer:
          "Yes. We move the existing text, images and posts to the new design and tell you what deserves an update.",
      },
      {
        question: "Does the site stay online during the redesign?",
        answer:
          "Yes. We work on a separate copy. The live site stays unchanged until you approve the new version.",
      },
      {
        question: "Can I edit the site myself after the redesign?",
        answer:
          "Yes. You change text and images and publish new posts in the standard WordPress editor, and the layout stays in place. The way you edit may be different from today. If you want to keep your current way of editing, tell us at the start and we'll say in the written offer whether that is possible.",
      },
      {
        question: "How does payment work?",
        answer:
          "You see a prototype of the new home page first. If you like it, you pay a 50% deposit and the other 50% before launch.",
      },
    ],
    ro: [
      {
        question: "Cât costă un redesign?",
        answer:
          "De la 4.900 lei, pentru un site de până la 5 pagini. Un site mai mare, un magazin, rescrierea textelor sau limbile în plus cresc prețul. Îl confirmăm în scris înainte să plătești ceva.",
      },
      {
        question: "Pierd pozițiile din Google?",
        answer:
          "Lucrăm ca să le păstrăm. Paginile își păstrează adresele unde se poate; unde o adresă se schimbă, cea veche redirecționează (301) spre pagina nouă. Titlurile, descrierile și datele structurate se mută și ele, iar după lansare verificăm erorile în Search Console.",
      },
      {
        question: "Pot păstra conținutul de acum?",
        answer:
          "Da. Mutăm textele, imaginile și articolele existente în noul design și îți spunem ce ar merita actualizat.",
      },
      {
        question: "Site-ul rămâne online în timpul lucrului?",
        answer:
          "Da. Lucrăm pe o copie separată. Site-ul live rămâne neschimbat până aprobi noua versiune.",
      },
      {
        question: "Pot modifica singur site-ul după redesign?",
        answer:
          "Da. Schimbi texte și imagini și publici articole noi din editorul obișnuit WordPress, iar aspectul paginilor rămâne la locul lui. Felul în care modifici site-ul poate fi diferit de cel de acum. Dacă vrei să-l păstrezi pe cel actual, spune-ne de la început și îți scriem în ofertă dacă se poate.",
      },
      {
        question: "Cum se face plata?",
        answer:
          "Vezi întâi un prototip al noii prime pagini. Dacă îți place, plătești 50% avans, iar restul de 50% înainte de lansare.",
      },
    ],
  },
  store: {
    en: [
      {
        question: "How much does a WooCommerce store cost?",
        answer:
          "From 1,790 EUR. The final price depends on the number of products we import, the payment and shipping providers, invoicing, product variations and languages. We confirm it in writing before you pay anything.",
      },
      {
        question: "Which payments and couriers can it use?",
        answer:
          "Card payments through a processor such as Stripe or a local provider, bank transfer and cash on delivery, plus the couriers your business already works with, where they offer a WooCommerce integration.",
      },
      {
        question: "Who adds the products?",
        answer:
          "You can add them yourself after a short handover, or we import them from a spreadsheet or your current store. Importing is priced by the size of the catalogue.",
      },
      {
        question: "What about the legal pages?",
        answer:
          "The store gets pages for terms, privacy, cookies, delivery and returns, and the consumer-protection links required in your market. The legal text itself should come from you or be checked by a lawyer.",
      },
      {
        question: "How long does it take?",
        answer:
          "The prototype comes within 1–2 working days of the brief. After approval, a store usually takes 2–3 weeks, depending on the products, the integrations and feedback.",
      },
      {
        question: "How does payment work?",
        answer:
          "Prototype first. If you like it, you pay a 50% deposit and the other 50% before launch.",
      },
    ],
    ro: [
      {
        question: "Cât costă un magazin online WooCommerce?",
        answer:
          "De la 8.900 lei. Prețul final depinde de câte produse importăm, de procesatorul de plăți și de curieri, de facturare, de variantele produselor și de limbi. Îl confirmăm în scris înainte să plătești ceva.",
      },
      {
        question: "Ce plăți și ce curieri poate folosi?",
        answer:
          "Plată cu cardul prin procesatori precum Netopia, EuPlătesc sau Stripe, transfer bancar și ramburs, plus curierii cu care lucrezi deja (de exemplu FAN Courier, Sameday sau Cargus), acolo unde au integrare pentru WooCommerce.",
      },
      {
        question: "Se pot emite facturile automat?",
        answer:
          "Da, prin integrarea cu programul de facturare pe care îl folosești, de exemplu SmartBill sau Oblio, dacă are modul pentru WooCommerce.",
      },
      {
        question: "Cine introduce produsele?",
        answer:
          "Le poți introduce singur, după o scurtă instruire, sau le importăm noi dintr-un fișier Excel ori din magazinul actual. Importul se stabilește după mărimea catalogului.",
      },
      {
        question: "Ce pagini legale are magazinul?",
        answer:
          "Termeni și condiții, confidențialitate, cookie-uri, livrare și retur, plus linkurile ANPC și SAL/SOL cerute pentru magazinele online. Textul juridic îl furnizezi tu sau îl verifică un jurist.",
      },
      {
        question: "Cât durează?",
        answer:
          "Prototipul vine în 1–2 zile lucrătoare de la stabilirea cerințelor. După aprobare, un magazin durează de obicei 2–3 săptămâni, în funcție de produse, integrări și feedback.",
      },
      {
        question: "Cum se face plata?",
        answer:
          "Întâi prototipul. Dacă îți place, plătești 50% avans, iar restul de 50% înainte de lansare.",
      },
    ],
  },
  custom: {
    en: [
      {
        question: "What counts as custom work?",
        answer:
          "A WordPress feature, an API connection, moving data between systems, an internal tool or a small web application.",
      },
      {
        question: "Do you use AI?",
        answer:
          "Only when it is the simplest way to solve a concrete problem. Most custom work does not need it.",
      },
      {
        question: "How is custom work priced?",
        answer:
          "After we understand the problem and the systems you already use. There is no fixed package on the page.",
      },
    ],
    ro: [
      {
        question: "Ce înseamnă o lucrare personalizată?",
        answer:
          "O funcție WordPress, o legătură API, transfer de date între sisteme, o unealtă internă sau o aplicație web mică.",
      },
      {
        question: "Folosiți AI?",
        answer:
          "Doar când este cea mai simplă cale pentru o problemă concretă. Cele mai multe lucrări personalizate nu au nevoie de el.",
      },
      {
        question: "Cum se evaluează prețul?",
        answer:
          "După ce înțelegem problema și sistemele pe care le folosești deja. Pe pagină nu există un pachet fix.",
      },
    ],
  },
  pricing: {
    en: [
      {
        question: "Are these final prices?",
        answer:
          "No. They are starting prices. The final price depends on the website and the size of the work, and we confirm it in writing before you pay anything.",
      },
      {
        question: "What does the starting price include?",
        answer:
          "It is a starting point. Each service page lists what is usually included, and the exact scope is agreed before the work begins.",
      },
      {
        question: "Do I pay before I see anything?",
        answer:
          "Not for a new website, a redesign or a store. You see a prototype first. If you like the direction, you pay 50% to start and the other 50% before launch.",
      },
      {
        question: "Do the prices include VAT?",
        answer:
          "Cozma Viorel-Călin PFA is not registered for VAT. The invoice is issued by the PFA.",
      },
      {
        question: "How do I ask for a price?",
        answer:
          "Describe the site and the work on the contact page, by email at hello@sienaworks.com, or on WhatsApp at +40 740 691 940.",
      },
    ],
    ro: [
      {
        question: "Acestea sunt prețuri finale?",
        answer:
          "Nu. Sunt prețuri de pornire. Prețul final depinde de site și de cât de mare este lucrarea.",
      },
      {
        question: "Ce include prețul de pornire?",
        answer: "Este un punct de pornire. Ce este inclus se stabilește înainte să începem.",
      },
      {
        question: "Plătesc înainte să văd ceva?",
        answer:
          "Nu, pentru un site nou, un redesign sau un magazin. Vezi întâi un prototip. Dacă îți place direcția, plătești 50% avans, iar restul de 50% înainte de lansare.",
      },
      {
        question: "Prețurile includ TVA?",
        answer:
          "Cozma Viorel-Călin PFA nu este plătitor de TVA. Factura este emisă de PFA.",
      },
      {
        question: "Cum cer un preț?",
        answer:
          "Descrie site-ul și lucrarea pe pagina de contact, pe e-mail la hello@sienaworks.com sau pe WhatsApp, la +40 740 691 940.",
      },
    ],
  },
};

export function faqFor(id: RouteId, locale: Locale) {
  return faqs[id]?.[locale] ?? [];
}
