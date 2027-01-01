import Link from "next/link";
import { Fragment } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { Crumbs, Eyebrow } from "@/components/ui/PageHero";
import { chrome } from "@/content/chrome";
import { fillPrices, guideSlug, readingMinutes, type Guide, type GuideBlock } from "@/content/guides";
import { guidePath, pathFor } from "@/content/routes";
import { routeIds, type Locale, type RouteId } from "@/content/types";
import { parseInline } from "@/lib/inline";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/schema";
import { keepHyphens } from "@/lib/text";

const labels = {
  en: { guides: "Guides", eyebrow: "Guide", updated: "Updated", read: "min read", contents: "Contents", offer: "See the offer" },
  ro: { guides: "Ghiduri", eyebrow: "Ghid", updated: "Actualizat", read: "min de citit", contents: "Cuprins", offer: "Vezi oferta" },
} as const;

const linkClass = "font-medium text-accent-hover underline decoration-1 underline-offset-[3px] hover:text-ink";

/** Text with the inline markup from lib/inline and price tokens filled in. */
export function RichText({ text, locale }: { text: string; locale: Locale }) {
  return (
    <>
      {parseInline(fillPrices(text, locale)).map((part, i) => {
        if (part.kind === "strong") return <strong key={i} className="font-semibold text-ink">{part.text}</strong>;
        if (part.kind === "link") {
          const href =
            part.route && routeIds.includes(part.route as RouteId) ? pathFor(part.route as RouteId, locale) : part.href ?? "#";
          return (
            <Link key={i} href={href} className={linkClass}>
              {part.text}
            </Link>
          );
        }
        return <Fragment key={i}>{part.text}</Fragment>;
      })}
    </>
  );
}

function Block({ block, locale }: { block: GuideBlock; locale: Locale }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={block.id} className="disp m-0 mt-14 scroll-mt-28 text-[1.85rem] leading-[1.12] md:text-[2.2rem]">
          {keepHyphens(block.text)}
        </h2>
      );
    case "p":
      return (
        <p className="m-0 mt-5 text-[1.07rem] leading-[1.75] text-ink-soft">
          <RichText text={block.text} locale={locale} />
        </p>
      );
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List className="m-0 mt-5 grid list-none gap-3 p-0">
          {block.items.map((item, i) => (
            <li key={item} className="grid grid-cols-[28px_minmax(0,1fr)] gap-2 text-[1.04rem] leading-[1.7] text-ink-soft">
              <span className="mono pt-[0.2em] text-[0.8rem] text-accent" aria-hidden="true">
                {block.type === "ol" ? String(i + 1).padStart(2, "0") : "→"}
              </span>
              <span>
                <RichText text={item} locale={locale} />
              </span>
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        <div className="mt-6 overflow-x-auto rounded-[1.25rem] border border-line bg-surface">
          <table className={`w-full border-collapse text-left text-[0.95rem] ${block.head.length > 2 ? "min-w-[520px]" : ""}`}>
            <thead>
              <tr className="border-b border-line">
                {block.head.map((cell) => (
                  <th key={cell} scope="col" className="p-4 font-semibold sm:p-5">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-b border-line align-top last:border-b-0">
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="p-4 font-semibold sm:p-5">
                        <RichText text={cell} locale={locale} />
                      </th>
                    ) : (
                      <td key={i} className="p-4 text-ink-soft sm:p-5">
                        <RichText text={cell} locale={locale} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function formatGuideDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "ro" ? "ro-RO" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

export function GuidePage({ guide, locale }: { guide: Guide; locale: Locale }) {
  const copy = guide[locale];
  const t = labels[locale];
  const ui = chrome(locale);
  const path = guidePath(guideSlug(guide, locale), locale);
  const headings = copy.blocks.filter((block): block is Extract<GuideBlock, { type: "h2" }> => block.type === "h2");
  const contactHref = `${pathFor("contact", locale)}?service=${guide.enquiry}`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: ui.home, path: pathFor("home", locale) },
          { name: t.guides, path: pathFor("guides", locale) },
          { name: copy.title, path },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          headline: copy.title,
          description: fillPrices(copy.seoDescription, locale),
          path,
          locale,
          published: guide.published,
          updated: guide.updated,
        })}
      />

      <header className="relative overflow-hidden pb-12 pt-12 md:pb-16 md:pt-16">
        <div className="dots-bg" aria-hidden="true" />
        <Container className="relative">
          <Crumbs
            items={[
              { label: ui.home, href: pathFor("home", locale) },
              { label: t.guides, href: pathFor("guides", locale) },
              { label: copy.title },
            ]}
          />
          <div className="mt-10 max-w-4xl">
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h1 className="disp mt-6 text-[2.5rem] leading-[1.04] sm:text-[3.4rem] md:text-[4rem]">{keepHyphens(copy.title)}</h1>
            <p className="lead mt-6 max-w-2xl text-[1.15rem] text-ink-soft">{copy.lead}</p>
            <p className="mono m-0 mt-6 text-xs uppercase tracking-[0.1em] text-soft">
              {t.updated} <time dateTime={guide.updated}>{formatGuideDate(guide.updated, locale)}</time> · {readingMinutes(copy)} {t.read}
            </p>
          </div>
        </Container>
      </header>

      <section className="pb-20 md:pb-24">
        <Container>
          <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-12 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
            <article className="min-w-0 max-w-[44rem] [&>*:first-child]:mt-0">
              {copy.blocks.map((block, i) => (
                <Block key={i} block={block} locale={locale} />
              ))}
              <div className="mt-10">
                <Button href={pathFor(guide.related, locale)} variant="secondary">
                  {t.offer}
                </Button>
              </div>
            </article>
            <nav aria-label={t.contents} className="card hidden p-6 lg:sticky lg:top-28 lg:block">
              <p className="label-mono m-0 text-[0.68rem] text-soft">{t.contents}</p>
              <ol className="m-0 mt-4 grid list-none gap-2.5 p-0 text-[0.93rem]">
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`} className="text-ink-soft hover:text-accent-hover">
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </Container>
      </section>

      <CtaBand
        locale={locale}
        kicker={t.eyebrow}
        title={copy.cta.title}
        text={copy.cta.text}
        primary={{ label: copy.cta.primary, href: contactHref }}
        secondary={{ label: copy.cta.secondary, href: pathFor("healthCheck", locale) }}
      />
    </>
  );
}
