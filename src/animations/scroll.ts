"use client";

import type { RefObject } from "react";
import { useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";

interface ParallaxOptions {
  target: RefObject<HTMLElement | null>;
  distance?: number;
}

/**
 * Computes a smooth GPU-friendly vertical parallax offset tied to scroll progress.
 * Automatically returns a static 0 offset when `prefers-reduced-motion` is enabled.
 */
export function useParallax({ target, distance = 40 }: ParallaxOptions): MotionValue<number> {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  const zeroY = useTransform(scrollYProgress, () => 0);
  const smoothY = useSpring(rawY, { stiffness: 180, damping: 30, mass: 0.5 });

  return shouldReduceMotion ? zeroY : smoothY;
}

/**
 * Returns smoothed page scroll progress in [0, 1].
 */
export function useSmoothScrollProgress(): MotionValue<number> {
  const { scrollYProgress } = useScroll();
  return useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });
}
