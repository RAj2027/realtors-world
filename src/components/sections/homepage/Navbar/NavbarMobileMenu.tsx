'use client';

import { useEffect, useRef } from 'react';
import NextLink from 'next/link';
import Image from 'next/image';

interface NavbarMobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MOBILE_NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Search Properties', href: '/search' },
  { label: 'Properties', href: '/properties' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

/**
 * NavbarMobileMenu — Full-screen mobile navigation drawer.
 *
 * Replicates the mohali-mart.vercel.app mobile menu UX and fixes functionality:
 * - Solves overlay blocking clicks by adding `invisible` when closed
 * - Adds Escape key listener for closing
 * - Manages focus into the drawer upon opening for accessibility
 * - Adds proper ARIA attributes (`aria-modal`, `aria-hidden`, `id="mobile-navigation-drawer"`)
 * - Ensures clicking backdrop/empty space closes the drawer
 * - Locks body scroll when open
 *
 * Adapted to Realtors World Design System tokens.
 */
export function NavbarMobileMenu({ isOpen, onClose }: NavbarMobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Move focus into the drawer when opened
      const focusTimer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
      return () => clearTimeout(focusTimer);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle Escape key press to close menu
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Handle background / empty space clicks
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal={isOpen ? 'true' : undefined}
      aria-hidden={!isOpen}
      aria-label="Mobile navigation menu"
      onClick={handleBackdropClick}
      className={`fixed inset-0 z-[1300] lg:hidden flex flex-col transition-all duration-300 ease-in-out ${
        isOpen
          ? 'opacity-100 visible pointer-events-auto'
          : 'opacity-0 invisible pointer-events-none'
      }`}
    >
      {/* Background overlay */}
      <div
        className="absolute inset-0 bg-background"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer content */}
      <div
        className="relative z-10 flex flex-col h-full"
        onClick={handleBackdropClick}
      >
        {/* Header — Logo + Close */}
        <div className="flex items-center justify-between px-6 py-5">
          <NextLink
            href="/"
            onClick={onClose}
            className="flex items-center gap-2 text-foreground"
            aria-label="Realtors World — Home"
          >
            <div className="relative h-7 w-7 shrink-0">
              <Image
                src="/images/logo/logo.svg"
                alt="Realtors World Logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-base font-bold tracking-tight text-foreground">
              Realtors World
            </span>
          </NextLink>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="text-xs font-bold tracking-[0.2em] uppercase text-accent hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-accent rounded px-2 py-1"
            aria-label="Close menu"
          >
            Close
          </button>
        </div>

        {/* Navigation links — centered, large, bold, uppercase */}
        <nav
          className="flex-1 flex flex-col items-center justify-center gap-1 px-6"
          aria-label="Mobile navigation"
          onClick={handleBackdropClick}
        >
          {MOBILE_NAV_LINKS.map((link, index) => (
            <NextLink
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={`group relative text-center text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-accent transition-all duration-300 hover:scale-105 py-1.5 focus:outline-none focus:ring-2 focus:ring-accent rounded px-4 ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
              style={{
                transitionDelay: isOpen ? `${100 + index * 50}ms` : '0ms',
              }}
            >
              {link.label}
            </NextLink>
          ))}

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className={`group relative text-center text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-success transition-all duration-300 hover:scale-105 py-1.5 mt-2 focus:outline-none focus:ring-2 focus:ring-success rounded px-4 ${
              isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{
              transitionDelay: isOpen
                ? `${100 + MOBILE_NAV_LINKS.length * 50}ms`
                : '0ms',
            }}
          >
            WhatsApp
          </a>
        </nav>

        {/* Footer — Legal + Account */}
        <div className="px-4 pb-6 space-y-2" onClick={handleBackdropClick}>
          {/* Legal row */}
          <div className="flex items-center justify-between rounded-lg bg-muted px-4 py-3">
            <NextLink
              href="/privacy"
              onClick={onClose}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy Policy
            </NextLink>
            <NextLink
              href="/terms"
              onClick={onClose}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms of Service
            </NextLink>
          </div>

          {/* Account row */}
          <div className="flex items-center justify-between rounded-lg bg-muted px-4 py-3">
            <span className="text-xs font-bold tracking-[0.15em] uppercase text-accent">
              Account
            </span>
            <div className="flex items-center gap-4">
              <NextLink
                href="/login"
                onClick={onClose}
                className="text-xs font-medium tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                Login
              </NextLink>
              <NextLink
                href="/signup"
                onClick={onClose}
                className="text-xs font-medium tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                Signup
              </NextLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
