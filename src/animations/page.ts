import { Variants } from 'framer-motion';
import { ANIMATION_DURATION, ANIMATION_EASING } from '@/constants/animations';

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_DURATION.normal,
      ease: ANIMATION_EASING.out,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: ANIMATION_DURATION.fast,
      ease: ANIMATION_EASING.in,
    },
  },
};
