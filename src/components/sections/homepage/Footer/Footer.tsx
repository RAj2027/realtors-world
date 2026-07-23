'use client';

import * as React from 'react';
import { ArrowUp, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Link } from '@/components/ui/Link';

interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

const NAVIGATION_LINKS: FooterLinkItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Search Properties', href: '/properties' },
  { label: 'Properties', href: '/properties' },
  { label: 'Commercial', href: '/properties?category=commercial' },
  { label: 'Residential', href: '/properties?category=residential' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

const SERVICES_LINKS: FooterLinkItem[] = [
  { label: 'Buy Property', href: '/properties?action=buy' },
  { label: 'Sell Property', href: '/#contact' },
  { label: 'Rent Property', href: '/properties?action=rent' },
  { label: 'Investment Consulting', href: '/#contact' },
  { label: 'Property Management', href: '/#contact' },
];

const CONNECT_LINKS: FooterLinkItem[] = [
  { label: 'Instagram', href: 'https://instagram.com', external: true },
  { label: 'Facebook', href: 'https://facebook.com', external: true },
  { label: 'LinkedIn', href: 'https://linkedin.com', external: true },
  { label: 'WhatsApp', href: 'https://whatsapp.com', external: true },
  { label: 'Email', href: 'mailto:contact@realtorsworld.com', external: true },
];

export function Footer() {
  const scrollToTop = () => {
    const heroEl = document.querySelector('[data-section="hero"]');
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      data-section="footer"
      aria-label="Homepage Footer"
      className="relative w-full overflow-hidden bg-white text-zinc-900 border-t border-zinc-200/80 py-12 sm:py-16 md:py-20 lg:py-24"
    >
      <Container size="2xl" className="relative z-10">
        {/* Hero Footer Heading & Decorative Circle Container */}
        <div className="relative flex items-center justify-center w-full py-2 sm:py-6 md:py-10 z-10">
          {/* Decorative Background Circle */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[440px] md:w-[600px] lg:w-[740px] aspect-square rounded-full bg-[#E8E7E2] pointer-events-none z-0"
          />

          {/* Centered Heading and CTA Wrapper */}
          <div className="relative z-10 flex flex-col items-center gap-6 sm:gap-8 max-w-full text-center">
            {/* Introductory Line */}
            <p className="font-sans text-base sm:text-lg lg:text-xl font-medium tracking-tight text-zinc-600 leading-relaxed max-w-[700px] mx-auto z-10">
              {
                "Looking for your next property? Let's build your future together."
              }
            </p>

            {/* Large Hero Typography */}
            <h2 className="font-heading font-black tracking-tighter text-[clamp(2.75rem,11.5vw,11.5rem)] leading-[0.88] text-zinc-900 select-none whitespace-nowrap">
              WORK WITH US
            </h2>

            {/* CTA Button */}
            <Button
              onClick={() => {
                const contactEl = document.querySelector(
                  '[data-section="contact-cta"]'
                );
                if (contactEl) {
                  contactEl.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="rounded-full bg-zinc-900 text-white hover:bg-zinc-800 transition-all duration-300 hover:-translate-y-0.5 px-8 py-3 text-base font-semibold shadow-md flex items-center gap-2 shrink-0"
            >
              {"Let's Connect"}
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Footer Navigation Grid (4 Columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12 mt-10 sm:mt-16 md:mt-20 lg:mt-24 relative z-10">
          {/* Column 1: Navigation */}
          <div className="flex flex-col pl-4 sm:pl-6 lg:pl-8">
            <h3 className="font-sans text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-zinc-900 pb-3">
              NAVIGATION
            </h3>
            <div className="border-t border-zinc-200/85 pt-3.5 space-y-2">
              {NAVIGATION_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  external={item.external}
                  className="font-sans text-sm sm:text-base font-normal text-zinc-600 hover:text-zinc-950 hover:no-underline transition-colors block py-0.5"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="flex flex-col pl-4 sm:pl-6 lg:pl-8">
            <h3 className="font-sans text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-zinc-900 pb-3">
              SERVICES
            </h3>
            <div className="border-t border-zinc-200/85 pt-3.5 space-y-2">
              {SERVICES_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  external={item.external}
                  className="font-sans text-sm sm:text-base font-normal text-zinc-600 hover:text-zinc-950 hover:no-underline transition-colors block py-0.5"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Connect */}
          <div className="flex flex-col pl-4 sm:pl-6 lg:pl-8">
            <h3 className="font-sans text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-zinc-900 pb-3">
              CONNECT
            </h3>
            <div className="border-t border-zinc-200/85 pt-3.5 space-y-2">
              {CONNECT_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  external={item.external}
                  className="font-sans text-sm sm:text-base font-normal text-zinc-600 hover:text-zinc-950 hover:no-underline transition-colors block py-0.5"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Office Hours */}
          <div className="flex flex-col pl-4 sm:pl-6 lg:pl-8">
            <h3 className="font-sans text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-zinc-900 pb-3">
              OFFICE HOURS
            </h3>
            <div className="border-t border-zinc-200/85 pt-3.5 space-y-2 font-sans text-sm sm:text-base font-normal text-zinc-600">
              <span className="block py-0.5">Mon–Sat</span>
              <span className="block py-0.5">9:00 AM – 7:00 PM</span>
            </div>
          </div>
        </div>

        {/* Bottom Area: Copyright, Back To Top */}
        <div className="mt-10 sm:mt-12 lg:mt-16 pt-4 sm:pt-6 flex flex-row items-center justify-between gap-6 relative z-10 border-t border-zinc-200/60">
          {/* Left Side: Copyright & Brand */}
          <div className="flex flex-col gap-1 sm:gap-1.5">
            <span className="font-sans text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-zinc-900">
              © 2026
            </span>
            <span className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight uppercase text-zinc-900 leading-none">
              REALTORS WORLD
            </span>
          </div>

          {/* Far Right: Back To Top Button */}
          <div className="flex items-center shrink-0">
            <Button
              variant="icon"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#E8E7E2] hover:bg-[#DDDCD6] text-zinc-900 transition-all duration-300 hover:-translate-y-1 shadow-sm flex items-center justify-center shrink-0"
            >
              <ArrowUp className="w-5 h-5 md:w-6 md:h-6 stroke-[2.2]" />
            </Button>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
