import Link from "next/link";
import { LuChevronRight, LuHouse } from "react-icons/lu";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  label?: string;
}

export function Breadcrumbs({
  items,
  className = "",
  label = "Breadcrumb",
}: BreadcrumbsProps) {
  return (
    <nav className={`breadcrumb-bar ${className}`} aria-label={label}>
      <ol className="breadcrumb" role="list">
        {items.map((item, index) => (
          <li key={item.href || index} className="breadcrumb-item">
            {index > 0 && (
              <LuChevronRight
                className="breadcrumb-separator"
                aria-hidden="true"
              />
            )}
            {item.href ? (
              <Link
                href={item.href}
                className="breadcrumb-link"
                aria-current={index === items.length - 1 ? "page" : undefined}
              >
                {index === 0 && (
                  <LuHouse
                    className="breadcrumb-icon icon-interactive"
                    aria-hidden="true"
                  />
                )}
                <span>{item.label}</span>
              </Link>
            ) : (
              <span className="breadcrumb-current" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
