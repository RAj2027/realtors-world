import * as React from 'react';
import { cn } from '@/utils/cn';
import { Card, CardContent, CardFooter } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Icons } from '@/components/icons';

export interface PropertyCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  price: string;
  location: string;
  imageUrl?: string;
  status?: 'sale' | 'rent' | 'sold';
}

export const PropertyCard = React.forwardRef<HTMLDivElement, PropertyCardProps>(
  ({ className, title, price, location, imageUrl, status, ...props }, ref) => {
    return (
      <Card
        ref={ref}
        className={cn(
          'overflow-hidden hover:shadow-lg transition-shadow',
          className
        )}
        {...props}
      >
        <div className="relative aspect-[4/3] bg-muted w-full overflow-hidden">
          {imageUrl ? (
            // Using standard img for shell, actual project might use Next/Image
            <img
              src={imageUrl}
              alt={title}
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-secondary">
              <Icons.Logo className="w-8 h-8 opacity-20" />
            </div>
          )}
          {status && (
            <Badge
              className="absolute top-2 right-2 uppercase"
              variant={
                status === 'sale'
                  ? 'default'
                  : status === 'rent'
                    ? 'secondary'
                    : 'outline'
              }
            >
              For {status}
            </Badge>
          )}
        </div>
        <CardContent className="p-4">
          <h4 className="font-semibold text-lg line-clamp-1 mb-1">{title}</h4>
          <p className="text-muted-foreground text-sm flex items-center">
            <Icons.Location className="w-3 h-3 mr-1" />
            <span className="line-clamp-1">{location}</span>
          </p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <span className="font-bold text-xl text-primary">{price}</span>
        </CardFooter>
      </Card>
    );
  }
);
PropertyCard.displayName = 'PropertyCard';
