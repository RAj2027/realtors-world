import * as React from 'react';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';
// In a real app we would import Facebook, Twitter, Instagram etc.
import { Icons } from '@/components/icons';

export type SocialIconsProps = React.HTMLAttributes<HTMLDivElement>;

export const SocialIcons = React.forwardRef<HTMLDivElement, SocialIconsProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('flex items-center space-x-2', className)}
        {...props}
      >
        <Button variant="ghost" size="icon" aria-label="WhatsApp">
          <Icons.WhatsApp className="h-5 w-5" />
        </Button>
        {/* Placeholder for others */}
        <Button variant="ghost" size="icon" aria-label="Social">
          <div className="h-5 w-5 rounded-full border-2 border-current" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Social">
          <div className="h-5 w-5 rounded-sm border-2 border-current" />
        </Button>
      </div>
    );
  }
);
SocialIcons.displayName = 'SocialIcons';
