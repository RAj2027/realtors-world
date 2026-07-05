import * as React from 'react';
import Link from 'next/link';
import { Home, Menu } from 'lucide-react';
import { NavbarShell } from '@/components/ui/NavbarShell';
import { Footer } from '@/components/shared/Footer';
import { Button } from '@/components/ui/Button';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Header / Navbar */}
      <NavbarShell>
        {/* Left Side: Logo */}
        <Link
          href="/"
          className="flex items-center space-x-2 text-foreground font-bold tracking-tight text-lg group"
        >
          <Home className="h-6 w-6 text-blue-600 group-hover:text-blue-500 transition-colors" />
          <span className="font-heading">Realtors World</span>
        </Link>

        {/* Middle Side: Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="/"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            href="/properties"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            Properties
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            Contact
          </Link>
        </nav>

        {/* Right Side: CTA Button */}
        <div className="flex items-center space-x-4">
          <Link href="/contact?inquiry=sell" className="hidden sm:inline-block">
            <Button size="sm">List Property</Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Toggle Menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </NavbarShell>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">{children}</main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
