"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeftRight,
  ArrowRight,
  CalendarCheck2,
  CircleDot,
  Compass,
  HeartHandshake,
  Home,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Shirt,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { APP_MODULES } from "@/data/modules";
import { cn } from "@/lib/utils";

const MODULE_ICONS: Record<string, LucideIcon> = {
  meet: Users,
  circles: CircleDot,
  "my-day": CalendarCheck2,
  home: Home,
  "borrow-and-lend": ArrowLeftRight,
  "my-wardrobe": Shirt,
  "check-warranty": ShieldCheck,
  family: HeartHandshake,
  neighbourhood: MapPin,
  "explore-and-ask": Compass,
};

const TAGLINES = [
  "The future is our purpose",
  "The future is a belief",
  "The future is restless",
  "One App. Every Part of Your Life.",
] as const;

const STAR_DOTS = [
  { x: 4, y: 10, s: 2.5 },
  { x: 9, y: 34, s: 2 },
  { x: 13, y: 62, s: 3 },
  { x: 18, y: 84, s: 2 },
  { x: 23, y: 16, s: 3 },
  { x: 27, y: 46, s: 2 },
  { x: 32, y: 74, s: 2.5 },
  { x: 38, y: 12, s: 2 },
  { x: 44, y: 88, s: 2.5 },
  { x: 51, y: 8, s: 2 },
  { x: 57, y: 82, s: 3 },
  { x: 63, y: 18, s: 2 },
  { x: 68, y: 52, s: 2.5 },
  { x: 73, y: 78, s: 2 },
  { x: 79, y: 14, s: 3 },
  { x: 84, y: 42, s: 2 },
  { x: 88, y: 68, s: 2.5 },
  { x: 93, y: 24, s: 3 },
  { x: 96, y: 86, s: 2 },
  { x: 7, y: 48, s: 2 },
  { x: 21, y: 29, s: 2.5 },
  { x: 76, y: 31, s: 2.5 },
  { x: 91, y: 55, s: 2 },
  { x: 48, y: 92, s: 2 },
] as const;

/**
 * 6 modules orbit on the concentric rings (fitting cleanly inside viewport without clipping),
 * while 4 large organic module showcase pebbles anchor the far left & right sides (matching reference 00:00–00:03).
 */
const RING_MODULES = [
  { id: "circles", radiusPct: 43, angleDeg: 325 },
  { id: "borrow-and-lend", radiusPct: 43, angleDeg: 215 },
  { id: "my-wardrobe", radiusPct: 33, angleDeg: 115 },
  { id: "check-warranty", radiusPct: 33, angleDeg: 255 },
  { id: "family", radiusPct: 43, angleDeg: 45 },
  { id: "neighbourhood", radiusPct: 43, angleDeg: 145 },
] as const;

const EDGE_MODULES = [
  {
    id: "meet",
    positionClass: "left-4 top-6 lg:left-10 lg:top-8",
    radiusClass: "rounded-[2rem_2.75rem_2.25rem_3rem]",
    tintClass: "from-primary/15 via-surface to-accent/10",
  },
  {
    id: "my-day",
    positionClass: "left-4 bottom-6 lg:left-12 lg:bottom-10",
    radiusClass: "rounded-[2.75rem_2rem_3rem_2.25rem]",
    tintClass: "from-accent/15 via-surface to-primary/10",
  },
  {
    id: "home",
    positionClass: "right-4 top-6 lg:right-10 lg:top-8",
    radiusClass: "rounded-[2.5rem_2rem_2.75rem_2.25rem]",
    tintClass: "from-primary/12 via-surface to-primary/5",
  },
  {
    id: "explore-and-ask",
    positionClass: "right-4 bottom-6 lg:right-12 lg:bottom-10",
    radiusClass: "rounded-[2.25rem_3rem_2rem_2.75rem]",
    tintClass: "from-accent/12 via-surface to-primary/15",
  },
] as const;

type ExperiencePhase = "orbit" | "converge" | "cosmic";

