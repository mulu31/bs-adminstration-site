import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { LuArrowRight, LuCompass, LuTrendingUp } from "react-icons/lu";
import { isValidLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";
import { buildPageMetadata } from "@/lib/metadata";
import { getHomeData } from "@/lib/home-data";
import { getAdministrationData } from "@/lib/administration-data";
import { homeHeroMedia } from "@/data/site/hero-media";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VideoHero } from "@/components/sections/VideoHero";
import {
  HomeClosingSections,
  HomeIntroSections,
} from "@/components/sections/HomeSections";
import {
  EventsSection,
  GallerySection,
  StatusBadge,
  TestimonialsSection,
} from "@/components/sections/SharedSections";
import { SectionSeparator } from "@/components/shared/SectionSeparator";
import { BackToTop } from "@/components/shared/BackToTop";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const t = await getTranslations(locale);
  const metadata = buildPageMetadata({
    locale,
    path: "",
    title: t.meta.siteName,
    description: t.meta.defaultDescription,
    t,
  });

  return { ...metadata, title: { absolute: t.meta.siteName } };
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const [t, data, administrationData] = await Promise.all([
    getTranslations(locale),
    getHomeData(locale),
    getAdministrationData(locale),
  ]);
  const featuredTour = data.tour360[0];

  return (
    <>
      <Header pathname={`/${locale}`} />
      <main id="main-content" className="flex-1">
        {/* Video Hero Section */}
        <VideoHero
          videos={homeHeroMedia.videos}
          posters={homeHeroMedia.posters}
          overlay
          overlayClassName="video-hero__overlay--cinematic"
        >
          <div className="video-hero__copy">
            <p className="video-hero__eyebrow">
              <span>{t.meta.siteName}</span>
            </p>
            <h1 id="hero-heading" className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4 animate-fade-in">
              {data.hero.headline}
            </h1>
            <p className="text-sm md:text-base mb-6 max-w-xl mx-auto animate-slide-up" style={{ animationDelay: "100ms" }}>
              {data.hero.description}
            </p>
            <div className="video-hero__actions">
              <a
                href={`/${locale}/discover`}
                className="hero-button hero-button--primary"
              >
                <LuCompass className="hero-button__lead" aria-hidden="true" />
                <span>{t.actions.explore}</span>
                <LuArrowRight className="hero-button__trail" aria-hidden="true" />
              </a>
              <a
                href={`/${locale}/invest`}
                className="hero-button hero-button--secondary"
              >
                <LuTrendingUp className="hero-button__lead" aria-hidden="true" />
                <span>{t.nav.invest}</span>
                <LuArrowRight className="hero-button__trail" aria-hidden="true" />
              </a>
            </div>
          </div>
        </VideoHero>

        <HomeIntroSections
          locale={locale}
          data={data}
          leadership={administrationData.leadership}
          publicServices={administrationData.publicServices ?? []}
          publicSafety={administrationData.publicSafety ?? []}
          t={t}
        />

        <SectionSeparator variant="default" />

        {/* Development Highlights */}
        <section className="section bg-surface" aria-labelledby="dev-highlights-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.sections.developmentHighlights}</span>
              <h2 id="dev-highlights-heading" className="section-title">{t.sections.developmentHighlights}</h2>
              <p className="section-description">{t.homeSections.developmentDescription}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.developmentHighlights.map((project) => (
                <article key={project.id} className="card">
                  {project.image && (
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-medium text-secondary px-2 py-1 rounded-sm bg-surface border border-border-light">
                        {project.category}
                      </span>
                      <StatusBadge status={project.status} t={t} />
                    </div>
                    <h3 className="text-lg font-heading font-semibold text-primary mb-2">{project.title}</h3>
                    <p className="text-text-secondary mb-4">{project.description}</p>
                    <a
                      href={`/${locale}/development`}
                      className="text-primary font-medium hover:underline inline-flex items-center gap-1.5"
                    >
                      <span>{t.actions.readMore}</span>
                      <LuArrowRight className="icon-interactive w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <div className="text-center mt-8">
              <a href={`/${locale}/development`} className="btn btn-outline">
                {t.actions.viewAll} {t.sections.developmentHighlights}
              </a>
            </div>
          </div>
        </section>

        <SectionSeparator variant="default" />

        <TestimonialsSection testimonials={data.testimonials} t={t} />
        <SectionSeparator variant="accent" />

        <EventsSection events={data.upcomingEvents} t={t} />
        <SectionSeparator variant="default" />

        {/* Virtual tour */}
        {featuredTour && (
          <>
            <section className="home-tour section" aria-labelledby="tour-heading">
              <div className="container home-tour-section">
                <div className="home-tour-section__copy">
                  <div className="home-section-heading">
                    <p className="home-eyebrow">{t.homeSections.tourEyebrow}</p>
                    <h2 id="tour-heading">{t.homeSections.tourTitle}</h2>
                    <p>{t.homeSections.tourDescription}</p>
                  </div>
                  <div className="home-tour-section__list">
                    {data.tour360.map((tour) => (
                      <article key={tour.id} className="home-tour-card">
                        <h3>{tour.title}</h3>
                        {tour.description && <p>{tour.description}</p>}
                      </article>
                    ))}
                  </div>
                </div>
                <div className="home-tour-section__video">
                  <video
                    controls
                    preload="none"
                    poster={homeHeroMedia.virtualTour.poster}
                    aria-label={featuredTour.title}
                  >
                    <source src={homeHeroMedia.virtualTour.video} type="video/mp4" />
                  </video>
                </div>
              </div>
            </section>

            <SectionSeparator variant="default" />
          </>
        )}

        <GallerySection images={data.gallery} t={t} />
        <SectionSeparator variant="accent" />

        <HomeClosingSections locale={locale} data={data} t={t} />
      </main>
      <Footer locale={locale} t={t} />
      <BackToTop threshold={300} />
    </>
  );
}
