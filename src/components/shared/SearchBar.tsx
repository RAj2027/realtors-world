import * as React from 'react';
import { cn } from '@/utils/cn';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Icons } from '@/components/icons';

export interface SearchBarProps extends React.HTMLAttributes<HTMLFormElement> {
  onSearch?: (query: string) => void;
  placeholder?: string;
}

export const SearchBar = React.forwardRef<HTMLFormElement, SearchBarProps>(
  (
    { className, onSearch, placeholder = 'Search properties...', ...props },
    ref
  ) => {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      onSearch?.(formData.get('searchQuery') as string);
    };

    return (
      <form
        ref={ref}
        onSubmit={handleSubmit}
        className={cn('flex w-full items-center space-x-2', className)}
        {...props}
      >
        <div className="relative flex-1">
          <Icons.Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            name="searchQuery"
            type="search"
            placeholder={placeholder}
            className="w-full pl-9"
          />
        </div>
        <Button type="submit">Search</Button>
      </form>
    );
  }
);
SearchBar.displayName = 'SearchBar';
