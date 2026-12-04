interface SectionSeparatorProps {
  variant?: "default" | "accent" | "gradient";
  className?: string;
}

export function SectionSeparator({
  variant = "default",
  className = "",
}: SectionSeparatorProps) {
  const baseClass = "section-separator";
  const variantClasses = {
    default: "",
    accent: "section-separator-accent",
    gradient: "section-separator-gradient",
  };

  return (
    <hr
      className={`${baseClass} ${variantClasses[variant]} ${className}`}
      role="separator"
      aria-orientation="horizontal"
    />
  );
}