import * as React from 'react';
import { cn } from '@/utils/cn';

export interface SubHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';
}

export const SubHeading = React.forwardRef<HTMLHeadingElement, SubHeadingProps>(
  ({ className, as = 'h3', ...props }, ref) => {
    const Component = as;
    return (
      <Component
        ref={ref}
        className={cn(
          'font-heading font-medium text-muted-foreground text-lg md:text-xl',
          className
        )}
        {...props}
      />
    );
  }
);
SubHeading.displayName = 'SubHeading';
