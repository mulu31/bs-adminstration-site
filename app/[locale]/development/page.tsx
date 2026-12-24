import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { LuCheck } from "react-icons/lu";
import { isValidLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";
import { buildPageMetadata } from "@/lib/metadata";
import { getDevelopmentData } from "@/lib/development-data";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { BackToTop } from "@/components/shared/BackToTop";
import { SectionSeparator } from "@/components/shared/SectionSeparator";
import { PageHero } from "@/components/shared/PageHero";
import { JumpNav } from "@/components/shared/JumpNav";
import { Timeline } from "@/components/ui/Timeline";
import { PartnersSection } from "@/components/sections/SharedSections";
import { ContentExplorer } from "@/components/sections/ContentExplorer";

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
    path: "development",
    title: t.meta.pages.development.title,
    description: t.meta.pages.development.description,
    t,
  });
}

export default async function DevelopmentPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const [t, data] = await Promise.all([
    getTranslations(locale),
    getDevelopmentData(locale),
  ]);

  const breadcrumbItems = [
    { label: t.ui.home, href: `/${locale}` },
    { label: t.nav.development },
  ];

  const jumpItems = [
    { id: "overview-heading", label: t.ui.overview },
    { id: "areas-heading", label: t.sections.developmentAreas },
    { id: "projects-heading", label: t.sections.featuredProjects },
    { id: "achievements-heading", label: t.sections.achievements },
    { id: "future-heading", label: t.sections.futureDirection },
  ];

  return (
    <>
      <Header pathname={`/${locale}/development`} />
      <main id="main-content" className="flex-1">
        <div className="container py-4">
          <Breadcrumbs items={breadcrumbItems} label={t.ui.breadcrumb} />
        </div>

        <PageHero
          eyebrow={t.nav.development}
          title={data.hero.title}
          description={data.hero.description}
          image={data.hero.image}
          imageAlt={data.hero.imageAlt}
        />

        <JumpNav label={t.ui.onThisPage} items={jumpItems} />

        {/* Development Overview */}
        <section className="section" aria-labelledby="overview-heading">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="section-header text-left max-w-none">
                  <span className="section-eyebrow">{t.ui.overview}</span>
                  <h2 id="overview-heading" className="section-title">{data.overview.title}</h2>
                  <p className="section-description">{data.overview.description}</p>
                </div>
                <h3 className="text-xl font-heading font-semibold text-primary mt-8 mb-4">{t.ui.strategicContext}</h3>
                <ul className="space-y-3" role="list">
                  {data.overview.strategicContext.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <LuCheck
                        className="w-5 h-5 icon-interactive flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-text-secondary">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative aspect-video rounded overflow-hidden">
                <Image
                  src={data.overview.image}
                  alt={data.overview.imageAlt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <SectionSeparator variant="default" />

        {/* Development Areas */}
        <section className="section bg-surface" aria-labelledby="areas-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.sections.developmentAreas}</span>
              <h2 id="areas-heading" className="section-title">{t.sections.developmentAreas}</h2>
              <p className="section-description">{t.ui.developmentAreasDescription}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.developmentAreas.map((area) => (
                <article key={area.id} className="card">
                  {area.image && (
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={area.image}
                        alt={area.imageAlt || area.title}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-heading font-semibold text-primary mb-2">{area.title}</h3>
                    <p className="text-text-secondary">{area.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SectionSeparator variant="accent" />

        {/* Featured Projects */}
        <section className="section" aria-labelledby="projects-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.sections.featuredProjects}</span>
              <h2 id="projects-heading" className="section-title">{t.sections.featuredProjects}</h2>
              <p className="section-description">{t.ui.featuredProjectsDescription}</p>
            </div>
            <ContentExplorer
              items={data.featuredProjects.map((project) => ({
                id: project.id,
                title: project.title,
                description: project.description,
                image: project.image,
                imageAlt: project.imageAlt,
                badge: t.status[project.status],
                meta: [project.location, project.completionDate && `${t.ui.expectedCompletion}: ${project.completionDate}`]
                  .filter(Boolean)
                  .join(" · "),
              }))}
              labels={{
                search: `${t.ui.search}…`,
                filter: t.ui.filter,
                all: t.ui.all,
                empty: t.ui.noResults,
                grid: t.ui.gridView,
                list: t.ui.listView,
              }}
            />
          </div>
        </section>

        <SectionSeparator variant="default" />

        {/* Achievements */}
        <section className="section bg-surface" aria-labelledby="achievements-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.sections.achievements}</span>
              <h2 id="achievements-heading" className="section-title">{t.ui.keyAchievements}</h2>
              <p className="section-description">{t.ui.achievementsDescription}</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {data.achievements.map((stat) => (
                <div key={`${stat.label}-${stat.value}`} className="stat-item">
                  <div className="stat-value">
                    {stat.value}
                    {stat.unit && <span className="stat-suffix">{stat.unit}</span>}
                  </div>
                  <div className="stat-label">{stat.label}</div>
                  {stat.source && (
                    <p className="text-xs text-text-muted mt-2">{stat.source}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <SectionSeparator variant="accent" />

        {/* Future Direction */}
        <section className="section" aria-labelledby="future-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.sections.futureDirection}</span>
              <h2 id="future-heading" className="section-title">{data.futureDirection.title}</h2>
              <p className="section-description">{data.futureDirection.description}</p>
            </div>
            <Timeline
              items={data.futureDirection.priorities.map((priority, idx) => ({
                id: `priority-${idx}`,
                eyebrow: t.sections.strategicPriorities,
                title: priority.title,
                description: priority.description,
              }))}
            />
            <div className="mt-8 p-6 bg-surface border border-border rounded-sm">
              <p className="text-sm text-text-muted m-0">{data.futureDirection.disclaimer}</p>
            </div>
          </div>
        </section>

        <SectionSeparator variant="default" />
        <PartnersSection partners={data.partnersAndSponsors} t={t} />
      </main>
      <Footer locale={locale} t={t} />
      <BackToTop threshold={300} />
    </>
  );
}
