import * as React from 'react';
import { cn } from '@/utils/cn';
import { Container } from './Container';

export const FooterShell = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className, children, ...props }, ref) => {
  return (
    <footer
      ref={ref}
      className={cn('w-full border-t bg-background py-6 md:py-12', className)}
      {...props}
    >
      <Container>{children}</Container>
    </footer>
  );
});
FooterShell.displayName = 'FooterShell';
