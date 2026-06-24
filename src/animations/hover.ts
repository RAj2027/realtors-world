import { Variants } from 'framer-motion';

export const hoverScale: Variants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
  tap: {
    scale: 0.98,
    transition: { duration: 0.1, ease: 'easeIn' },
  },
};

export const hoverLift: Variants = {
  initial: { y: 0 },
  hover: {
    y: -4,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
  tap: {
    y: 0,
    transition: { duration: 0.1, ease: 'easeIn' },
  },
};
