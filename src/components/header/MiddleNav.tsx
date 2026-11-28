import React, { useState } from "react";
import { motion } from "framer-motion";

export type IconProps = React.HTMLAttributes<SVGElement>;

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
];

export function MiddleNav() {
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  return (
    <nav
      aria-label="Primary"
      onMouseLeave={() => setHoveredHref(null)}
      className="hidden md:flex items-center gap-1 rounded-xl border border-[var(--hairline)] bg-[var(--surface)]/80 p-1"
    >
      {navLinks.map((link) => {
        const isHovered = hoveredHref === link.href;
        return (
          <a
            key={link.href}
            href={link.href}
            onMouseEnter={() => setHoveredHref(link.href)}
            onFocus={() => setHoveredHref(link.href)}
            className="relative rounded-lg px-4 py-1.5 text-sm font-normal text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--ink)]"
          >
            {isHovered && (
              <motion.span
                layoutId="nav-hover-pill"
                transition={{ type: "spring", stiffness: 360, damping: 32 }}
                className="absolute inset-0 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface-raised)]"
              />
            )}
            <span className="relative z-10">{link.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
