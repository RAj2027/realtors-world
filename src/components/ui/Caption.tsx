import * as React from 'react';
import { cn } from '@/utils/cn';

export interface CaptionProps extends React.HTMLAttributes<HTMLSpanElement> {
  as?: React.ElementType;
}

export const Caption = React.forwardRef<HTMLSpanElement, CaptionProps>(
  ({ className, as: Component = 'span', ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn(
          'text-xs text-muted-foreground uppercase tracking-wider',
          className
        )}
        {...props}
      />
    );
  }
);
Caption.displayName = 'Caption';
