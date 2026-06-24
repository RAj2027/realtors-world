import * as React from 'react';
import { cn } from '@/utils/cn';
import { Card, CardContent } from '@/components/ui/Card';

export interface FeatureCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const FeatureCard = React.forwardRef<HTMLDivElement, FeatureCardProps>(
  ({ className, title, description, icon, ...props }, ref) => {
    return (
      <Card
        ref={ref}
        className={cn('transition-colors hover:bg-muted/50', className)}
        {...props}
      >
        <CardContent className="p-6">
          <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
            {icon}
          </div>
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    );
  }
);
FeatureCard.displayName = 'FeatureCard';
