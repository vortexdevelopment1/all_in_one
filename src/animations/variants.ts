import type { Variants } from "framer-motion";
import {
  TRANSITION_BASE,
  TRANSITION_FAST,
  TRANSITION_IMAGE_REVEAL,
  TRANSITION_SLOW,
  TRANSITION_SPRING_GENTLE,
  TRANSITION_SPRING_SNAPPY,
} from "./transitions";

/* --- 1. Scroll-Triggered Fade & Slide --- */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: TRANSITION_BASE,
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_SLOW,
  },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: TRANSITION_SLOW,
  },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: TRANSITION_SLOW,
  },
};

/* --- 2. Staggered Text & Group Reveal --- */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_BASE,
  },
};

/* --- 3. Heading Masked Entrance --- */
/* Keeps opacity at 1 so SSR and delayed-JS renders never hide headings. */
export const headingReveal: Variants = {
  hidden: { y: 24 },
  visible: {
    y: 0,
    transition: TRANSITION_SLOW,
  },
};

/* --- 4. Image Reveal & Clipping --- */
export const imageClipReveal: Variants = {
  hidden: {
    clipPath: "inset(12% 0% 12% 0% round 1.25rem)",
    opacity: 0,
  },
  visible: {
    clipPath: "inset(0% 0% 0% 0% round 1.25rem)",
    opacity: 1,
    transition: TRANSITION_IMAGE_REVEAL,
  },
};

export const imageScaleReveal: Variants = {
  hidden: { scale: 1.08, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: TRANSITION_IMAGE_REVEAL,
  },
};

/* --- 5. Section Entrance --- */
export const sectionReveal: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_SLOW,
  },
};

/* --- 6. Card & Button Micro-Interactions --- */
export const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -4,
    scale: 1.01,
    transition: TRANSITION_SPRING_GENTLE,
  },
};

export const buttonInteraction = {
  hover: { scale: 1.02, transition: TRANSITION_FAST },
  tap: { scale: 0.98, transition: TRANSITION_SPRING_SNAPPY },
};

/* --- 7. Navigation Interactions --- */
export const navPanelReveal: Variants = {
  hidden: { opacity: 0, y: -8, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: TRANSITION_FAST,
  },
  exit: {
    opacity: 0,
    y: -6,
    scale: 0.98,
    transition: TRANSITION_FAST,
  },
};
