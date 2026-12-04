"use client";

import { useEffect, useState } from "react";
import { LuHash } from "react-icons/lu";

export interface JumpNavItem {
  id: string;
  label: string;
}

interface JumpNavProps {
  label: string;
  items: JumpNavItem[];
}

export function JumpNav({ label, items }: JumpNavProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 340);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (items.length === 0 || !visible) return null;

  return (
    <nav className="jump-nav" aria-label={label}>
      <div className="container jump-nav__inner">
        <span className="jump-nav__label">{label}</span>
        {items.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="jump-nav__link">
            <LuHash className="icon-interactive" aria-hidden="true" />
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
