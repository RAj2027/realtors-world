'use client';

import { motion, HTMLMotionProps, Variant } from 'framer-motion';
import { ReactNode } from 'react';
import { pageTransition, fadeIn, slideUp, scaleUp } from './index';
import { cn } from '@/utils/cn';

interface MotionWrapperProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  variant?: 'fade' | 'slideUp' | 'scaleUp' | 'page';
  className?: string;
  delay?: number;
}

// Explicitly define a strict type layout for the variants map to satisfy compiler checks
interface CustomVariants {
  initial?: Variant;
  animate?: {
    transition?: Record<string, unknown>;
    [key: string]: unknown;
  };
  exit?: Variant;
}

const variantsMap: Record<string, CustomVariants> = {
  fade: fadeIn,
  slideUp: slideUp,
  scaleUp: scaleUp,
  page: pageTransition,
};

export function MotionWrapper({
  children,
  variant = 'fade',
  className,
  delay = 0,
  ...props
}: MotionWrapperProps) {
  const selectedVariant = variantsMap[variant] || {};

  // Adjust delay dynamically if a custom delay value is provided
  const customVariant = delay
    ? {
        ...selectedVariant,
        animate: {
          ...selectedVariant.animate,
          transition: {
            ...selectedVariant.animate?.transition,
            delay,
          },
        },
      }
    : selectedVariant;

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      // Type assertion back to standard Framer Motion structure for the prop engine
      variants={customVariant as HTMLMotionProps<'div'>['variants']}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
