import * as React from 'react';
import { cn } from '@/utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?:
    | 'default'
    | 'secondary'
    | 'outline'
    | 'success'
    | 'warning'
    | 'error';
}

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
          {
            'border-transparent bg-[hsl(var(--color-primary))] text-primary-foreground':
              variant === 'default',
            'border-transparent bg-[hsl(var(--color-secondary))] text-secondary-foreground':
              variant === 'secondary',
            'text-foreground': variant === 'outline',
            'border-transparent bg-[hsl(var(--color-success))] text-success-foreground':
              variant === 'success',
            'border-transparent bg-[hsl(var(--color-warning))] text-warning-foreground':
              variant === 'warning',
            'border-transparent bg-[hsl(var(--color-error))] text-error-foreground':
              variant === 'error',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Badge.displayName = 'Badge';
