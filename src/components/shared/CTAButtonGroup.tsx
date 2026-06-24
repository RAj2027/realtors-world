import * as React from 'react';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';

export interface CTAButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

export const CTAButtonGroup = React.forwardRef<
  HTMLDivElement,
  CTAButtonGroupProps
>(
  (
    {
      className,
      primaryLabel = 'Contact Us',
      secondaryLabel = 'Learn More',
      onPrimaryClick,
      onSecondaryClick,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn('flex flex-wrap items-center gap-4', className)}
        {...props}
      >
        <Button size="lg" onClick={onPrimaryClick}>
          {primaryLabel}
        </Button>
        <Button variant="outline" size="lg" onClick={onSecondaryClick}>
          {secondaryLabel}
        </Button>
      </div>
    );
  }
);
CTAButtonGroup.displayName = 'CTAButtonGroup';
