'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from 'react';
import Lenis, { LenisOptions } from 'lenis';
import 'lenis/dist/lenis.css';

interface LenisContextValue {
  lenis: Lenis | null;
  lenisRef: React.RefObject<Lenis | null>;
}

const LenisContext = createContext<LenisContextValue>({
  lenis: null,
  lenisRef: { current: null },
});

/**
 * Global Lenis smooth scrolling configuration.
 * Adjust duration, easing, or sensitivity from this single location.
 */
export const lenisConfig: LenisOptions = {
  duration: 1.2,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential ease-out for premium natural feel
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  smoothWheel: true,
  touchMultiplier: 2,
};

export interface LenisProviderProps {
  children: ReactNode;
  options?: Partial<LenisOptions>;
}

/**
 * LenisProvider — Dedicated client component to initialize and manage Lenis globally.
 *
 * Mounts once at the root level (`app/layout.tsx`), manages the `requestAnimationFrame`
 * animation loop cleanly, ensures full compatibility with React Strict Mode, and prevents
 * memory leaks by properly destroying the instance when unmounted.
 */
export function LenisProvider({ children, options = {} }: LenisProviderProps) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const optionsRef = useRef(options);

  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  useEffect(() => {
    // Merge global configuration with any optional runtime overrides
    const mergedOptions: LenisOptions = {
      ...lenisConfig,
      ...optionsRef.current,
    };

    // Initialize single global Lenis instance
    const lenisInstance = new Lenis(mergedOptions);
    lenisRef.current = lenisInstance;

    // Make global instance accessible on window for GSAP ScrollTrigger / external utilities
    if (typeof window !== 'undefined') {
      (window as unknown as { lenis?: Lenis }).lenis = lenisInstance;
    }

    // Schedule state update asynchronously to avoid React 19 synchronous cascading render warning
    const timer = setTimeout(() => {
      setLenis(lenisInstance);
    }, 0);

    let rafId: number;
    function raf(time: number) {
      lenisInstance.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Clean up animation frame and destroy Lenis instance on unmount (React Strict Mode safe)
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
      lenisInstance.destroy();
      lenisRef.current = null;
      setLenis(null);
      if (
        typeof window !== 'undefined' &&
        (window as unknown as { lenis?: Lenis }).lenis === lenisInstance
      ) {
        delete (window as unknown as { lenis?: Lenis }).lenis;
      }
    };
  }, []);

  return (
    <LenisContext.Provider value={{ lenis, lenisRef }}>
      {children}
    </LenisContext.Provider>
  );
}

/**
 * Hook to access the active Lenis smooth scrolling instance.
 * Useful for pausing (`lenis.stop()`), resuming (`lenis.start()`), or programmatic scrolling (`lenis.scrollTo()`).
 */
export function useLenis(): Lenis | null {
  const context = useContext(LenisContext);
  return context.lenis || context.lenisRef.current;
}
