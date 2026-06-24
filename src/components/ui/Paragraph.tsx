import * as React from 'react';
import { cn } from '@/utils/cn';

export interface ParagraphProps extends React.HTMLAttributes<HTMLParagraphElement> {
  size?: 'sm' | 'base' | 'lg';
}

export const Paragraph = React.forwardRef<HTMLParagraphElement, ParagraphProps>(
  ({ className, size = 'base', ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn(
          'text-foreground leading-relaxed',
          {
            'text-sm': size === 'sm',
            'text-base': size === 'base',
            'text-lg': size === 'lg',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Paragraph.displayName = 'Paragraph';