export function OrbitalHomeExperience() {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<ExperiencePhase>("orbit");
  const [taglineIndex, setTaglineIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || phase !== "orbit") return;
    const timer = window.setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % TAGLINES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [phase, shouldReduceMotion]);

  const handleEnter = () => {
    setPhase("converge");
    window.setTimeout(() => {
      setPhase("cosmic");
    }, 750);
  };

  const isCosmic = phase === "cosmic";
  const isConverging = phase === "converge";

  return (
    <section
      aria-label="Unified Consumer Super App Interactive Showcase"
      className={cn(
        "relative flex min-h-[calc(100svh-4.5rem)] w-full flex-col items-center justify-center overflow-hidden transition-colors duration-700",
        isCosmic ? "bg-[#05050b] text-white" : "bg-white text-[#11131a]"
      )}
    >
      {/* Full-Width Starfield Dots */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {STAR_DOTS.map((dot, idx) => (
          <span
            key={idx}
            className={cn(
              "absolute rounded-full transition-colors duration-700",
              isCosmic ? "bg-white/65" : "bg-[#11131a]/30"
            )}
            style={{
              left: `${dot.x}%`,
              top: `${dot.y}%`,
              width: dot.s,
              height: dot.s,
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!isCosmic ? (
          <motion.div
            key="orbit-stage"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="relative flex min-h-[calc(100svh-4.5rem)] w-full items-center justify-center px-4 py-10"
          >
            {/* 4 Large Organic Corner Module Pebbles (filling left & right sides like reference) */}
            <div className="pointer-events-none absolute inset-0 hidden md:block">
              {EDGE_MODULES.map((edge) => {
                const mod = APP_MODULES.find((m) => m.id === edge.id);
                if (!mod) return null;
                const Icon = MODULE_ICONS[mod.id] ?? Compass;

                return (
                  <motion.div
                    key={mod.id}
                    animate={
                      isConverging
                        ? { scale: 0.2, opacity: 0, x: 0, y: 0 }
                        : { scale: 1, opacity: 1 }
                    }
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className={cn("pointer-events-auto absolute z-10", edge.positionClass)}
                  >
                    <Link
                      href="/modules"
                      className={cn(
                        "group flex w-48 flex-col gap-2 border border-[#11131a]/10 bg-gradient-to-br p-4 shadow-[0_18px_42px_-12px_rgba(17,19,26,0.12)] backdrop-blur-sm transition-all duration-300 hover:scale-[1.04] hover:border-primary/40 lg:w-56 lg:p-5",
                        edge.radiusClass,
                        edge.tintClass
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-primary shadow-sm transition-colors group-hover:bg-primary group-hover:text-white">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[10px] font-semibold text-[#686e82]">
                          {String(mod.order).padStart(2, "0")}
                        </span>
                      </div>
                      <div>
                        <p className="font-display text-sm font-semibold text-[#11131a]">
                          {mod.name}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#3f4454]">
                          {mod.description}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Concentric Dotted Orbital Rings (Sized to never clip at top/bottom) */}
            <motion.div
              animate={{
                scale: isConverging ? 2.4 : 1,
                opacity: isConverging ? 0 : 1,
              }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              {[240, 340, 440, 540].map((size, idx) => (
                <motion.svg
                  key={size}
                  width={size}
                  height={size}
                  viewBox={`0 0 ${size} ${size}`}
                  animate={shouldReduceMotion ? undefined : { rotate: idx % 2 === 0 ? 360 : -360 }}
                  transition={{
                    duration: 18 + idx * 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute"
                >
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={size / 2 - 4}
                    fill="none"
                    stroke="rgba(17, 19, 26, 0.58)"
                    strokeWidth={3.4}
                    strokeLinecap="round"
                    strokeDasharray="1 15"
                  />
                </motion.svg>
              ))}
            </motion.div>

            {/* 6 Orbiting Module Badges on the Concentric Rings */}
            <motion.div
              animate={
                shouldReduceMotion || isConverging
                  ? { scale: isConverging ? 0.12 : 1, opacity: isConverging ? 0 : 1 }
                  : { rotate: 360 }
              }
              transition={
                isConverging
                  ? { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
                  : { duration: 28, repeat: Infinity, ease: "linear" }
              }
              className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex"
            >
              <div className="relative h-[540px] w-[540px]">
                {RING_MODULES.map((item) => {
                  const mod = APP_MODULES.find((m) => m.id === item.id);
                  if (!mod) return null;
                  const rad = (item.angleDeg * Math.PI) / 180;
                  const x = 50 + item.radiusPct * Math.cos(rad);
                  const y = 50 + item.radiusPct * Math.sin(rad);
                  const Icon = MODULE_ICONS[mod.id] ?? Compass;

                  return (
                    <motion.div
                      key={mod.id}
                      animate={shouldReduceMotion || isConverging ? undefined : { rotate: -360 }}
                      transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${x}%`, top: `${y}%` }}
                    >
                      <Link
                        href="/modules"
                        className="group flex items-center gap-2 rounded-full border border-[#11131a]/12 bg-white/95 px-3.5 py-2 shadow-[0_12px_28px_-8px_rgba(17,19,26,0.14)] backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-primary/50"
                      >
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className="whitespace-nowrap font-display text-xs font-semibold text-[#11131a]">
                          {mod.name}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Center Brand Identity + Kinetic Rotating Tagline */}
            <motion.div
              animate={{
                scale: isConverging ? 0.85 : 1,
                opacity: isConverging ? 0 : 1,
              }}
              transition={{ duration: 0.45 }}
              className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center"
            >
              <p className="font-display text-xs font-bold uppercase tracking-[0.26em] text-[#11131a] sm:text-sm">
                UNIFIED CONSUMER SUPER APP
              </p>

              <div className="mt-3 flex min-h-[76px] items-center justify-center sm:min-h-[92px]">
                <AnimatePresence mode="wait">
                  <motion.h1
                    key={TAGLINES[taglineIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-gradient-to-r from-[#3b28cc] via-[#6d5ef2] to-[#3b28cc] bg-clip-text font-display text-[clamp(1.85rem,4vw,3.35rem)] font-medium leading-[1.12] tracking-[-0.03em] text-transparent"
                  >
                    {TAGLINES[taglineIndex]}
                  </motion.h1>
                </AnimatePresence>
              </div>

              {/* Mobile / Small Tablet Module Pills */}
              <div className="mt-6 flex max-w-md flex-wrap justify-center gap-2 md:hidden">
                {APP_MODULES.map((mod) => (
                  <Link
                    key={mod.id}
                    href="/modules"
                    className="rounded-full border border-[#11131a]/12 bg-white/95 px-3 py-1.5 font-display text-xs font-semibold text-[#11131a] shadow-sm"
                  >
                    {mod.name}
                  </Link>
                ))}
              </div>

              {/* "Click to Enter" Circular Trigger (upper-right of center ring, matching 00:00–00:03) */}
              <motion.button
                type="button"
                onClick={handleEnter}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 flex h-18 w-18 cursor-pointer flex-col items-center justify-center rounded-full bg-[#11131a] text-center text-[11px] font-medium leading-tight text-white shadow-[0_14px_34px_-6px_rgba(17,19,26,0.38)] transition-colors hover:bg-primary md:absolute md:-top-16 md:right-8 md:mt-0"
              >
                <span>Click to</span>
                <span>Enter</span>
              </motion.button>
            </motion.div>

            {/* Converging Smoky Rotating Center Orb (matching orbital-preview) */}
            {isConverging ? (
              <motion.div
                initial={{ scale: 0.45, opacity: 0 }}
                animate={{ scale: 1.28, opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute z-20 flex h-56 w-56 items-center justify-center"
              >
                {/* Outer Smoky Rotating Halo */}
                <motion.div
                  aria-hidden="true"
                  animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-10 rounded-full blur-2xl"
                  style={{
                    background:
                      "conic-gradient(from 0deg, rgba(124,110,246,0.65), rgba(226,169,82,0.35), rgba(59,40,204,0.7), rgba(124,110,246,0.65))",
                  }}
                />
                {/* Counter-Rotating Bold Dotted Ring */}
                <motion.svg
                  aria-hidden="true"
                  width={216}
                  height={216}
                  viewBox="0 0 216 216"
                  animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                  className="absolute"
                >
                  <circle
                    cx={108}
                    cy={108}
                    r={102}
                    fill="none"
                    stroke="rgba(124, 110, 246, 0.75)"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeDasharray="2 12"
                  />
                </motion.svg>
                {/* Inner Core */}
                <div
                  className="relative flex h-40 w-40 items-center justify-center rounded-full text-center text-xs font-semibold text-white"
                  style={{
                    background: "radial-gradient(circle, #4e3ce6 0%, #2a1d99 75%, #19125e 100%)",
                    boxShadow: "0 0 60px 16px rgba(94, 74, 227, 0.55)",
                  }}
                >
                  All 10 modules
                  <br />
                  coming together
                </div>
              </motion.div>
            ) : null}
          </motion.div>
        ) : (
          /* Stage 2: Cosmic Dark Reveal (matching recording 00:06–00:07) */
          <motion.div
            key="cosmic-stage"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex w-full flex-col items-center justify-center px-4 py-16 text-center"
          >
            <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-white/75">
              THE FUTURE IS TODAY
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white">
              One App. Every Part of Your Life.
            </h2>

            {/* Central Circular Portal Window with Smoky Rotating Nebula */}
            <div className="relative mt-8 flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
              <motion.div
                aria-hidden="true"
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -inset-8 rounded-full blur-2xl"
                style={{
                  background:
                    "conic-gradient(from 0deg, rgba(124,110,246,0.55), rgba(59,40,204,0.2), rgba(226,169,82,0.35), rgba(124,110,246,0.55))",
                }}
              />
              <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full border-2 border-primary/60 bg-[#0e0b22]/92 p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[var(--tracking-wide)] text-accent">
                  10 Modules · 1 Hub
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-white">
                  Unified Mobile Ecosystem
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                  Social, Circles, My Day, Home, Borrow &amp; Lend, Wardrobe, Warranties, Family,
                  Neighbourhood &amp; AI.
                </p>
              </div>
            </div>

            {/* Route Actions to Dedicated Pages */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/modules"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#05050b] transition-transform hover:scale-[1.03]"
              >
                <span>Explore All 10 Modules</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <span>About the Platform</span>
              </Link>
              <button
                type="button"
                onClick={() => setPhase("orbit")}
                className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-4 text-xs font-medium text-white/75 transition-colors hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay Orbit</span>
              </button>
            </div>

            {/* Bottom Purple Wave Horizon */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/2 -z-10 h-44 w-[140%] -translate-x-1/2 rounded-[100%] bg-gradient-to-r from-[#3b28cc] via-[#6d5ef2] to-[#3b28cc] opacity-90 blur-[2px]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
