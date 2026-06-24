import { Variants } from 'framer-motion';
import { ANIMATION_DURATION, ANIMATION_EASING } from '@/constants/animations';

export const scaleUp: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: ANIMATION_DURATION.normal,
      ease: ANIMATION_EASING.out,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: {
      duration: ANIMATION_DURATION.fast,
      ease: ANIMATION_EASING.in,
    },
  },
};

export const scaleDown: Variants = {
  initial: { opacity: 0, scale: 1.05 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: ANIMATION_DURATION.normal,
      ease: ANIMATION_EASING.out,
    },
  },
  exit: {
    opacity: 0,
    scale: 1.05,
    transition: {
      duration: ANIMATION_DURATION.fast,
      ease: ANIMATION_EASING.in,
    },
  },
};
