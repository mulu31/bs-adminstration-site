"use client";

import { useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

interface CarouselProps {
  items: React.ReactNode[];
  label: string;
  previousLabel: string;
  nextLabel: string;
  multi?: boolean;
}

export function Carousel({
  items,
  label,
  previousLabel,
  nextLabel,
  multi = true,
}: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(0, items.length - 1);

  if (items.length === 0) return null;

  const goTo = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(maxIndex, nextIdx));
    setIndex(clamped);
    const el = trackRef.current;
    if (!el) return;
    const slides = el.querySelectorAll<HTMLElement>(".carousel__slide");
    const target = slides[clamped];
    if (target) {
      el.scrollTo({
        left: target.offsetLeft,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    }
  };

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="carousel__viewport" ref={trackRef}>
        <div className="carousel__track carousel__track--snap">
          {items.map((item, idx) => (
            <div
              key={idx}
              className={`carousel__slide ${multi ? "carousel__slide--multi" : ""}`}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {items.length > 1 && (
        <div className="carousel__controls">
          <div className="carousel__dots">
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className="carousel__dot"
                aria-label={`${idx + 1} / ${items.length}`}
                aria-current={idx === index ? "true" : undefined}
                onClick={() => goTo(idx)}
              />
            ))}
          </div>

          <div className="carousel__buttons">
            <button
              type="button"
              className="carousel__btn"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label={previousLabel}
            >
              <LuChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className="carousel__btn"
              onClick={() => goTo(index + 1)}
              disabled={index >= maxIndex}
              aria-label={nextLabel}
            >
              <LuChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
