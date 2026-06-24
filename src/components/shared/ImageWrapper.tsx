import * as React from 'react';
import { cn } from '@/utils/cn';

export interface ImageWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  aspectRatio?: 'square' | 'video' | 'portrait' | 'landscape' | 'auto';
}

export const ImageWrapper = React.forwardRef<HTMLDivElement, ImageWrapperProps>(
  ({ className, aspectRatio = 'auto', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'relative overflow-hidden w-full bg-muted',
          {
            'aspect-square': aspectRatio === 'square',
            'aspect-video': aspectRatio === 'video',
            'aspect-[3/4]': aspectRatio === 'portrait',
            'aspect-[4/3]': aspectRatio === 'landscape',
          },
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
ImageWrapper.displayName = 'ImageWrapper';
