import * as React from 'react';
import { cn } from '@/utils/cn';

export interface DisplayTextProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'span' | 'div';
}

export const DisplayText = React.forwardRef<
  HTMLHeadingElement,
  DisplayTextProps
>(({ className, as: Component = 'h1', ...props }, ref) => {
  return (
    <Component
      ref={ref}
      className={cn(
        'font-heading font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-foreground',
        className
      )}
      {...props}
    />
  );
});
DisplayText.displayName = 'DisplayText';
