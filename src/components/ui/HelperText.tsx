import * as React from 'react';
import { cn } from '@/utils/cn';

export interface HelperTextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  error?: boolean;
}

export const HelperText = React.forwardRef<
  HTMLParagraphElement,
  HelperTextProps
>(({ className, error, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={cn(
        'text-sm text-muted-foreground',
        { 'text-error': error },
        className
      )}
      {...props}
    />
  );
});
HelperText.displayName = 'HelperText';
