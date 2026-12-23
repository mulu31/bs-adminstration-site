import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { LuCheck } from "react-icons/lu";
import { isValidLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";
import { buildPageMetadata } from "@/lib/metadata";
import { getAboutData } from "@/lib/about-data";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { BackToTop } from "@/components/shared/BackToTop";
import { SectionSeparator } from "@/components/shared/SectionSeparator";
import { PageHero } from "@/components/shared/PageHero";
import { JumpNav } from "@/components/shared/JumpNav";
import { Timeline } from "@/components/ui/Timeline";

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
    path: "about",
    title: t.meta.pages.about.title,
    description: t.meta.pages.about.description,
    t,
  });
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const [t, data] = await Promise.all([
    getTranslations(locale),
    getAboutData(locale),
  ]);

  const breadcrumbItems = [
    { label: t.ui.home, href: `/${locale}` },
    { label: t.nav.about },
  ];

  const jumpItems = [
    { id: "overview-heading", label: t.sections.cityOverview },
    { id: "history-heading", label: t.sections.history },
    { id: "geography-heading", label: t.sections.geography },
    { id: "culture-heading", label: t.sections.peopleCulture },
    { id: "location-heading", label: t.sections.location },
  ];

  return (
    <>
      <Header pathname={`/${locale}/about`} />
      <main id="main-content" className="flex-1">
        <div className="container py-4">
          <Breadcrumbs items={breadcrumbItems} label={t.ui.breadcrumb} />
        </div>

        <PageHero
          eyebrow={t.ui.overview}
          title={data.hero.title}
          description={data.hero.description}
          image={data.hero.image}
          imageAlt={data.hero.imageAlt}
        />

        <JumpNav label={t.ui.onThisPage} items={jumpItems} />

        {/* City Overview & Identity */}
        <section className="section" aria-labelledby="overview-heading">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="section-header text-left max-w-none">
                  <span className="section-eyebrow">{t.sections.cityOverview}</span>
                  <h2 id="overview-heading" className="section-title">{data.overview.title}</h2>
                  <p className="section-description">{data.overview.description}</p>
                </div>
                <ul className="space-y-3 mt-6" role="list">
                  {[...data.overview.highlights, ...data.cityIdentity.pillars].map((highlight) => (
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

        {/* History */}
        <section className="section bg-surface" aria-labelledby="history-heading">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative aspect-video rounded overflow-hidden">
                <Image
                  src={data.history.image}
                  alt={data.history.imageAlt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
              <div>
                <div className="section-header text-left max-w-none">
                  <span className="section-eyebrow">{t.sections.history}</span>
                  <h2 id="history-heading" className="section-title">{data.history.title}</h2>
                </div>
                <Timeline
                  items={data.history.sections.map((section, idx) => ({
                    id: `history-${idx}`,
                    title: section.title,
                    description: section.content,
                  }))}
                />
              </div>
            </div>
          </div>
        </section>

        <SectionSeparator variant="accent" />

        {/* Geography & Environment */}
        <section className="section" aria-labelledby="geography-heading">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="section-header text-left max-w-none">
                  <span className="section-eyebrow">{t.sections.geography}</span>
                  <h2 id="geography-heading" className="section-title">{data.geography.title}</h2>
                  <p className="section-description">{data.geography.description}</p>
                </div>
                <div className="space-y-6 mt-6">
                  {data.geography.features.map((feature) => (
                    <div key={feature.title}>
                      <h3 className="text-lg font-heading font-semibold text-primary mb-2">{feature.title}</h3>
                      <p className="text-text-secondary">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-heading font-semibold text-primary mb-4">{t.ui.craterLakes}</h3>
                <div className="data-table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th scope="col">{t.ui.craterLakes}</th>
                        <th scope="col">{t.sections.geography}</th>
                        <th scope="col">{t.ui.keyFigures}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.geography.lakes.map((lake) => (
                        <tr key={lake.name}>
                          <td className="font-medium text-text">{lake.name}</td>
                          <td>{lake.type}</td>
                          <td className="whitespace-nowrap">{lake.area}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SectionSeparator variant="default" />

        {/* People & Culture */}
        <section className="section bg-surface" aria-labelledby="culture-heading">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative aspect-video rounded overflow-hidden">
                <Image
                  src={data.peopleCulture.image}
                  alt={data.peopleCulture.imageAlt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
              <div>
                <div className="section-header text-left max-w-none">
                  <span className="section-eyebrow">{t.sections.peopleCulture}</span>
                  <h2 id="culture-heading" className="section-title">{data.peopleCulture.title}</h2>
                  <p className="section-description">{data.peopleCulture.description}</p>
                </div>
                <div className="space-y-6 mt-6">
                  {data.peopleCulture.aspects.map((aspect) => (
                    <div key={aspect.title}>
                      <h3 className="text-lg font-heading font-semibold text-primary mb-2">{aspect.title}</h3>
                      <p className="text-text-secondary">{aspect.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <SectionSeparator variant="default" />

        {/* Strategic Location & Connectivity */}
        <section className="section bg-surface" aria-labelledby="location-heading">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="section-header text-left max-w-none">
                  <span className="section-eyebrow">{t.sections.location}</span>
                  <h2 id="location-heading" className="section-title">{data.location.title}</h2>
                  <p className="section-description">{data.location.description}</p>
                </div>
                <div className="space-y-4 mt-6">
                  <dl className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-text-muted">{t.ui.latitude}</dt>
                      <dd className="font-medium">{data.location.coordinates.latitude}</dd>
                    </div>
                    <div>
                      <dt className="text-text-muted">{t.ui.longitude}</dt>
                      <dd className="font-medium">{data.location.coordinates.longitude}</dd>
                    </div>
                  </dl>
                  <h3 className="text-lg font-heading font-semibold text-primary mt-4 mb-2">{t.ui.distances}</h3>
                  <div className="data-table-wrap">
                    <table className="data-table">
                      <tbody>
                        {data.location.distances.map((dist) => (
                          <tr key={dist.from}>
                            <td className="font-medium text-text">{dist.from}</td>
                            <td className="font-medium text-primary whitespace-nowrap">{dist.distance}</td>
                            <td className="text-right text-text-muted whitespace-nowrap">{dist.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className="relative aspect-video rounded overflow-hidden">
                <Image
                  src={data.location.staticMapImage}
                  alt={data.location.staticMapAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} t={t} />
      <BackToTop threshold={300} />
    </>
  );
}
