"use client";

import { LuMenu, LuX } from "react-icons/lu";

interface MobileMenuButtonProps {
  onClick: () => void;
  isOpen: boolean;
  ariaLabel: string;
}

export function MobileMenuButton({ onClick, isOpen, ariaLabel }: MobileMenuButtonProps) {
  return (
    <button
      id="mobile-menu-trigger"
      className="site-menu-toggle"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-controls="mobile-menu"
      aria-label={ariaLabel}
      type="button"
    >
      {isOpen ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
    </button>
  );
}