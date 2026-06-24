import * as React from 'react';
import { cn } from '@/utils/cn';

export const PageContainer = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <main
      ref={ref}
      className={cn('flex flex-1 flex-col', className)}
      {...props}
    >
      {children}
    </main>
  );
});
PageContainer.displayName = 'PageContainer';
