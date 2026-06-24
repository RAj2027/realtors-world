import * as React from 'react';
import { cn } from '@/utils/cn';

export interface SpacerProps extends React.HTMLAttributes<HTMLDivElement> {
  axis?: 'horizontal' | 'vertical';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
}

export const Spacer = React.forwardRef<HTMLDivElement, SpacerProps>(
  ({ className, axis = 'vertical', size = 'md', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'block',
          {
            'w-px': axis === 'vertical',
            'h-px': axis === 'horizontal',
          },
          {
            'h-1 w-1': size === 'xs',
            'h-2 w-2': size === 'sm',
            'h-4 w-4': size === 'md',
            'h-8 w-8': size === 'lg',
            'h-12 w-12': size === 'xl',
            'h-16 w-16': size === '2xl',
            'h-24 w-24': size === '3xl',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Spacer.displayName = 'Spacer';
