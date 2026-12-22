"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

/**
 * Default viewport trigger configuration for scroll-based reveals.
 * `amount: "some"` ensures tall grids/sections trigger as soon as any part enters view,
 * preventing sections from remaining hidden on mobile or fast scrolls.
 */
export const VIEWPORT_ONCE = {
  once: true,
  amount: "some",
} as const;

export const VIEWPORT_SECTION = {
  once: true,
  amount: "some",
} as const;

interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Global Framer Motion configuration wrapper.
 * Automatically respects OS-level `prefers-reduced-motion` settings.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
