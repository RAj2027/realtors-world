import * as React from 'react';
import { cn } from '@/utils/cn';

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  size?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, as = 'h2', size = as, ...props }, ref) => {
    const Component = as;
    return (
      <Component
        ref={ref}
        className={cn(
          'font-heading font-bold text-foreground',
          {
            'text-4xl md:text-5xl': size === 'h1',
            'text-3xl md:text-4xl': size === 'h2',
            'text-2xl md:text-3xl': size === 'h3',
            'text-xl md:text-2xl': size === 'h4',
            'text-lg md:text-xl': size === 'h5',
            'text-base md:text-lg': size === 'h6',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Heading.displayName = 'Heading';
