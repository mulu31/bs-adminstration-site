import Link from "next/link";
import {
  LuArrowRight,
  LuBuilding2,
  LuCompass,
  LuDroplets,
  LuPhoneCall,
  LuShieldCheck,
  LuSparkles,
  LuTrendingUp,
} from "react-icons/lu";
import { isValidLocale, type Locale } from "@/lib/locale";
import type { HomeData } from "@/lib/home-data";
import type { Translations } from "@/lib/translations";
import type {
  LeadershipProfile,
  PublicServiceItem,
  SafetyContactItem,
} from "@/types/content";
import { Accordion } from "@/components/ui/Accordion";
import { GlanceStrip } from "@/components/sections/GlanceStrip";
import { LeadershipGrid } from "@/components/sections/LeadershipGrid";

interface HomeSectionsProps {
  locale: Locale;
  data: HomeData;
  leadership: LeadershipProfile[];
  publicServices?: PublicServiceItem[];
  publicSafety?: SafetyContactItem[];
  t: Translations;
}

type HomeClosingSectionsProps = Pick<HomeSectionsProps, "locale" | "data" | "t">;

export function HomeIntroSections({
  locale,
  data,
  leadership,
  publicServices = [],
  publicSafety = [],
  t,
}: HomeSectionsProps) {
  return (
    <>
      <GlanceStrip
        stats={data.atAGlance.slice(0, 8)}
        eyebrow={t.sections.atAGlance}
        title={t.homeSections.statsTitle}
        previousLabel={t.ui.previous}
        nextLabel={t.ui.next}
      />

      {data.leadershipHighlight.show && leadership.length > 0 && (
        <section
          className="home-leadership section"
          aria-labelledby="leadership-heading"
        >
          <div className="container">
            <div className="home-section-heading home-section-heading--center">
              <p className="home-eyebrow">{t.sections.leadership}</p>
              <h2 id="leadership-heading">{data.leadershipHighlight.title}</h2>
              <p>{data.leadershipHighlight.description}</p>
            </div>
            <LeadershipGrid
              profiles={leadership}
              previousLabel={t.ui.previous}
              nextLabel={t.ui.next}
            />
            <div className="home-leadership__action">
              <Link
                href={localizeHomeHref(locale, data.leadershipHighlight.link.href)}
                className="home-text-link"
              >
                {data.leadershipHighlight.link.label}
                <LuArrowRight className="icon-interactive" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 1. Unique Bishoftu: Crater Lakes & Irreechaa */}
      <section className="section" aria-labelledby="unique-bishoftu-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{t.sections.cityIdentity}</span>
            <h2 id="unique-bishoftu-heading" className="section-title">
              {t.sections.tourismDestinations} &amp; {t.sections.cultureHeritage}
            </h2>
            <p className="section-description">{t.homeSections.discoverDescription}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="spotlight-card interactive-tile">
              <div className="spotlight-card__top">
                <span className="icon-badge" aria-hidden="true">
                  <LuDroplets />
                </span>
                <span className="spotlight-card__tag">{t.sections.geography}</span>
              </div>
              <h3 className="spotlight-card__title">{t.ui.craterLakes}</h3>
              <p className="spotlight-card__desc">{t.ui.tourismDescription}</p>
              {data.discoverHighlights.length > 0 && (
                <div className="spotlight-card__pills">
                  {data.discoverHighlights.slice(0, 4).map((lake) => (
                    <span key={lake.id} className="spotlight-card__pill">
                      {lake.name}
                    </span>
                  ))}
                </div>
              )}
              <Link
                href={`/${locale}/about#geography-heading`}
                className="spotlight-card__link"
              >
                <span>{t.actions.explore}</span>
                <LuArrowRight className="icon-interactive" aria-hidden="true" />
              </Link>
            </article>

            <article className="spotlight-card interactive-tile">
              <div className="spotlight-card__top">
                <span className="icon-badge" aria-hidden="true">
                  <LuSparkles />
                </span>
                <span className="spotlight-card__tag">{t.sections.peopleCulture}</span>
              </div>
              <h3 className="spotlight-card__title">{t.sections.cultureHeritage}</h3>
              <p className="spotlight-card__desc">{t.ui.cultureDescription}</p>
              <Link
                href={`/${locale}/discover#culture-heading`}
                className="spotlight-card__link"
              >
                <span>{t.actions.learnMore}</span>
                <LuArrowRight className="icon-interactive" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 2. Tourism, Resorts & Investment Dual Spotlight */}
      <section className="section bg-background-alt" aria-labelledby="dual-spotlight-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{t.nav.discover} &amp; {t.nav.invest}</span>
            <h2 id="dual-spotlight-heading" className="section-title">
              {t.sections.hospitalityDirectory} &amp; {t.sections.investmentOpportunities}
            </h2>
            <p className="section-description">{t.ui.businessDescription}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <article className="spotlight-card spotlight-card--elevated interactive-tile">
              <div className="spotlight-card__top">
                <span className="icon-badge" aria-hidden="true">
                  <LuCompass />
                </span>
                <span className="spotlight-card__tag">{t.nav.discover}</span>
              </div>
              <h3 className="spotlight-card__title">{t.sections.hospitalityDirectory}</h3>
              <p className="spotlight-card__desc">{t.meta.pages.discover.description}</p>
              <div>
                <Link href={`/${locale}/discover`} className="btn btn-primary btn-sm">
                  <span>{t.actions.explore}</span>
                  <LuArrowRight className="icon-interactive" aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="spotlight-card spotlight-card--elevated interactive-tile">
              <div className="spotlight-card__top">
                <span className="icon-badge" aria-hidden="true">
                  <LuTrendingUp />
                </span>
                <span className="spotlight-card__tag">{t.nav.invest}</span>
              </div>
              <h3 className="spotlight-card__title">{t.meta.pages.invest.title}</h3>
              <p className="spotlight-card__desc">{t.meta.pages.invest.description}</p>
              <div>
                <Link href={`/${locale}/invest`} className="btn btn-outline btn-sm">
                  <span>{t.nav.invest}</span>
                  <LuArrowRight className="icon-interactive" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Public Services & Safety Quick Guide */}
      {(publicServices.length > 0 || publicSafety.length > 0) && (
        <section className="section" aria-labelledby="services-safety-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">
                {t.sections.publicServices} &amp; {t.sections.publicSafety}
              </span>
              <h2 id="services-safety-heading" className="section-title">
                {t.sections.publicServices}
              </h2>
              <p className="section-description">
                {t.ui.institutionalResponsibilitiesDescription}
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {publicServices.length > 0 && (
                <div className="spotlight-card">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <h3 className="text-lg font-heading font-semibold text-primary m-0 inline-flex items-center gap-2.5">
                      <span className="icon-badge" aria-hidden="true">
                        <LuBuilding2 />
                      </span>
                      <span>{t.sections.publicServices}</span>
                    </h3>
                    <Link href={`/${locale}/administration#services-heading`} className="text-xs font-semibold text-primary hover:underline">
                      {t.actions.viewAll}
                    </Link>
                  </div>
                  <div className="space-y-3">
                    {publicServices.slice(0, 3).map((srv) => (
                      <div key={srv.id} className="guide-row">
                        <p className="guide-row__title">{srv.title}</p>
                        <p className="guide-row__meta">
                          {srv.department} · {srv.location}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {publicSafety.length > 0 && (
                <div className="spotlight-card">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <h3 className="text-lg font-heading font-semibold text-primary m-0 inline-flex items-center gap-2.5">
                      <span className="icon-badge" aria-hidden="true">
                        <LuShieldCheck />
                      </span>
                      <span>{t.sections.publicSafety}</span>
                    </h3>
                    <Link href={`/${locale}/administration#safety-heading`} className="text-xs font-semibold text-primary hover:underline">
                      {t.actions.viewAll}
                    </Link>
                  </div>
                  <div className="space-y-3">
                    {publicSafety.slice(0, 3).map((item) => (
                      <div key={item.id} className="guide-row guide-row--split">
                        <div>
                          <p className="guide-row__title">{item.label}</p>
                          <p className="guide-row__meta">{item.availability}</p>
                        </div>
                        <span className="guide-row__badge">
                          <LuPhoneCall aria-hidden="true" />
                          <span>{item.number}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export function localizeHomeHref(locale: Locale, href: string) {
  const segments = href.split("/").filter(Boolean);
  if (segments.length > 0 && isValidLocale(segments[0])) {
    segments.shift();
  }
  return `/${locale}${segments.length > 0 ? `/${segments.join("/")}` : ""}`;
}

export function HomeClosingSections({
  locale,
  data,
  t,
}: HomeClosingSectionsProps) {
  return (
    <>
      <section className="home-faq section" aria-labelledby="faq-heading">
        <div className="container">
          <div className="home-faq__heading home-section-heading home-section-heading--center">
            <p className="home-eyebrow">{t.homeSections.faqEyebrow}</p>
            <h2 id="faq-heading">{t.homeSections.faqTitle}</h2>
            <p>{t.homeSections.faqDescription}</p>
          </div>
          <div className="home-faq__items">
            <Accordion
              items={data.faqs.map((faq, idx) => ({
                id: `faq-${idx}`,
                title: faq.question,
                content: <p className="m-0">{faq.answer}</p>,
              }))}
              defaultOpenId="faq-0"
            />
          </div>
        </div>
      </section>

      <section className="home-cta section" aria-labelledby="closing-heading">
        <div className="home-cta__rings" aria-hidden="true" />
        <div className="container home-cta__inner">
          <h2 id="closing-heading">{data.closingCta.title}</h2>
          <p>{data.closingCta.description}</p>
          <div className="home-cta__actions">
            <Link
              href={localizeHomeHref(locale, "/invest")}
              className="home-cta__button"
            >
              <span>{t.nav.invest}</span>
              <LuArrowRight aria-hidden="true" />
            </Link>
            <Link
              href={localizeHomeHref(locale, data.closingCta.link.href)}
              className="home-cta__button home-cta__button--secondary"
            >
              <span>{data.closingCta.link.label}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
