'use client';

import { useState, useCallback, useRef } from 'react';
import NextLink from 'next/link';
import Image from 'next/image';
import { NavbarLinks } from './NavbarLinks';
import { NavbarMobileMenu } from './NavbarMobileMenu';

/**
 * Navbar — Homepage navigation bar.
 *
 * Root client component orchestrating the desktop and mobile views.
 *
 * Desktop (≥ 1024px):
 *   Clean single-layer <header> containing strictly the centered pill navigation:
 *   [Pill Navigation (Home, Search Properties, Properties, About, Contact)]
 *
 * Mobile (< 1024px):
 *   Floating pill header with [Logo] — [MENU button]
 *   Full-screen drawer overlay when toggled (NavbarMobileMenu)
 */
export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
    // Return focus to MENU button when closed for accessibility
    setTimeout(() => {
      menuButtonRef.current?.focus();
    }, 50);
  }, []);

  return (
    <>
      {/* ===== DESKTOP NAVBAR — strictly the centered pill navigation ===== */}
      <header className="hidden lg:flex sticky top-0 z-50 w-full items-center justify-center py-5 pointer-events-auto">
        <NavbarLinks />
      </header>

      {/* ===== MOBILE FLOATING HEADER — visible only below lg ===== */}
      <div className="lg:hidden fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md">
        <div className="flex items-center justify-between rounded-full border border-border/30 bg-background/90 backdrop-blur-md px-5 py-3 shadow-lg">
          {/* Logo */}
          <NextLink
            href="/"
            className="flex items-center gap-2 text-foreground"
            aria-label="Realtors World — Home"
          >
            <div className="relative h-6 w-6 shrink-0">
              <Image
                src="/images/logo/logo.svg"
                alt="Realtors World Logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-sm font-bold tracking-tight text-foreground">
              Realtors World
            </span>
          </NextLink>

          {/* MENU / CLOSE toggle */}
          <button
            ref={menuButtonRef}
            id="mobile-menu-button"
            type="button"
            onClick={toggleMenu}
            className="text-xs font-bold tracking-[0.2em] uppercase text-accent hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-accent rounded px-2 py-1 -mr-2"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile full-screen drawer — rendered outside for correct stacking */}
      <NavbarMobileMenu isOpen={isMenuOpen} onClose={closeMenu} />
    </>
  );
}
