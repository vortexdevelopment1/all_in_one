import type { Transition } from "framer-motion";

/**
 * Curated easing curves inspired by refined editorial motion.
 * Avoids harsh linear stops and excessive bounce.
 */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT_SMOOTH = [0.65, 0, 0.35, 1] as const;

export const TRANSITION_FAST: Transition = {
  duration: 0.2,
  ease: EASE_SMOOTH,
};

export const TRANSITION_BASE: Transition = {
  duration: 0.45,
  ease: EASE_OUT_EXPO,
};

export const TRANSITION_SLOW: Transition = {
  duration: 0.72,
  ease: EASE_OUT_EXPO,
};

export const TRANSITION_IMAGE_REVEAL: Transition = {
  duration: 0.85,
  ease: EASE_OUT_EXPO,
};

export const TRANSITION_SPRING_GENTLE: Transition = {
  type: "spring",
  stiffness: 240,
  damping: 28,
  mass: 0.9,
};

export const TRANSITION_SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 30,
  mass: 0.7,
};
