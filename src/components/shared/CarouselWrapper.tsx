import * as React from 'react';
import { cn } from '@/utils/cn';

// In a real implementation this would likely wrap Embla Carousel or similar.
// For the design system shell, we provide the container struct.
export type CarouselWrapperProps = React.HTMLAttributes<HTMLDivElement>;

export const CarouselWrapper = React.forwardRef<
  HTMLDivElement,
  CarouselWrapperProps
>(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'relative w-full overflow-hidden flex gap-4 snap-x snap-mandatory overflow-x-auto pb-4 scrollbar-hide',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});
CarouselWrapper.displayName = 'CarouselWrapper';
