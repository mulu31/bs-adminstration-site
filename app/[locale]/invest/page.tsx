import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  LuBuilding2,
  LuCheck,
  LuClock,
  LuMail,
  LuMapPin,
  LuPlane,
  LuShieldCheck,
  LuTrainFront,
  LuWifi,
} from "react-icons/lu";
import { isValidLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";
import { buildPageMetadata } from "@/lib/metadata";
import { getInvestData } from "@/lib/invest-data";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { BackToTop } from "@/components/shared/BackToTop";
import { SectionSeparator } from "@/components/shared/SectionSeparator";
import { PageHero } from "@/components/shared/PageHero";
import { JumpNav } from "@/components/shared/JumpNav";
import { Timeline } from "@/components/ui/Timeline";
import { PartnersSection, StatsSection } from "@/components/sections/SharedSections";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const t = await getTranslations(locale);

  return buildPageMetadata({
    locale,
    path: "invest",
    title: t.meta.pages.invest.title,
    description: t.meta.pages.invest.description,
    t,
  });
}

export default async function InvestPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const [t, data] = await Promise.all([
    getTranslations(locale),
    getInvestData(locale),
  ]);

  const breadcrumbItems = [
    { label: t.ui.home, href: `/${locale}` },
    { label: t.nav.invest },
  ];

  const jumpItems = [
    { id: "advantages-heading", label: t.sections.businessEnvironment },
    { id: "connectivity-heading", label: t.sections.connectivity },
    { id: "sectors-heading", label: t.sections.investmentOpportunities },
    { id: "facilitation-heading", label: t.ui.keyFunctions },
  ];

  const advantageIcons = [LuMapPin, LuWifi, LuShieldCheck, LuBuilding2];
  const connectivityIcons = [LuMapPin, LuTrainFront, LuPlane, LuBuilding2];

  return (
    <>
      <Header pathname={`/${locale}/invest`} />
      <main id="main-content" className="flex-1">
        <Breadcrumbs items={breadcrumbItems} label={t.ui.breadcrumb} />

        <PageHero
          eyebrow={t.nav.invest}
          title={data.hero.title}
          description={data.hero.description}
          image={data.hero.image}
          imageAlt={data.hero.imageAlt}
        />

        <JumpNav label={t.ui.onThisPage} items={jumpItems} />

        {/* Strategic Advantages */}
        <section className="section" aria-labelledby="advantages-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.sections.businessEnvironment}</span>
              <h2 id="advantages-heading" className="section-title">
                {data.advantages.title}
              </h2>
              <p className="section-description">{data.advantages.description}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.advantages.items.map((item, idx) => {
                const Icon = advantageIcons[idx % advantageIcons.length] ?? LuMapPin;
                return (
                  <article key={item.id} className="card p-6 interactive-tile">
                    <div className="flex items-center justify-between mb-4">
                      <span className="icon-badge" aria-hidden="true">
                        <Icon />
                      </span>
                      {item.metric && (
                        <span className="text-sm font-bold text-primary px-2.5 py-1 bg-surface border border-border rounded-sm">
                          {item.metric}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-heading font-semibold text-primary mb-2">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary text-sm m-0">{item.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <SectionSeparator variant="accent" />

        {/* Multimodal Connectivity */}
        <section className="section bg-surface" aria-labelledby="connectivity-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.sections.connectivity}</span>
              <h2 id="connectivity-heading" className="section-title">
                {data.connectivity.title}
              </h2>
              <p className="section-description">{data.connectivity.description}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.connectivity.nodes.map((node, idx) => {
                const Icon = connectivityIcons[idx % connectivityIcons.length] ?? LuTrainFront;
                return (
                  <article key={node.id} className="card p-6 interactive-tile">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="icon-badge" aria-hidden="true">
                        <Icon />
                      </span>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                          {node.type}
                        </span>
                        <h3 className="text-lg font-heading font-semibold text-primary m-0">
                          {node.name}
                        </h3>
                      </div>
                    </div>
                    <p className="text-text-secondary m-0">{node.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <SectionSeparator variant="default" />

        {/* Priority Investment Sectors */}
        <section className="section" aria-labelledby="sectors-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.sections.investmentOpportunities}</span>
              <h2 id="sectors-heading" className="section-title">
                {t.sections.investmentOpportunities}
              </h2>
              <p className="section-description">{t.ui.investmentDescription}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.sectors.map((sector) => (
                <article key={sector.sector} className="card p-6">
                  <h3 className="text-xl font-heading font-semibold text-primary mb-2">
                    {sector.sector}
                  </h3>
                  <p className="text-text-secondary mb-4">{sector.description}</p>
                  {sector.details && sector.details.length > 0 && (
                    <ul className="space-y-2" role="list">
                      {sector.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-sm text-text-secondary"
                        >
                          <LuCheck
                            className="w-4 h-4 icon-interactive flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <SectionSeparator variant="accent" />

        {/* One-Stop Facilitation */}
        <section className="section bg-surface" aria-labelledby="facilitation-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.ui.keyFunctions}</span>
              <h2 id="facilitation-heading" className="section-title">
                {data.facilitation.title}
              </h2>
              <p className="section-description">{data.facilitation.description}</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-2">
                <Timeline
                  items={data.facilitation.steps.map((step, idx) => ({
                    id: `step-${idx}`,
                    title: step.title,
                    description: step.description,
                  }))}
                />
              </div>
              <aside className="card p-6 space-y-4">
                <h3 className="text-lg font-heading font-semibold text-primary m-0">
                  {data.facilitation.officeContact.office}
                </h3>
                <div className="space-y-3 text-sm text-text-secondary">
                  <p className="flex items-start gap-2.5 m-0">
                    <LuMapPin className="w-4 h-4 icon-interactive flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{data.facilitation.officeContact.location}</span>
                  </p>
                  <p className="flex items-start gap-2.5 m-0">
                    <LuClock className="w-4 h-4 icon-interactive flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{data.facilitation.officeContact.hours}</span>
                  </p>
                  <p className="flex items-start gap-2.5 m-0">
                    <LuMail className="w-4 h-4 icon-interactive flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <a
                      href={`mailto:${data.facilitation.officeContact.email}`}
                      className="text-primary hover:underline"
                    >
                      {data.facilitation.officeContact.email}
                    </a>
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <SectionSeparator variant="default" />

        <StatsSection
          stats={data.stats}
          t={t}
          title={t.ui.keyStatistics}
          description={t.ui.discoverStatsDescription}
        />
        <SectionSeparator variant="accent" />
        <PartnersSection partners={data.partners} t={t} />
      </main>
      <Footer locale={locale} t={t} />
      <BackToTop threshold={300} />
    </>
  );
}
