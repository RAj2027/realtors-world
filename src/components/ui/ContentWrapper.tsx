import * as React from 'react';
import { cn } from '@/utils/cn';

export const ContentWrapper = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn('w-full max-w-prose mx-auto font-body', className)}
      {...props}
    >
      {children}
    </div>
  );
});
ContentWrapper.displayName = 'ContentWrapper';
