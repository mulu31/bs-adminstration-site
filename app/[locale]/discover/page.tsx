import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { LuCheck } from "react-icons/lu";
import { isValidLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";
import { buildPageMetadata } from "@/lib/metadata";
import { getDiscoverData } from "@/lib/discover-data";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { BackToTop } from "@/components/shared/BackToTop";
import { SectionSeparator } from "@/components/shared/SectionSeparator";
import { PageHero } from "@/components/shared/PageHero";
import { JumpNav } from "@/components/shared/JumpNav";
import {
  EventsSection,
  GallerySection,
  TestimonialsSection,
} from "@/components/sections/SharedSections";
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
    path: "discover",
    title: t.meta.pages.discover.title,
    description: t.meta.pages.discover.description,
    t,
  });
}

export default async function DiscoverPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const [t, data] = await Promise.all([
    getTranslations(locale),
    getDiscoverData(locale),
  ]);

  const breadcrumbItems = [
    { label: t.ui.home, href: `/${locale}` },
    { label: t.nav.discover },
  ];

  const jumpItems = [
    { id: "intro-heading", label: t.ui.introduction },
    { id: "tourism-heading", label: t.sections.tourismDestinations },
    { id: "hospitality-heading", label: t.sections.hospitalityDirectory },
    { id: "culture-heading", label: t.sections.cultureHeritage },
    { id: "investment-heading", label: t.sections.investmentOpportunities },
    { id: "business-heading", label: t.sections.businessEnvironment },
  ];

  return (
    <>
      <Header pathname={`/${locale}/discover`} />
      <main id="main-content" className="flex-1">
        <div className="container py-4">
          <Breadcrumbs items={breadcrumbItems} label={t.ui.breadcrumb} />
        </div>

        <PageHero
          eyebrow={t.nav.discover}
          title={data.hero.title}
          description={data.hero.description}
          image={data.hero.image}
          imageAlt={data.hero.imageAlt}
        />

        <JumpNav label={t.ui.onThisPage} items={jumpItems} />

        {/* Introduction */}
        <section className="section" aria-labelledby="intro-heading">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="section-header text-left max-w-none">
                  <span className="section-eyebrow">{t.ui.introduction}</span>
                  <h2 id="intro-heading" className="section-title">{data.introduction.title}</h2>
                  <p className="section-description">{data.introduction.description}</p>
                </div>
                <ul className="space-y-3 mt-6" role="list">
                  {data.introduction.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3">
                      <LuCheck
                        className="w-5 h-5 icon-interactive flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-text-secondary">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative aspect-video rounded overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200&q=80"
                  alt={data.hero.imageAlt}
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

        {/* Tourism Destinations */}
        <section className="section bg-surface" aria-labelledby="tourism-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.sections.tourismDestinations}</span>
              <h2 id="tourism-heading" className="section-title">{t.sections.tourismDestinations}</h2>
              <p className="section-description">{t.ui.tourismDescription}</p>
            </div>
            <ContentExplorer
              items={data.tourismDestinations.map((dest) => ({
                id: dest.id,
                title: dest.name,
                description: dest.description,
                image: dest.image,
                imageAlt: dest.imageAlt,
                badge: dest.location,
                meta:
                  dest.visitorInfo &&
                  `${t.ui.visitorInfo}: ${dest.visitorInfo}`,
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

        <SectionSeparator variant="accent" />

        {/* Hospitality Directory: Resorts, Hotels & Halls */}
        {data.hospitalityDirectory && data.hospitalityDirectory.length > 0 && (
          <>
            <section className="section" aria-labelledby="hospitality-heading">
              <div className="container">
                <div className="section-header">
                  <span className="section-eyebrow">{t.sections.hospitalityDirectory}</span>
                  <h2 id="hospitality-heading" className="section-title">
                    {t.sections.hospitalityDirectory}
                  </h2>
                  <p className="section-description">{t.ui.tourismDescription}</p>
                </div>
                <ContentExplorer
                  items={data.hospitalityDirectory.map((item) => ({
                    id: item.id,
                    title: item.name,
                    description: item.description,
                    image: item.image,
                    imageAlt: item.imageAlt,
                    badge: item.category,
                    meta: [item.location, item.highlights?.join(" · ")]
                      .filter(Boolean)
                      .join(" — "),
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
          </>
        )}

        {/* Culture & Heritage */}
        <section className="section" aria-labelledby="culture-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.sections.cultureHeritage}</span>
              <h2 id="culture-heading" className="section-title">{t.sections.cultureHeritage}</h2>
              <p className="section-description">{t.ui.cultureDescription}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.cultureHeritage.aspects.map((aspect) => (
                <article key={aspect.title} className="card">
                  {aspect.image && (
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={aspect.image}
                        alt={aspect.imageAlt || aspect.title}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-heading font-semibold text-primary mb-2">{aspect.title}</h3>
                    <p className="text-text-secondary">{aspect.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SectionSeparator variant="default" />

        {/* Irreechaa & Cultural Calendar */}
        <EventsSection events={data.upcomingEvents} t={t} />

        <SectionSeparator variant="default" />

        {/* Investment Opportunities */}
        <section className="section bg-surface" aria-labelledby="investment-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.sections.investmentOpportunities}</span>
              <h2 id="investment-heading" className="section-title">{t.sections.investmentOpportunities}</h2>
              <p className="section-description">{t.ui.investmentDescription}</p>
            </div>
            <div className="space-y-6">
              {data.investmentOpportunities.map((sector) => (
                <article key={sector.sector} className="card p-6">
                  <h3 className="text-xl font-heading font-semibold text-primary mb-2">{sector.sector}</h3>
                  <p className="text-text-secondary mb-4">{sector.description}</p>
                  {sector.details && sector.details.length > 0 && (
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2" role="list">
                      {sector.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2 text-sm text-text-secondary">
                          <LuCheck className="w-4 h-4 icon-interactive flex-shrink-0 mt-0.5" aria-hidden="true" />
                          {detail}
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

        {/* Business Environment */}
        <section className="section" aria-labelledby="business-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.sections.businessEnvironment}</span>
              <h2 id="business-heading" className="section-title">{t.sections.businessEnvironment}</h2>
              <p className="section-description">{t.ui.businessDescription}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.businessEnvironment.factors.map((factor) => (
                <article key={factor.title} className="card p-6">
                  <h3 className="text-lg font-heading font-semibold text-primary mb-2">{factor.title}</h3>
                  <p className="text-text-secondary">{factor.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SectionSeparator variant="accent" />

        <TestimonialsSection testimonials={data.testimonials} t={t} />
        <SectionSeparator variant="default" />
        <GallerySection images={data.gallery} t={t} />
      </main>
      <Footer locale={locale} t={t} />
      <BackToTop threshold={300} />
    </>
  );
}
