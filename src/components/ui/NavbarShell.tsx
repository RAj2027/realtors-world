import * as React from 'react';
import { cn } from '@/utils/cn';
import { Container } from './Container';

export const NavbarShell = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className, children, ...props }, ref) => {
  return (
    <header
      ref={ref}
      className={cn(
        'sticky top-0 z-sticky w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60',
        className
      )}
      {...props}
    >
      <Container className="flex h-16 items-center justify-between">
        {children}
      </Container>
    </header>
  );
});
NavbarShell.displayName = 'NavbarShell';
