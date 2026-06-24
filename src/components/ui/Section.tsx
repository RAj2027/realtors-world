import * as React from 'react';
import { cn } from '@/utils/cn';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  spacing?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, spacing = 'lg', ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn(
          'w-full',
          {
            'py-0': spacing === 'none',
            'py-8 md:py-12': spacing === 'sm',
            'py-12 md:py-16': spacing === 'md',
            'py-16 md:py-24': spacing === 'lg',
            'py-24 md:py-32': spacing === 'xl',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Section.displayName = 'Section';
