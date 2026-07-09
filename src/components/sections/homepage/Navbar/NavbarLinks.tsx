'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import NextLink from 'next/link';

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Search Properties', href: '/search' },
  { label: 'Properties', href: '/properties' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

/**
 * NavbarLinks — Desktop horizontal pill-style navigation.
 *
 * Renders a single horizontal pill-shaped navigation container with:
 * - Thin border, rounded corners, center-aligned, subtle shadows.
 * - Upper-case, bold typography with tracking-wider.
 * - Smooth transition for background and text colors.
 * - Keyboard-accessible focus states.
 * - Route-aware active and hover pill states.
 */
export function NavbarLinks() {
  const pathname = usePathname();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <nav
      className="hidden lg:flex items-center gap-1 border border-border/60 rounded-full p-1 bg-background/50 backdrop-blur-sm shadow-sm select-none"
      aria-label="Primary navigation"
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {NAV_ITEMS.map((link, index) => {
        // Determine if this link is the active route
        const isActive =
          link.href === '/'
            ? pathname === '/'
            : pathname === link.href || pathname.startsWith(link.href + '/');

        // The pill (black background/white text) is displayed if either:
        // 1. This item is hovered/focused.
        // 2. No item is hovered/focused, and this item is the active route.
        const isPill =
          hoveredIndex !== null ? hoveredIndex === index : isActive;

        return (
          <NextLink
            key={link.href}
            href={link.href}
            onMouseEnter={() => setHoveredIndex(index)}
            onFocus={() => setHoveredIndex(index)}
            onBlur={() => setHoveredIndex(null)}
            aria-current={isActive ? 'page' : undefined}
            className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-200 ease-out outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 ${
              isPill
                ? 'bg-[#1A1A1A] text-white shadow-sm'
                : 'bg-transparent text-foreground/70 hover:text-foreground'
            }`}
          >
            {link.label}
          </NextLink>
        );
      })}
    </nav>
  );
}
