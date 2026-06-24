import * as React from 'react';
import { cn } from '@/utils/cn';
import { Card, CardContent } from '@/components/ui/Card';

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  ({ className, value, label, icon, ...props }, ref) => {
    return (
      <Card
        ref={ref}
        className={cn(
          'text-center border-none shadow-none bg-secondary/50',
          className
        )}
        {...props}
      >
        <CardContent className="p-6 flex flex-col items-center justify-center">
          {icon && <div className="mb-4 text-primary">{icon}</div>}
          <div className="text-4xl font-heading font-bold text-foreground mb-2">
            {value}
          </div>
          <div className="text-sm text-muted-foreground uppercase tracking-widest">
            {label}
          </div>
        </CardContent>
      </Card>
    );
  }
);
StatCard.displayName = 'StatCard';
