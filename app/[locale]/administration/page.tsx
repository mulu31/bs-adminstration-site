import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { LuBuilding2, LuCheck, LuClock, LuCompass, LuEye, LuGitBranch, LuMapPin, LuPhoneCall, LuShieldCheck } from "react-icons/lu";
import { isValidLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";
import { buildPageMetadata } from "@/lib/metadata";
import { getAdministrationData } from "@/lib/administration-data";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { BackToTop } from "@/components/shared/BackToTop";
import { SectionSeparator } from "@/components/shared/SectionSeparator";
import { PageHero } from "@/components/shared/PageHero";
import { JumpNav } from "@/components/shared/JumpNav";
import { Accordion } from "@/components/ui/Accordion";
import type { OrganizationUnit } from "@/types/content";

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
    path: "administration",
    title: t.meta.pages.administration.title,
    description: t.meta.pages.administration.description,
    t,
  });
}

function OrganizationTree({
  units,
  depth = 0,
}: {
  units: OrganizationUnit[];
  depth?: number;
}) {
  if (depth > 2) return null;

  return (
    <ul
      className={`space-y-2 ${depth > 0 ? "ml-6 border-l-2 border-border pl-4" : ""}`}
      role="list"
    >
      {units.map((unit) => (
        <li key={`${unit.name}-${depth}`}>
          <div className="flex items-start gap-3">
            {depth > 0 && (
              <LuGitBranch
                className="w-4 h-4 icon-interactive flex-shrink-0 mt-1"
                aria-hidden="true"
              />
            )}
            <div>
              <h4 className="font-semibold text-text">{unit.name}</h4>
              {unit.description && (
                <p className="text-sm text-text-secondary mt-0.5">{unit.description}</p>
              )}
            </div>
          </div>
          {unit.children && unit.children.length > 0 && (
            <OrganizationTree units={unit.children} depth={depth + 1} />
          )}
        </li>
      ))}
    </ul>
  );
}

