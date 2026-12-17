"use client";

import { useRef } from "react";
import {
  LuChevronLeft,
  LuChevronRight,
  LuDroplets,
  LuGraduationCap,
  LuHospital,
  LuHotel,
  LuMapPin,
  LuMountain,
  LuRuler,
  LuTrainFront,
  LuUsers,
} from "react-icons/lu";
import type { StatItem } from "@/types/content";

interface GlanceStripProps {
  stats: StatItem[];
  eyebrow: string;
  title: string;
  previousLabel: string;
  nextLabel: string;
}

const statisticIcons = [
  LuUsers,
  LuRuler,
  LuMountain,
  LuDroplets,
  LuMapPin,
  LuHospital,
  LuGraduationCap,
  LuHotel,
  LuTrainFront,
];

export function GlanceStrip({
  stats,
  eyebrow,
  title,
  previousLabel,
  nextLabel,
}: GlanceStripProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, el.clientWidth * 0.6);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <section className="home-stats section" aria-labelledby="glance-heading">
      <div className="container">
        <div className="home-stats__header">
          <div className="section-header text-center mx-auto mb-0">
            <span className="section-eyebrow">{eyebrow}</span>
            <h2 id="glance-heading" className="section-title">
              {title}
            </h2>
          </div>
          <div className="home-stats__controls">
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
        </div>

        <div className="home-stats__track" ref={trackRef}>
          {stats.map((stat, index) => {
            const Icon = statisticIcons[index % statisticIcons.length] ?? LuUsers;
            return (
              <div className="home-stat interactive-tile" key={stat.label}>
                <span className="icon-badge mb-2" aria-hidden="true">
                  <Icon />
                </span>
                <strong>
                  {stat.value}
                  {stat.unit && <small>{stat.unit}</small>}
                </strong>
                <span>{stat.label}</span>
                {stat.source && (
                  <small className="home-stat__source">{stat.source}</small>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
