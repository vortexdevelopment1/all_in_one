"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Seamless 2-cycle sine wave path (0..2880) so translating x from 0% to -50%
 * loops continuously without any seam, matching the reference dual-wave motion.
 */
const FILLED_WAVE_PATH =
  "M 0 36 C 240 10, 480 10, 720 36 C 960 62, 1200 62, 1440 36 C 1680 10, 1920 10, 2160 36 C 2400 62, 2640 62, 2880 36 L 2880 80 L 0 80 Z";

const OUTLINE_WAVE_PATH =
  "M 0 38 C 240 62, 480 62, 720 38 C 960 14, 1200 14, 1440 38 C 1680 62, 1920 62, 2160 38 C 2400 14, 2640 14, 2880 38";

export function FooterWave() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-full left-0 h-12 w-full overflow-hidden sm:h-16"
    >
      {/* Primary filled wave matching footer background color */}
      <motion.svg
        viewBox="0 0 2880 80"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-full w-[200%] text-background-inverse"
        animate={shouldReduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <path d={FILLED_WAVE_PATH} fill="currentColor" />
      </motion.svg>

      {/* Secondary thin contour wave oscillating across the filled wave */}
      <motion.svg
        viewBox="0 0 2880 80"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-full w-[200%]"
        animate={shouldReduceMotion ? undefined : { x: ["-50%", "0%"] }}
        transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
      >
        <path
          d={OUTLINE_WAVE_PATH}
          fill="none"
          stroke="rgba(130, 136, 158, 0.48)"
          strokeWidth="1.5"
        />
      </motion.svg>
    </div>
  );
}
