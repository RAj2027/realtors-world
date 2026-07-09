import { MotionValue } from 'framer-motion';

export interface HeroAction {
  label: string;
  href: string;
}

export interface HeroContentData {
  title: string;
  subtitle: string;
  primaryAction: HeroAction;
}

export interface HeroProps {
  data?: HeroContentData;
}

export interface HeroLayerProps {
  progress?: MotionValue<number>;
}
