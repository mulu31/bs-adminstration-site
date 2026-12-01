import Link from "next/link";
import { BrandMark } from "@/components/layout/BrandMark";

export interface LogoProps {
  className?: string;
  href?: string;
  label?: string;
  subtitle?: string;
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  showName?: boolean;
  onClick?: () => void;
}

export function Logo({
  className = "",
  href = "/",
  label = "Bishoftu",
  subtitle = "CITY ADMINISTRATION",
  tone = "dark",
  size = "md",
  showName = true,
  onClick,
}: LogoProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`site-brand site-brand--${tone} site-brand--${size} ${className}`}
      aria-label={`${label} ${subtitle}`}
    >
      <BrandMark className="site-brand__mark" tone={tone} />
      {showName && (
        <span className="site-brand__text">
          <span className="site-brand__name">{label}</span>
          {subtitle && (
            <span className="site-brand__subtitle">{subtitle}</span>
          )}
        </span>
      )}
    </Link>
  );
}
