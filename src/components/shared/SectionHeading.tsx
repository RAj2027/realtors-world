import * as React from 'react';
import { cn } from '@/utils/cn';
import { Heading } from '@/components/ui/Heading';
import { Paragraph } from '@/components/ui/Paragraph';

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  alignment?: 'left' | 'center' | 'right';
}

export const SectionHeading = React.forwardRef<
  HTMLDivElement,
  SectionHeadingProps
>(({ className, title, description, alignment = 'center', ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'flex flex-col mb-8 md:mb-12',
        {
          'items-start text-left': alignment === 'left',
          'items-center text-center': alignment === 'center',
          'items-end text-right': alignment === 'right',
        },
        className
      )}
      {...props}
    >
      <Heading size="h2" className="mb-4">
        {title}
      </Heading>
      {description && (
        <Paragraph className="text-muted-foreground max-w-2xl">
          {description}
        </Paragraph>
      )}
    </div>
  );
});
SectionHeading.displayName = 'SectionHeading';
