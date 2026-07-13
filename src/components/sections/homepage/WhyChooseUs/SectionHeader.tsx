'use client';

import React from 'react';

interface SectionHeaderProps {
  heading: string;
}

/**
 * Section header matching the Havana reference:
 * large heading centered relative to the container.
 */
export function SectionHeader({ heading }: SectionHeaderProps) {
  return (
    <div className="mb-4 flex flex-col items-center text-center md:mb-6">
      {/* Heading */}
      <h2
        className="max-w-3xl text-4xl font-medium leading-tight tracking-tight text-foreground sm:text-5xl md:text-[3.5rem] md:leading-[1.15]"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
      >
        {heading}
      </h2>
    </div>
  );
}
