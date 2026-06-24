import * as React from 'react';
import { cn } from '@/utils/cn';

export const FormField = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn('flex flex-col space-y-2', className)}
      {...props}
    />
  );
});
FormField.displayName = 'FormField';
