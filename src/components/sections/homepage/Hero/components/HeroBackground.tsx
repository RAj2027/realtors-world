'use client';

import { motion, useTransform, useMotionValue } from 'framer-motion';
import Image from 'next/image';
import { HERO_ASSETS } from '../Hero.constants';
import { HeroLayerProps } from '../Hero.types';

export function HeroBackground({ progress }: HeroLayerProps) {
  const fallback = useMotionValue(0);
  const y = useTransform(progress || fallback, [0, 1], ['0%', '20%']);

  return (
    <motion.div
      style={{ y, willChange: 'transform' }}
      className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none"
    >
      <Image
        src={HERO_ASSETS.background}
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
    </motion.div>
  );
}