export default async function AdminPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const [t, data] = await Promise.all([
    getTranslations(locale),
    getAdministrationData(locale),
  ]);

  const breadcrumbItems = [
    { label: t.ui.home, href: `/${locale}` },
    { label: t.nav.administration },
  ];

  const jumpItems = [
    { id: "leadership-heading", label: t.sections.leadership },
    { id: "vision-heading", label: t.sections.visionMission },
    { id: "structure-heading", label: t.ui.organizationalStructure },
    { id: "services-heading", label: t.sections.publicServices },
    { id: "safety-heading", label: t.sections.publicSafety },
    { id: "responsibilities-heading", label: t.sections.responsibilities },
  ];

  return (
    <>
      <Header pathname={`/${locale}/administration`} />
      <main id="main-content" className="flex-1">
        <div className="container py-4">
          <Breadcrumbs items={breadcrumbItems} label={t.ui.breadcrumb} />
        </div>

        <PageHero
          eyebrow={t.sections.leadership}
          title={data.hero.title}
          description={data.hero.description}
          image={data.hero.image}
          imageAlt={data.hero.imageAlt}
        />

        <JumpNav label={t.ui.onThisPage} items={jumpItems} />

        {/* Leadership & Mayor's Message */}
        <section className="section bg-surface" aria-labelledby="leadership-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.sections.leadership}</span>
              <h2 id="leadership-heading" className="section-title">{t.ui.executiveLeadership}</h2>
              <p className="section-description">{t.ui.executiveLeadershipDescription}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {data.leadership.map((leader) => (
                <article key={`${leader.name}-${leader.title}`} className="card">
                  {leader.image && (
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={leader.image}
                        alt={leader.imageAlt || leader.name}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 639px) 100vw, 50vw"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-heading font-semibold text-primary mb-1">{leader.name}</h3>
                    <p className="text-primary font-medium mb-4">{leader.title}</p>
                    {leader.bio && <p className="text-text-secondary mb-4">{leader.bio}</p>}
                    {leader.responsibilities && leader.responsibilities.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-text mb-2">{t.ui.keyFunctions}</h4>
                        <ul className="space-y-1" role="list">
                          {leader.responsibilities.map((resp) => (
                            <li key={resp} className="text-sm text-text-secondary flex items-start gap-2">
                              <LuCheck className="w-4 h-4 icon-interactive flex-shrink-0 mt-0.5" aria-hidden="true" />
                              {resp}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SectionSeparator variant="accent" />

        {/* Vision & Mission */}
        <section className="section" aria-labelledby="vision-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.sections.visionMission}</span>
              <h2 id="vision-heading" className="section-title">{t.sections.visionMission}</h2>
              <p className="section-description">{t.ui.visionMissionDescription}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <article className="card p-6 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <span className="icon-badge" aria-hidden="true">
                    <LuEye />
                  </span>
                  <h3 className="text-xl font-heading font-semibold text-primary m-0">{t.ui.vision}</h3>
                </div>
                <p className="text-text-secondary">{data.visionMission.vision}</p>
              </article>
              <article className="card p-6 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <span className="icon-badge" aria-hidden="true">
                    <LuCompass />
                  </span>
                  <h3 className="text-xl font-heading font-semibold text-primary m-0">{t.ui.mission}</h3>
                </div>
                <p className="text-text-secondary">{data.visionMission.mission}</p>
              </article>
            </div>
            {data.visionMission.coreValues && data.visionMission.coreValues.length > 0 && (
              <div className="mt-8">
                <h3 className="text-xl font-heading font-semibold text-primary mb-4">{t.ui.coreValues}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {data.visionMission.coreValues.map((value) => (
                    <div key={value} className="card p-4">
                      <p className="text-text-secondary">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <SectionSeparator variant="accent" />

        {/* Organizational Structure */}
        <section className="section" aria-labelledby="structure-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.ui.organization}</span>
              <h2 id="structure-heading" className="section-title">{t.ui.organizationalStructure}</h2>
              <p className="section-description">{t.ui.organizationalStructureDescription}</p>
            </div>
            <div className="space-y-8">
              {data.organizationalStructure.map((unit) => (
                <div key={unit.name} className="card p-6">
                  <h3 className="text-xl font-heading font-semibold text-primary mb-2">{unit.name}</h3>
                  <p className="text-text-secondary mb-4">{unit.description}</p>
                  {unit.children && unit.children.length > 0 && (
                    <OrganizationTree units={unit.children} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <SectionSeparator variant="default" />

        {/* Institutional Responsibilities */}
        <section className="section bg-surface" aria-labelledby="responsibilities-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.sections.responsibilities}</span>
              <h2 id="responsibilities-heading" className="section-title">{t.sections.responsibilities}</h2>
              <p className="section-description">{t.ui.institutionalResponsibilitiesDescription}</p>
            </div>
            <Accordion
              items={data.responsibilities.map((resp, idx) => ({
                id: `resp-${idx}`,
                title: resp.title,
                content: <p className="m-0">{resp.description}</p>,
              }))}
              defaultOpenId="resp-0"
            />
          </div>
        </section>

        <SectionSeparator variant="accent" />

        {/* Public Services & Municipal Facilities */}
        {data.publicServices && data.publicServices.length > 0 && (
          <>
            <section className="section" aria-labelledby="services-heading">
              <div className="container">
                <div className="section-header">
                  <span className="section-eyebrow">{t.sections.publicServices}</span>
                  <h2 id="services-heading" className="section-title">
                    {t.sections.publicServices}
                  </h2>
                  <p className="section-description">
                    {t.ui.institutionalResponsibilitiesDescription}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {data.publicServices.map((service) => (
                    <article key={service.id} className="card p-6 interactive-tile">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="icon-badge" aria-hidden="true">
                          <LuBuilding2 />
                        </span>
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                            {service.department}
                          </span>
                          <h3 className="text-lg font-heading font-semibold text-primary m-0">
                            {service.title}
                          </h3>
                        </div>
                      </div>
                      <p className="text-text-secondary mb-4">{service.description}</p>
                      <div className="flex flex-wrap gap-4 text-xs text-text-muted pt-3 border-t border-border-light">
                        <span className="inline-flex items-center gap-1.5">
                          <LuMapPin className="icon-interactive" aria-hidden="true" />
                          {service.location}
                        </span>
                        {service.hours && (
                          <span className="inline-flex items-center gap-1.5">
                            <LuClock className="icon-interactive" aria-hidden="true" />
                            {service.hours}
                          </span>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <SectionSeparator variant="default" />
          </>
        )}

        {/* Public Safety & 24/7 Emergency */}
        {data.publicSafety && data.publicSafety.length > 0 && (
          <section className="section bg-surface" aria-labelledby="safety-heading">
            <div className="container">
              <div className="section-header">
                <span className="section-eyebrow">{t.sections.publicSafety}</span>
                <h2 id="safety-heading" className="section-title">
                  {t.sections.publicSafety}
                </h2>
                <p className="section-description">
                  {t.ui.administrationStatsDescription}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {data.publicSafety.map((item) => (
                  <article key={item.id} className="card p-6 interactive-tile">
                    <div className="flex items-center justify-between mb-3">
                      <span className="icon-badge" aria-hidden="true">
                        <LuShieldCheck />
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-1 bg-background border border-border rounded-sm text-primary">
                        {item.availability}
                      </span>
                    </div>
                    <h3 className="text-lg font-heading font-semibold text-primary mb-1">
                      {item.label}
                    </h3>
                    <p className="text-base font-semibold text-secondary inline-flex items-center gap-1.5 mb-2">
                      <LuPhoneCall className="icon-interactive" aria-hidden="true" />
                      <span>{item.number}</span>
                    </p>
                    <p className="text-text-secondary text-sm m-0">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer locale={locale} t={t} />
      <BackToTop threshold={300} />
    </>
  );
}
