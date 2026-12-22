"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  VIEWPORT_ONCE,
  fadeUp,
  headingReveal,
  imageClipReveal,
  staggerContainer,
  staggerItem,
  useParallax,
} from "@/animations";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  delay?: number;
  /** Set true for above-the-fold Hero elements so they animate immediately without IntersectionObserver. */
  priority?: boolean;
}

export function Reveal({
  children,
  variants = fadeUp,
  className,
  delay = 0,
  priority = false,
}: RevealProps) {
  if (priority) {
    return (
      <motion.div
        initial={{ opacity: 1, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      transition={delay ? { delay } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  priority?: boolean;
}

export function StaggerGroup({ children, className, priority = false }: StaggerGroupProps) {
  if (priority) {
    return (
      <motion.div
        variants={staggerContainer}
        initial="visible"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div variants={staggerItem} className={className}>
      {children}
    </motion.div>
  );
}

interface MaskedHeadingProps {
  children: ReactNode;
  className?: string;
  priority?: boolean;
}

export function MaskedHeading({ children, className, priority = false }: MaskedHeadingProps) {
  if (priority) {
    return (
      <div className="overflow-hidden">
        <motion.div
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className={className}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      <motion.div
        variants={headingReveal}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  priority?: boolean;
}

export function ImageReveal({ children, className, priority = false }: ImageRevealProps) {
  if (priority) {
    return (
      <motion.div
        initial={{ opacity: 1, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className={cn("overflow-hidden rounded-lg", className)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={imageClipReveal}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={cn("overflow-hidden rounded-lg", className)}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxBoxProps {
  children: ReactNode;
  distance?: number;
  className?: string;
}

export function ParallaxBox({ children, distance = 36, className }: ParallaxBoxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const y = useParallax({ target: ref, distance });

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

export function AmbientGlow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-ambient-float pointer-events-none rounded-full blur-3xl", className)}
      style={{ background: "var(--gradient-ambient)" }}
    />
  );
}
