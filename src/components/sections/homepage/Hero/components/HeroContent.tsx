'use client';

import { motion, useTransform, useMotionValue } from 'framer-motion';
import { Heading } from '@/components/ui/Heading';
import { Paragraph } from '@/components/ui/Paragraph';
import { Button } from '@/components/ui/Button';
import { HeroContentData, HeroLayerProps } from '../Hero.types';

interface HeroContentProps extends HeroLayerProps {
  data: HeroContentData;
}

export function HeroContent({ data, progress }: HeroContentProps) {
  const fallback = useMotionValue(0);
  const y = useTransform(progress || fallback, [0, 1], ['0%', '-40%']);
  const opacity = useTransform(progress || fallback, [0, 0.6, 1], [1, 0.3, 0]);

  return (
    <motion.div
      style={{ y, opacity, willChange: 'transform, opacity' }}
      className="relative z-20 mx-auto max-w-4xl flex flex-col items-center text-center px-4"
    >
      <Heading
        as="h1"
        size="h1"
        className="font-bold tracking-tight text-[#1A1A1A] text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.25rem] leading-none max-w-4xl whitespace-nowrap"
      >
        {data.title}
      </Heading>

      <Paragraph
        size="lg"
        className="text-foreground text-lg sm:text-xl md:text-2xl font-medium leading-relaxed max-w-2xl mt-4 sm:mt-5"
      >
        {data.subtitle}
      </Paragraph>

      <div className="mt-6 sm:mt-8 flex justify-center">
        <a href={data.primaryAction.href} className="inline-block">
          <Button
            variant="primary"
            size="lg"
            className="bg-[#1A1A1A] text-white hover:bg-[#2A2A2A] rounded-full px-8 py-6 text-sm sm:text-base font-medium shadow-md hover:shadow-lg transition-all border-none"
          >
            {data.primaryAction.label}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="ml-2.5 h-4 w-4 sm:h-5 sm:w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m8.25 4.5 7.5 7.5-7.5 7.5"
              />
            </svg>
          </Button>
        </a>
      </div>
    </motion.div>
  );
}
