import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { Ruler } from "@/components/ui/Ruler";
import { SecHead, Section } from "@/components/ui/Section";
import { chrome } from "@/content/chrome";
import { faqFor } from "@/content/faq";
import { guideById, guideSlug } from "@/content/guides";
import { metaFor } from "@/content/meta";
import { planFor, shortPrice } from "@/content/pricing";
import { guidePath, pathFor } from "@/content/routes";
import { serviceCopy, type ServiceId, type ServiceOffer } from "@/content/services";
import type { Locale } from "@/content/types";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/schema";
import { keepHyphens } from "@/lib/text";

const labels = {
  en: { includes: "Scope", deliverables: "Deliverables", process: "Process", limits: "Good to know", price: "Price", first: "First step", firstValue: "Free health check", reply: "Reply", replyValue: "In writing, 24–48 working hours", items: "items", steps: "steps", offers: "Projects", related: "Related", why: "Why this way", options: "options", guide: "Guide" },
  ro: { includes: "Ce include", deliverables: "Ce primești", process: "Proces", limits: "Bine de știut", price: "Preț", first: "Primul pas", firstValue: "Verificare gratuită", reply: "Răspuns", replyValue: "Scris, în 24–48 de ore lucrătoare", items: "puncte", steps: "pași", offers: "Proiecte", related: "Înrudite", why: "De ce așa", options: "opțiuni", guide: "Ghid" },
} as const;

