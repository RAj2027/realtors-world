import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#0a0c14] text-slate-400 pt-16 pb-8 font-sans">
      <Container>
        {/* Top Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Left Column: Newsletter & Contact Info (60% width on large screens) */}
          <div className="lg:col-span-7 space-y-12">
            {/* Newsletter Section */}
            <div className="space-y-4">
              <h2 className="text-white text-3xl font-bold tracking-tight">
                Subscribe to our Newsletter!
              </h2>
              <div className="relative max-w-md w-full border-b border-slate-700 focus-within:border-white transition-colors duration-300">
                <input
                  type="email"
                  placeholder="Enter address"
                  className="w-full bg-transparent text-white placeholder-slate-500 py-3 pr-10 focus:outline-none text-sm"
                />
                <button
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors duration-200"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Contact Details Section */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              <div>
                <span className="text-slate-500 uppercase tracking-wider text-xs block mb-2 font-medium">
                  Head Office
                </span>
                <p className="text-sm font-semibold text-white leading-relaxed">
                  190 G - Floor MCC2, Block - F<br />
                  Gmada Aerocity
                </p>
              </div>
              <div>
                <span className="text-slate-500 uppercase tracking-wider text-xs block mb-2 font-medium">
                  Email Us
                </span>
                <a
                  href="mailto:realtorsworlds1@gmail.com"
                  className="text-sm font-semibold text-white hover:text-blue-400 hover:underline transition-colors block"
                >
                  realtorsworlds1@gmail.com
                </a>
              </div>
              <div>
                <span className="text-slate-500 uppercase tracking-wider text-xs block mb-2 font-medium">
                  Call Us
                </span>
                <a
                  href="tel:+919888897934"
                  className="text-sm font-semibold text-white hover:text-blue-400 hover:underline transition-colors block"
                >
                  +91 98888-97934
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Links (40% width on large screens) */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Quick Links (Large Bold Style) */}
            <div>
              <ul className="space-y-3">
                {[
                  { label: 'Home', href: '/' },
                  { label: 'Properties', href: '/properties' },
                  { label: 'About Us', href: '/about' },
                  { label: 'Contact', href: '/contact' },
                  { label: 'Blog', href: '/blog' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-lg md:text-xl font-bold tracking-tight text-white hover:text-slate-300 transition-colors block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Property Types (Large Bold Style) */}
            <div>
              <ul className="space-y-3">
                {[
                  {
                    label: 'Residential',
                    href: '/properties?type=residential',
                  },
                  { label: 'Commercial', href: '/properties?type=commercial' },
                  { label: 'Rent', href: '/properties?type=rent' },
                  { label: 'Buy', href: '/properties?type=buy' },
                  { label: 'Sell', href: '/contact?inquiry=sell' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-lg md:text-xl font-bold tracking-tight text-white hover:text-slate-300 transition-colors block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect (Social Links - Small Regular Style) */}
            <div>
              <ul className="space-y-3">
                {[
                  { label: 'Facebook', href: 'https://facebook.com' },
                  { label: 'Instagram', href: 'https://instagram.com' },
                  { label: 'LinkedIn', href: 'https://linkedin.com' },
                  { label: 'Twitter / X', href: 'https://twitter.com' },
                ].map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-normal text-slate-400 hover:text-white transition-colors block"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Massive Text Logo Section */}
        <div className="pt-16 pb-4 overflow-hidden select-none pointer-events-none">
          <h1 className="text-[12vw] font-black text-white tracking-tighter leading-none uppercase text-center lg:text-left opacity-95">
            REALTORS
          </h1>
        </div>

        {/* Bottom Bar Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pt-6 border-t border-slate-900/60 text-[10px] sm:text-xs text-slate-500">
          {/* Left Side: Legal Links */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link
              href="/privacy"
              className="hover:text-white transition-colors"
            >
              Privacy policy
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              Fair Housing Notice
            </Link>
            <Link
              href="/contact"
              className="hover:text-white transition-colors"
            >
              Operating Procedure
            </Link>
            <Link href="/blog" className="hover:text-white transition-colors">
              Press
            </Link>
          </div>

          {/* Right Side: Copyright */}
          <div className="flex items-center space-x-2 shrink-0">
            <span>Realtors World</span>
            <span>|</span>
            <span>Copyright © 2026</span>
          </div>
        </div>
      </Container>
    </footer>
  );
};
