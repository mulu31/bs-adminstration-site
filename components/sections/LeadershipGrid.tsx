"use client";

import { useRef } from "react";
import Image from "next/image";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import type { LeadershipProfile } from "@/types/content";

interface LeadershipGridProps {
  profiles: LeadershipProfile[];
  previousLabel: string;
  nextLabel: string;
}

export function LeadershipGrid({
  profiles,
  previousLabel,
  nextLabel,
}: LeadershipGridProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".home-leader-card");
    const step = card ? card.offsetWidth + 16 : 300;
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <>
      <div className="home-leadership__track" ref={trackRef}>
        {profiles.slice(0, 4).map((profile) => (
          <article
            className="home-leader-card"
            key={`${profile.name}-${profile.title}`}
          >
            <div className="home-leader-card__portrait">
              {profile.image && (
                <Image
                  src={profile.image}
                  alt={profile.imageAlt || ""}
                  fill
                  sizes="(max-width: 560px) 112px, 144px"
                  className="object-cover"
                  loading="lazy"
                />
              )}
            </div>
            <h3>{profile.name}</h3>
            <p className="home-leader-card__title">{profile.title}</p>
            {profile.bio && (
              <p className="home-leader-card__bio">{profile.bio}</p>
            )}
            <div className="home-leader-card__social">
              <a href="#linkedin" aria-label={`${profile.name} LinkedIn`}>
                <FaLinkedinIn aria-hidden="true" />
              </a>
              <a href="#x" aria-label={`${profile.name} X`}>
                <FaXTwitter aria-hidden="true" />
              </a>
              <a href="#instagram" aria-label={`${profile.name} Instagram`}>
                <FaInstagram aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {profiles.length > 1 && (
        <div className="home-leadership__controls">
          <button
            type="button"
            className="carousel__btn"
            onClick={() => scrollTrack("prev")}
            aria-label={previousLabel}
          >
            <LuChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="carousel__btn"
            onClick={() => scrollTrack("next")}
            aria-label={nextLabel}
          >
            <LuChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}
