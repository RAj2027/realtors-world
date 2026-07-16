'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { TestimonialItem } from './Testimonials.types';

export const ReviewCard = ({
  clientName,
  clientImage,
  clientType,
  location,
  rating = 5,
  testimonial,
  purchasedProperty,
  propertyType,
}: TestimonialItem) => {
  return (
    <Card className="relative h-full w-[310px] sm:w-[350px] md:w-[380px] cursor-pointer overflow-hidden rounded-2xl md:rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.4)] transition-all duration-300 hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.12)] hover:border-zinc-300 dark:hover:border-zinc-700 p-6 md:p-7">
      <CardContent className="p-0 flex flex-col justify-between gap-5 h-full">
        {/* Top section: Avatar + Name + Location/Type + Star Rating */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-zinc-100 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-800 shadow-inner">
              <img
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                alt={clientName}
                src={clientImage}
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = 'none';
                  if (target.parentElement) {
                    target.parentElement.innerHTML = `<span class="flex h-full w-full items-center justify-center font-heading font-medium text-base text-zinc-700 dark:text-zinc-300">${clientName.charAt(0)}</span>`;
                  }
                }}
              />
            </div>
            <div className="flex flex-col min-w-0">
              <h4 className="font-heading text-base font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight leading-snug truncate">
                {clientName}
              </h4>
              <p className="font-sans text-xs font-medium text-zinc-500 dark:text-zinc-400 truncate">
                {location}{' '}
                <span className="text-zinc-300 dark:text-zinc-600">|</span>{' '}
                {clientType}
              </p>
            </div>
          </div>

          {/* Star Rating */}
          <div
            className="flex items-center gap-0.5 shrink-0 pt-1"
            aria-label={`Rating: ${rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, idx) => (
              <svg
                key={idx}
                className={`h-4 w-4 ${
                  idx < rating
                    ? 'text-amber-500 fill-amber-500'
                    : 'text-zinc-200 dark:text-zinc-700 fill-zinc-200 dark:fill-zinc-700'
                }`}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
          </div>
        </div>

        {/* Middle section: Testimonial Quote */}
        <blockquote className="font-sans text-sm md:text-[0.9375rem] font-normal leading-relaxed text-zinc-700 dark:text-zinc-300 line-clamp-4">
          {testimonial}
        </blockquote>

        {/* Bottom section: Purchased Property badge */}
        <div className="mt-auto pt-3.5 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
            <span className="font-sans text-xs font-medium text-zinc-800 dark:text-zinc-200 truncate">
              {purchasedProperty}
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-zinc-100 dark:bg-zinc-800/80 px-2.5 py-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-400 tracking-wide uppercase">
            {propertyType}
          </span>
        </div>
      </CardContent>
    </Card>
  );
};
