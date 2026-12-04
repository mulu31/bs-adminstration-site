"use client";

import { useEffect, useState } from "react";
import { LuArrowUp } from "react-icons/lu";
import { useTranslations } from "@/components/shared/TranslationContext";

interface BackToTopProps {
  threshold?: number;
  className?: string;
}

const RADIUS = 21;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function BackToTop({ threshold = 300, className = "" }: BackToTopProps) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const { t } = useTranslations();

  useEffect(() => {
    const handleScroll = () => {
      const root = document.documentElement;
      const scrollTop = root.scrollTop;
      const scrollable = root.scrollHeight - root.clientHeight;

      setVisible(scrollTop > threshold);
      setProgress(scrollable > 0 ? Math.min(scrollTop / scrollable, 1) : 0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [threshold]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className={`back-to-top-button ${className}`}
      aria-label={t.a11y.backToTop}
      title={t.a11y.backToTop}
      type="button"
    >
      <svg
        className="back-to-top-button__ring"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <circle
          className="back-to-top-button__track"
          cx="24"
          cy="24"
          r={RADIUS}
        />
        <circle
          className="back-to-top-button__value"
          cx="24"
          cy="24"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
      </svg>
      <LuArrowUp className="back-to-top-button__icon" aria-hidden="true" />
    </button>
  );
}
