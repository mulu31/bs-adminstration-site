interface BrandMarkProps {
  className?: string;
  tone?: "dark" | "light";
}

/**
 * Abstract Bishoftu crater-lake emblem inspired by the reference sunset:
 * a sunlit disc, twin lakeside silhouettes, birds in flight, and water reflections.
 */
export function BrandMark({ className = "", tone = "dark" }: BrandMarkProps) {
  const bg = tone === "dark" ? "#0b4635" : "#0b4635";
  const sun = "#f4ecdc";
  const accent = "#c69a52";
  const silhouette = "#072b20";
  const water = "#8fd3c8";

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="64" height="64" rx="14" fill={bg} />

      {/* Minimal birds in flight */}
      <path
        d="M14 19c2.2-1.8 4.4-1.8 6.4 0M20.5 14.5c2-1.6 4-1.6 5.8 0"
        fill="none"
        stroke={sun}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Sunlit disc behind the shoreline */}
      <circle cx="29" cy="29" r="12.5" fill={sun} />

      {/* Horizon & lake bank */}
      <path
        d="M8 42 Q26 39 56 41 L56 44 L8 44 Z"
        fill={silhouette}
      />

      {/* Abstract twin curved lakeside trees */}
      <path
        d="M36 42 Q33 32 28 26"
        fill="none"
        stroke={silhouette}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M28 26c-3-1.5-5.5-.5-7 1.5M28 26c-1-3 1.5-4.8 4.2-4.2M28 26c2.5-1.2 4.5.2 5.5 2.4"
        fill="none"
        stroke={silhouette}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      <path
        d="M44 42 Q44 28 45 19"
        fill="none"
        stroke={silhouette}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M45 19c-4-1.5-7 0-9 2.6M45 19c-1.5-3.4 2-5.4 5.2-4.6M45 19c3.5-1 6 .8 7.2 3.5"
        fill="none"
        stroke={silhouette}
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Abstract lake water & sunlit reflection bars */}
      <line x1="12" y1="47.5" x2="52" y2="47.5" stroke={water} strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.65" />
      <line x1="18" y1="51" x2="40" y2="51" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      <line x1="23" y1="54.5" x2="35" y2="54.5" stroke={accent} strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.85" />
    </svg>
  );
}
