import Image from "next/image";
import {
  LuBadgeCheck,
  LuExternalLink,
  LuMapPin,
  LuStar,
} from "react-icons/lu";
import type {
  EventItem,
  GalleryImage,
  PartnerOrSponsor,
  ProjectItem,
  StatItem,
  Testimonial,
} from "@/types/content";
import type { Translations } from "@/lib/translations";
import { ContentExplorer } from "@/components/sections/ContentExplorer";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { Carousel } from "@/components/ui/Carousel";

export function StatusBadge({
  status,
  t,
}: {
  status: ProjectItem["status"];
  t: Translations;
}) {
  const statusConfig = {
    planned: {
      bg: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
      label: t.status.planned,
    },
    ongoing: {
      bg: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      label: t.status.ongoing,
    },
    completed: {
      bg: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      label: t.status.completed,
    },
  };
  const config = statusConfig[status] ?? statusConfig.planned;

  return (
    <span className={`text-xs font-medium px-2 py-1 rounded-sm ${config.bg}`}>
      {config.label}
    </span>
  );
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
}

export function TestimonialsSection({
  testimonials,
  t,
}: {
  testimonials: Testimonial[];
  t: Translations;
}) {
  if (!testimonials?.length) return null;

  return (
    <section className="section testimonials" aria-labelledby="testimonials-heading">
      <div className="container">
        <div className="testimonials__header">
          <div>
            <span className="section-eyebrow">
              {t.homeSections.testimonialsEyebrow}
            </span>
            <h2 id="testimonials-heading" className="section-title">
              {t.homeSections.testimonialsTitle}
            </h2>
            <p className="section-description">
              {t.homeSections.testimonialsDescription}
            </p>
          </div>
        </div>

        <Carousel
          label={t.homeSections.testimonialsTitle}
          previousLabel={t.ui.previous}
          nextLabel={t.ui.next}
          items={testimonials.map((testimonial) => {
            const rating = testimonial.rating ?? 5;
            return (
              <figure key={testimonial.id} className="testimonial-card h-full">
                <div className="testimonial-card__avatar">
                  {testimonial.image ? (
                    <Image
                      src={testimonial.image}
                      alt={testimonial.imageAlt || testimonial.author}
                      width={96}
                      height={96}
                      className="object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <span aria-hidden="true">{testimonial.author.charAt(0)}</span>
                  )}
                  <LuBadgeCheck
                    className="testimonial-card__verified icon-interactive"
                    aria-hidden="true"
                  />
                </div>

                <figcaption className="testimonial-card__author">
                  <strong>{testimonial.author}</strong>
                  <span>
                    {testimonial.role}
                    {testimonial.company && ` · ${testimonial.company}`}
                  </span>
                </figcaption>

                <div className="testimonial-card__message">
                  <span
                    className="testimonial-card__stars"
                    aria-label={`${rating} / 5`}
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <LuStar
                        key={index}
                        className={index < rating ? "is-filled" : ""}
                        aria-hidden="true"
                      />
                    ))}
                  </span>
                  <blockquote>&ldquo;{testimonial.quote}&rdquo;</blockquote>
                </div>

                {testimonial.location && (
                  <p className="testimonial-card__location">
                    <LuMapPin className="icon-interactive" aria-hidden="true" />
                    {testimonial.location}
                  </p>
                )}
              </figure>
            );
          })}
        />
      </div>
    </section>
  );
}

export function PartnersSection({
  partners,
  t,
}: {
  partners: PartnerOrSponsor[];
  t: Translations;
}) {
  if (!partners?.length) return null;

  return (
    <section className="partners-band section" aria-labelledby="partners-heading">
      <div className="container">
        <div className="partners-band__heading">
          <span className="partners-band__eyebrow">
            {t.homeSections.partnersEyebrow}
          </span>
          <h2 id="partners-heading">{t.homeSections.partnersTitle}</h2>
          <p>{t.homeSections.partnersDescription}</p>
        </div>

        <div className="partners-band__grid">
          {partners.map((partner) => (
            <article key={partner.id} className="partner-tile">
              <span className="partner-tile__mark" aria-hidden="true">
                {initials(partner.name)}
              </span>
              <div>
                <h3>
                  {partner.website ? (
                    <a
                      href={partner.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5"
                    >
                      <span>{partner.name}</span>
                      <LuExternalLink className="icon-interactive w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    partner.name
                  )}
                </h3>
                <span className="partner-tile__type">
                  {partner.type === "partner"
                    ? t.homeSections.partnerLabel
                    : t.homeSections.sponsorLabel}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EventsSection({
  events,
  t,
}: {
  events: EventItem[];
  t: Translations;
}) {
  if (!events?.length) return null;

  return (
    <section className="section" aria-labelledby="events-heading">
      <div className="container">
        <div className="section-header text-left">
          <span className="section-eyebrow">{t.homeSections.eventsEyebrow}</span>
          <h2 id="events-heading" className="section-title">
            {t.homeSections.eventsTitle}
          </h2>
          <p className="section-description">
            {t.homeSections.eventsDescription}
          </p>
        </div>
        <ContentExplorer
          items={events.map((event) => ({
            id: event.id,
            title: event.title,
            description: event.description ?? "",
            image: event.image,
            imageAlt: event.imageAlt,
            date: event.date,
            badge: event.location,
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
  );
}

export function GallerySection({
  images,
  t,
}: {
  images: GalleryImage[];
  t: Translations;
}) {
  if (!images?.length) return null;

  return (
    <section className="section bg-surface" aria-labelledby="gallery-heading">
      <div className="container">
        <div className="gallery-header">
          <div>
            <span className="section-eyebrow">{t.sections.gallery}</span>
            <h2 id="gallery-heading" className="section-title">
              {t.homeSections.galleryTitle}
            </h2>
            <p className="section-description">
              {t.homeSections.galleryDescription}
            </p>
          </div>
        </div>
        <GalleryGrid
          images={images}
          labels={{
            search: `${t.ui.search}…`,
            empty: t.ui.noResults,
          }}
        />
      </div>
    </section>
  );
}

export function StatsSection({
  stats,
  t,
  title,
  description,
}: {
  stats: StatItem[];
  t: Translations;
  title: string;
  description: string;
}) {
  if (!stats?.length) return null;

  return (
    <section className="section bg-surface" aria-labelledby="stats-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.ui.keyFigures}</span>
          <h2 id="stats-heading" className="section-title">
            {title}
          </h2>
          <p className="section-description">{description}</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={`${stat.label}-${stat.value}`}
              className="stat-item card p-6 text-center"
            >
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
  );
}
