// Mirrors animation tokens defined in CSS
export const ANIMATION_DURATION = {
  fast: 0.15, // seconds for framer-motion
  normal: 0.3,
  slow: 0.5,
};

export const ANIMATION_EASING = {
  inOut: [0.4, 0, 0.2, 1] as const, // cubic-bezier equivalent
  out: [0, 0, 0.2, 1] as const,
  in: [0.4, 0, 1, 1] as const,
};
