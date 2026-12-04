import Image from "next/image";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <div className="container">
        <div className="page-hero__grid">
          <div>
            <span className="section-eyebrow">{eyebrow}</span>
            <h1
              id="page-title"
              className="font-heading font-bold text-primary mb-4"
            >
              {title}
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl leading-relaxed">
              {description}
            </p>
          </div>
          <div className="page-hero__media">
            <Image
              src={image}
              alt={imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1023px) 100vw, 45vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