function OfferCards({ offers, locale, label }: { offers: ServiceOffer[]; locale: Locale; label: string }) {
  return (
    <div className="mt-12 grid gap-4 md:grid-cols-3">
      {offers.map((offer, i) => (
        <Link key={offer.routeId} href={pathFor(offer.routeId, locale)} className="svc">
          <span className="mono text-[11px] tracking-[0.14em] text-soft">
            {`${label.toUpperCase()} · ${String(i + 1).padStart(2, "0")}`}
          </span>
          <h3>{keepHyphens(offer.title)}</h3>
          <p>{offer.text}</p>
          <div className="svc-bot">
            <span className="mono text-[13px] text-ink">{shortPrice(offer.routeId, locale)}</span>
            <span className="svc-arrow" aria-hidden="true">
              →
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

function ReasonList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <dl className="m-0 mt-10 overflow-hidden rounded-[1.25rem] border border-line bg-surface md:mt-12">
      {items.map((item) => (
        <div
          key={item.title}
          className="grid gap-1.5 border-b border-line p-5 last:border-b-0 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8 md:px-7"
        >
          <dt className="font-semibold">{keepHyphens(item.title)}</dt>
          <dd className="m-0 text-[0.97rem] text-ink-soft">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ServicePageView({ locale, id }: { locale: Locale; id: ServiceId }) {
  const service = serviceCopy(id, locale);
  const copy = service.copy;
  const ui = chrome(locale);
  const t = labels[locale];
  const path = pathFor(service.routeId, locale);
  const faqs = faqFor(service.routeId, locale);
  const meta = metaFor(service.routeId, locale);
  const contactHref = `${pathFor("contact", locale)}?service=${service.enquiry}`;
  const guide = copy.guide ? guideById(copy.guide) : undefined;
  const money = (() => {
    const plan = planFor(service.routeId);
    const value = plan ? (locale === "ro" ? plan.ron : plan.eur) : undefined;
    if (value?.kind !== "from" || value.amount == null || value.period) return undefined;
    return { amount: value.amount, currency: locale === "ro" ? "RON" : "EUR" };
  })();
  let n = 0;
  const next = () => ++n;
  const count = (value: number, word: string) => `${String(value).padStart(2, "0")} ${word}`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: ui.home, path: pathFor("home", locale) },
          { name: copy.h1, path },
        ])}
      />
      <JsonLd data={serviceJsonLd({ name: copy.h1, description: meta.description, path, price: money })} />
      {faqs.length > 0 ? <JsonLd data={faqJsonLd(faqs)} /> : null}

      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.h1}
        description={copy.intro}
        crumbs={[{ label: ui.home, href: pathFor("home", locale) }, { label: copy.eyebrow }]}
        aside={
          <dl className="specs">
            <div>
              <dt>{t.price}</dt>
              <dd className="text-accent-hover">{shortPrice(service.routeId, locale)}</dd>
            </div>
            <div>
              <dt>{t.first}</dt>
              <dd>{copy.firstStep ?? t.firstValue}</dd>
            </div>
            <div>
              <dt>{t.reply}</dt>
              <dd>{t.replyValue}</dd>
            </div>
          </dl>
        }
      >
        <Button href={contactHref}>{copy.primaryCta}</Button>
        {copy.secondaryCta && copy.secondaryRoute ? (
          <Button href={pathFor(copy.secondaryRoute, locale)} variant="secondary" arrow={false}>
            {copy.secondaryCta}
          </Button>
        ) : null}
      </PageHero>

      {copy.offers && copy.offersTitle && copy.offersFirst ? (
        <Section className="pt-6 md:pt-10">
          <SecHead index={next()} label={t.offers} note={count(copy.offers.length, t.options)} />
          <h2 className="h-sec max-w-3xl">{keepHyphens(copy.offersTitle)}</h2>
          <OfferCards offers={copy.offers} locale={locale} label={t.offers} />
        </Section>
      ) : null}

      <Section className={copy.offersFirst ? "bg-bg-2" : "pt-6 md:pt-10"} crosses>
        <SecHead index={next()} label={t.includes} note={count(copy.includes.length, t.items)} />
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <h2 className="h-sec lg:sticky lg:top-28">{keepHyphens(copy.includesTitle)}</h2>
          <div>
            {copy.includes.map((item, i) => (
              <div key={item.title} className="prow">
                <span className="mono text-[13px] text-soft">{String(i + 1).padStart(2, "0")}</span>
                <h3>{keepHyphens(item.title)}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {copy.deliverables && copy.deliverablesTitle ? (
        <Section className="bg-bg-2">
          <SecHead index={next()} label={t.deliverables} note={count(copy.deliverables.length, t.items)} />
          <h2 className="h-sec max-w-3xl">{keepHyphens(copy.deliverablesTitle)}</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {copy.deliverables.map((item, i) => (
              <div key={item.title} className="card flex gap-5 p-6 sm:p-7">
                <span className="mono inline-grid size-10 flex-none place-items-center rounded-xl bg-accent-soft text-xs font-medium text-accent-hover">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="disp m-0 text-[1.3rem] leading-[1.2]">{keepHyphens(item.title)}</h3>
                  <p className="mt-1.5 text-[0.94rem] text-muted">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {copy.process && copy.processTitle ? (
        <Section>
          <SecHead index={next()} label={t.process} note={count(copy.process.length, t.steps)} />
          <h2 className="h-sec max-w-3xl">{keepHyphens(copy.processTitle)}</h2>
          <Ruler steps={copy.process} />
        </Section>
      ) : null}

      {copy.limits && copy.limitsTitle ? (
        <section className="pb-8">
          <Container>
            <div className="rounded-[1.25rem] border border-ink bg-surface p-6 sm:p-8">
              <p className="label-mono m-0 text-accent">{t.limits}</p>
              <h2 className="disp m-0 mt-3 text-[1.6rem]">{keepHyphens(copy.limitsTitle)}</h2>
              <ul className="m-0 mt-5 grid list-none gap-3 p-0">
                {copy.limits.map((limit) => (
                  <li key={limit} className="grid grid-cols-[22px_minmax(0,1fr)] gap-3 text-[0.97rem] leading-relaxed text-ink-soft">
                    <span className="mono pt-0.5 text-accent" aria-hidden="true">
                      →
                    </span>
                    {limit}
                  </li>
                ))}
              </ul>
              {guide ? (
                <p className="m-0 mt-6 border-t border-line pt-5 text-[0.97rem]">
                  <span className="label-mono mr-2 text-[0.68rem] text-soft">{t.guide}</span>
                  <Link
                    href={guidePath(guideSlug(guide, locale), locale)}
                    className="font-medium text-accent-hover underline decoration-1 underline-offset-[3px] hover:text-ink"
                  >
                    {guide[locale].title} →
                  </Link>
                </p>
              ) : null}
            </div>
          </Container>
        </section>
      ) : null}

      {copy.why && copy.whyTitle ? (
        <Section className="bg-bg-2">
          <SecHead index={next()} label={t.why} note={count(copy.why.length, t.items)} />
          <h2 className="h-sec max-w-3xl">{keepHyphens(copy.whyTitle)}</h2>
          <ReasonList items={copy.why} />
        </Section>
      ) : null}

      {copy.offers && copy.offersTitle && !copy.offersFirst ? (
        <Section>
          <SecHead index={next()} label={t.related} note={count(copy.offers.length, t.options)} />
          <h2 className="h-sec max-w-3xl">{keepHyphens(copy.offersTitle)}</h2>
          <OfferCards offers={copy.offers} locale={locale} label={t.related} />
        </Section>
      ) : null}

      <FaqList items={faqs} locale={locale} index={next()} />
      <CtaBand locale={locale} />
    </>
  );
}
