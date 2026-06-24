import * as React from 'react';
import { cn } from '@/utils/cn';

// This shell typically represents a specific identifiable section wrapper for pages
export const SectionWrapper = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className, children, ...props }, ref) => {
  return (
    <section
      ref={ref}
      className={cn('relative w-full overflow-hidden', className)}
      {...props}
    >
      {children}
    </section>
  );
});
SectionWrapper.displayName = 'SectionWrapper';
