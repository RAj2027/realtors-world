'use client';

import { motion, useTransform, useMotionValue } from 'framer-motion';
import Image from 'next/image';
import { HERO_ASSETS } from '../Hero.constants';
import { HeroLayerProps } from '../Hero.types';

export function HeroImage({ progress }: HeroLayerProps) {
  const fallback = useMotionValue(0);
  const y = useTransform(progress || fallback, [0, 1], ['55%', '15%']);

  return (
    <motion.div
      style={{ y, x: '-50%', willChange: 'transform' }}
      className="absolute bottom-0 left-1/2 z-40 w-[140vw] sm:w-[120vw] lg:w-[100vw] max-w-[1800px] h-[55vh] sm:h-[75vh] lg:h-[90vh] overflow-hidden select-none pointer-events-none flex items-start justify-center"
    >
      <div className="relative w-full h-full">
        <Image
          src={HERO_ASSETS.house}
          alt="Architectural Feature Property"
          fill
          priority
          className="object-cover object-top"
          sizes="(max-width: 1400px) 100vw, 1800px"
        />
      </div>
    </motion.div>
  );
}
