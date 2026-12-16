import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { SecHead } from "@/components/ui/Section";
import { chrome } from "@/content/chrome";
import { allGuides, guideSlug, readingMinutes } from "@/content/guides";
import { guidePath, pathFor } from "@/content/routes";
import type { Locale } from "@/content/types";
import { keepHyphens } from "@/lib/text";
import { formatGuideDate } from "./GuidePage";

const copy = {
  en: {
    eyebrow: "Guides",
    title: "Guides for your business website",
    intro: "Straight answers on what a website costs, what to ask before you order one and how to keep it fast and safe. Written from the work we do every week.",
    count: "guides",
    label: "Guide",
    read: "min read",
  },
  ro: {
    eyebrow: "Ghiduri",
    title: "Ghiduri pentru site-ul firmei tale",
    intro: "Răspunsuri directe despre cât costă un site, ce întrebi înainte să comanzi unul și cum îl păstrezi rapid și sigur. Scrise din munca pe care o facem în fiecare săptămână.",
    count: "ghiduri",
    label: "Ghid",
    read: "min de citit",
  },
} as const;

export function GuidesPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const ui = chrome(locale);
  const guides = allGuides();

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.intro}
        crumbs={[{ label: ui.home, href: pathFor("home", locale) }, { label: t.eyebrow }]}
      />
      <section className="pb-20 md:pb-28">
        <Container>
          <SecHead label={t.eyebrow} note={`${String(guides.length).padStart(2, "0")} ${t.count}`} />
          <div className="grid gap-4 md:grid-cols-2">
            {guides.map((guide, i) => {
              const item = guide[locale];
              return (
                <Link key={guide.id} href={guidePath(guideSlug(guide, locale), locale)} className="svc">
                  <span className="mono text-[11px] tracking-[0.14em] text-soft">
                    {`${t.label.toUpperCase()} · ${String(i + 1).padStart(2, "0")}`}
                  </span>
                  <h2 className="disp m-0 mt-3 text-[1.6rem] leading-[1.15]">{keepHyphens(item.title)}</h2>
                  <p>{item.lead}</p>
                  <div className="svc-bot">
                    <span className="mono text-[13px] text-ink">
                      <time dateTime={guide.updated}>{formatGuideDate(guide.updated, locale)}</time> · {readingMinutes(item)} {t.read}
                    </span>
                    <span className="svc-arrow" aria-hidden="true">
                      →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
