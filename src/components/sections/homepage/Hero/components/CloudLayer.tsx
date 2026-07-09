'use client';

import { motion, useTransform, useMotionValue } from 'framer-motion';
import Image from 'next/image';
import { HERO_ASSETS } from '../Hero.constants';
import { HeroLayerProps } from '../Hero.types';

export function CloudLayer({ progress }: HeroLayerProps) {
  const fallback = useMotionValue(0);
  const y = useTransform(progress || fallback, [0, 1], ['0%', '35%']);

  return (
    <motion.div
      style={{ y, willChange: 'transform' }}
      className="absolute inset-0 z-10 overflow-visible select-none pointer-events-none"
    >
      {/* Left Cloud Layer — enters from left edge near the top of the Hero */}
      <div className="absolute top-[22%] sm:top-[25%] -left-[25vw] sm:-left-[18vw] lg:-left-[14vw] w-[85vw] sm:w-[65vw] lg:w-[52vw] max-w-[900px] h-[30vh] sm:h-[40vh] lg:h-[45vh] pointer-events-none">
        <Image
          src={HERO_ASSETS.cloud}
          alt=""
          fill
          className="object-contain object-right"
          sizes="(max-width: 768px) 85vw, 52vw"
        />
      </div>

      {/* Right Cloud Layer — enters from right edge near the top of the Hero */}
      <div className="absolute top-[18%] sm:top-[20%] -right-[25vw] sm:-right-[18vw] lg:-right-[14vw] w-[75vw] sm:w-[55vw] lg:w-[44vw] max-w-[750px] h-[25vh] sm:h-[35vh] lg:h-[40vh] pointer-events-none">
        <Image
          src={HERO_ASSETS.cloud}
          alt=""
          fill
          className="object-contain object-left"
          sizes="(max-width: 768px) 75vw, 44vw"
        />
      </div>
    </motion.div>
  );
}
