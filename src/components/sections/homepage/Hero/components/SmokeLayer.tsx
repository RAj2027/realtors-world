'use client';

import { motion, useTransform, useMotionValue } from 'framer-motion';
import Image from 'next/image';
import { HERO_ASSETS } from '../Hero.constants';
import { HeroLayerProps } from '../Hero.types';

export function SmokeLayer({ progress }: HeroLayerProps) {
  const fallback = useMotionValue(0);
  const y = useTransform(progress || fallback, [0, 1], ['55%', '15%']);

  return (
    <motion.div
      style={{ y, willChange: 'transform' }}
      className="absolute inset-x-0 bottom-0 z-[45] h-[350px] sm:h-[480px] lg:h-[600px] overflow-hidden select-none pointer-events-none"
    >
      <div className="relative w-full h-full">
        <Image
          src={HERO_ASSETS.smoke}
          alt=""
          fill
          className="object-cover object-top"
          sizes="100vw"
        />
      </div>
    </motion.div>
  );
}
