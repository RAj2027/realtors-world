import * as React from 'react';
import NextLink from 'next/link';
import { cn } from '@/utils/cn';

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  external?: boolean;
}

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, href, external, children, ...props }, ref) => {
    const commonClasses = cn(
      'font-medium text-primary hover:text-primary/80 hover:underline underline-offset-4 transition-colors',
      className
    );

    if (external) {
      return (
        <a
          ref={ref}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={commonClasses}
          {...props}
        >
          {children}
        </a>
      );
    }

    return (
      <NextLink href={href} ref={ref} className={commonClasses} {...props}>
        {children}
      </NextLink>
    );
  }
);
Link.displayName = 'Link';
