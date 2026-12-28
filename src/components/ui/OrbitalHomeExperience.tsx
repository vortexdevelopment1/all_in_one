"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  CalendarCheck2,
  CircleDot,
  Compass,
  HeartHandshake,
  Home,
  MapPin,
  ShieldCheck,
  Shirt,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ModulesStoryShowcase } from "@/components/ui/ModulesStoryShowcase";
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

const GALAXY_FAR_STARS = [
  { x: 3, y: 7, s: 1.5, o: 0.55 },
  { x: 8, y: 19, s: 2, o: 0.7 },
  { x: 12, y: 42, s: 1.5, o: 0.45 },
  { x: 15, y: 68, s: 2, o: 0.65 },
  { x: 19, y: 89, s: 1.5, o: 0.5 },
  { x: 24, y: 11, s: 2, o: 0.75 },
  { x: 28, y: 33, s: 1.5, o: 0.45 },
  { x: 31, y: 57, s: 2, o: 0.6 },
  { x: 35, y: 81, s: 1.5, o: 0.5 },
  { x: 39, y: 24, s: 2, o: 0.7 },
  { x: 43, y: 48, s: 1.5, o: 0.4 },
  { x: 47, y: 73, s: 2, o: 0.65 },
  { x: 52, y: 14, s: 1.5, o: 0.55 },
  { x: 56, y: 39, s: 2, o: 0.7 },
  { x: 60, y: 64, s: 1.5, o: 0.45 },
  { x: 64, y: 88, s: 2, o: 0.6 },
  { x: 68, y: 21, s: 1.5, o: 0.55 },
  { x: 72, y: 46, s: 2, o: 0.75 },
  { x: 76, y: 71, s: 1.5, o: 0.5 },
  { x: 81, y: 12, s: 2, o: 0.65 },
  { x: 85, y: 36, s: 1.5, o: 0.45 },
  { x: 89, y: 61, s: 2, o: 0.7 },
  { x: 93, y: 83, s: 1.5, o: 0.55 },
  { x: 96, y: 27, s: 2, o: 0.65 },
  { x: 6, y: 53, s: 1.5, o: 0.5 },
  { x: 17, y: 29, s: 2, o: 0.6 },
  { x: 41, y: 93, s: 1.5, o: 0.55 },
  { x: 58, y: 6, s: 2, o: 0.7 },
  { x: 74, y: 91, s: 1.5, o: 0.5 },
  { x: 91, y: 49, s: 2, o: 0.65 },
] as const;

const GALAXY_NEAR_STARS = [
  { x: 5, y: 26, s: 3, glow: false, warm: false },
  { x: 11, y: 76, s: 3.5, glow: true, warm: false },
  { x: 18, y: 15, s: 2.5, glow: false, warm: false },
  { x: 22, y: 51, s: 3, glow: true, warm: false },
  { x: 29, y: 86, s: 3, glow: false, warm: false },
  { x: 34, y: 18, s: 3.5, glow: true, warm: false },
  { x: 37, y: 67, s: 4.5, glow: true, warm: true },
  { x: 45, y: 29, s: 2.5, glow: false, warm: false },
  { x: 54, y: 82, s: 3, glow: true, warm: false },
  { x: 62, y: 17, s: 3.5, glow: true, warm: false },
  { x: 66, y: 56, s: 2.5, glow: false, warm: false },
  { x: 71, y: 31, s: 3, glow: true, warm: false },
  { x: 78, y: 79, s: 4, glow: true, warm: true },
  { x: 83, y: 22, s: 3, glow: false, warm: false },
  { x: 87, y: 63, s: 3.5, glow: true, warm: false },
  { x: 94, y: 16, s: 2.5, glow: false, warm: false },
  { x: 95, y: 72, s: 3, glow: true, warm: false },
  { x: 14, y: 44, s: 2.5, glow: false, warm: false },
  { x: 49, y: 9, s: 3, glow: true, warm: false },
  { x: 79, y: 47, s: 2.5, glow: false, warm: false },
] as const;

const RING_MODULES = [
  { id: "circles", radiusPct: 47, angleDeg: 325 },
  { id: "borrow-and-lend", radiusPct: 47, angleDeg: 215 },
  { id: "my-wardrobe", radiusPct: 39, angleDeg: 115 },
  { id: "check-warranty", radiusPct: 39, angleDeg: 255 },
  { id: "family", radiusPct: 47, angleDeg: 45 },
  { id: "neighbourhood", radiusPct: 47, angleDeg: 145 },
] as const;

const EDGE_MODULES = [
  {
    id: "meet",
    positionClass: "left-4 top-20 lg:left-10 lg:top-24",
    sizeClass: "h-48 w-48 lg:h-56 lg:w-56",
    viewBox: "0 0 240 240",
    amoebaPath:
      "M 118 18 C 166 14, 214 48, 218 96 C 222 136, 194 162, 186 194 C 178 224, 134 232, 92 222 C 50 212, 22 178, 20 132 C 18 86, 46 24, 118 18 Z",
    outlineTransform: "translate(6, -6) rotate(4 120 120)",
    fromX: "34vw",
    fromY: "20vh",
    fromXPct: 0.34,
    fromYPct: 0.2,
    delay: 0.05,
    duration: 1.25,
  },
  {
    id: "home",
    positionClass: "right-4 top-20 lg:right-10 lg:top-24",
    sizeClass: "h-40 w-56 lg:h-48 lg:w-68",
    viewBox: "0 0 280 200",
    amoebaPath:
      "M 78 26 C 112 10, 152 24, 188 18 C 228 12, 266 42, 264 88 C 262 130, 232 174, 188 178 C 150 182, 128 156, 92 164 C 52 172, 16 140, 16 96 C 16 54, 44 42, 78 26 Z",
    outlineTransform: "translate(-8, 8) rotate(-3 140 100)",
    fromX: "-30vw",
    fromY: "18vh",
    fromXPct: -0.3,
    fromYPct: 0.18,
    delay: 0.14,
    duration: 1.25,
  },
  {
    id: "explore-and-ask",
    positionClass: "right-4 bottom-6 lg:right-12 lg:bottom-10",
    sizeClass: "h-44 w-52 lg:h-48 lg:w-60",
    viewBox: "0 0 240 210",
    amoebaPath:
      "M 110 18 C 154 12, 198 38, 214 80 C 228 118, 210 166, 170 184 C 134 200, 96 184, 58 176 C 22 168, 14 124, 28 84 C 42 44, 66 24, 110 18 Z",
    outlineTransform: "translate(-6, 6) rotate(-4 120 105)",
    fromX: "-34vw",
    fromY: "-24vh",
    fromXPct: -0.34,
    fromYPct: -0.24,
    delay: 0.36,
    duration: 1.2,
  },
  {
    id: "my-day",
    positionClass: "left-4 bottom-6 lg:left-12 lg:bottom-10",
    sizeClass: "h-48 w-48 lg:h-52 lg:w-52",
    viewBox: "0 0 230 230",
    amoebaPath:
      "M 114 20 C 158 18, 198 56, 208 104 C 216 144, 190 198, 146 210 C 108 220, 74 198, 44 184 C 14 170, 12 126, 28 88 C 44 50, 70 22, 114 20 Z",
    outlineTransform: "translate(7, -6) rotate(5 115 115)",
    fromX: "36vw",
    fromY: "-26vh",
    fromXPct: 0.36,
    fromYPct: -0.26,
    delay: 0.56,
    duration: 1.2,
  },
] as const;

export function OrbitalHomeExperience() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cosmicRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const pointerActiveRef = useRef(false);
  const wasOutOfViewRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();
  const isStageInView = useInView(stageRef, { amount: 0.35 });
  const [isConverging, setIsConverging] = useState(false);
  const [convergeTarget, setConvergeTarget] = useState<{
    x: number;
    y: number;
    cards: Record<string, { dx: number; dy: number }>;
  }>({ x: 0, y: 0, cards: {} });
  const [orbitReplayKey, setOrbitReplayKey] = useState(0);
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [hasPointerMoved, setHasPointerMoved] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (!isStageInView) {
      wasOutOfViewRef.current = true;
    } else if (wasOutOfViewRef.current) {
      wasOutOfViewRef.current = false;
      setOrbitReplayKey((prev) => prev + 1);
    }
  }, [isStageInView, shouldReduceMotion]);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothCursorX = useSpring(cursorX, { stiffness: 280, damping: 28, mass: 0.45 });
  const smoothCursorY = useSpring(cursorY, { stiffness: 280, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (shouldReduceMotion || isConverging) return;
    const timer = window.setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % TAGLINES.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isConverging, shouldReduceMotion]);

  // Track pointer inside stage; when cursor moves onto Navbar (above stage), park at top edge & stop tracking X
  useEffect(() => {
    if (shouldReduceMotion || isConverging) return;

    const handleWindowMouseMove = (e: globalThis.MouseEvent) => {
      const stageEl = stageRef.current;
      if (!stageEl) return;
      const rect = stageEl.getBoundingClientRect();
      if (e.clientY < rect.top + 72) {
        if (pointerActiveRef.current) {
          cursorY.set(72);
        }
        return;
      }
      const clampedX = Math.max(44, Math.min(rect.width - 44, e.clientX - rect.left));
      const clampedY = Math.max(72, Math.min(rect.height - 44, e.clientY - rect.top));
      cursorX.set(clampedX);
      cursorY.set(clampedY);
      if (!pointerActiveRef.current) {
        pointerActiveRef.current = true;
        setHasPointerMoved(true);
      }
    };

    window.addEventListener("mousemove", handleWindowMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleWindowMouseMove);
  }, [isConverging, shouldReduceMotion, cursorX, cursorY]);

  const handleEnter = () => {
    if (isConverging) return;
    const stageEl = stageRef.current;
    if (stageEl) {
      const rect = stageEl.getBoundingClientRect();
      const btnLocalX = pointerActiveRef.current ? cursorX.get() : rect.width / 2;
      const btnLocalY = pointerActiveRef.current ? cursorY.get() : rect.height / 2;
      const btnClientX = rect.left + btnLocalX;
      const btnClientY = rect.top + btnLocalY;

      const cards: Record<string, { dx: number; dy: number }> = {};
      for (const edge of EDGE_MODULES) {
        const el = cardRefs.current[edge.id];
        if (el) {
          const cRect = el.getBoundingClientRect();
          cards[edge.id] = {
            dx: btnClientX - (cRect.left + cRect.width / 2),
            dy: btnClientY - (cRect.top + cRect.height / 2),
          };
        }
      }

      setConvergeTarget({
        x: btnLocalX - rect.width / 2,
        y: btnLocalY - rect.height / 2,
        cards,
      });
    } else {
      setConvergeTarget({ x: 0, y: 0, cards: {} });
    }
    setIsConverging(true);
    window.setTimeout(() => {
      cosmicRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 920);
    window.setTimeout(() => {
      setIsConverging(false);
    }, 1650);
  };

  const handleStageClick = (e: MouseEvent<HTMLDivElement>) => {
    if (isConverging) return;
    if ((e.target as HTMLElement).closest("a, button")) return;
    handleEnter();
  };

  return (
    <div className="w-full overflow-x-clip">
      {/* Stage 1: White Orbital Hero */}
      <section
        aria-label="Unified Consumer Super App Interactive Showcase"
        className="relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden bg-white text-[#11131a]"
      >
        {/* Full-Width Starfield Dots */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {STAR_DOTS.map((dot, idx) => (
            <span
              key={idx}
              className="absolute rounded-full bg-[#11131a]/45"
              style={{
                left: `${dot.x}%`,
                top: `${dot.y}%`,
                width: dot.s,
                height: dot.s,
              }}
            />
          ))}
        </div>

        <div
          ref={stageRef}
          onClick={handleStageClick}
          className={cn(
            "relative flex min-h-svh w-full items-center justify-center overflow-hidden px-4 pt-16 pb-6",
            hasPointerMoved && !shouldReduceMotion ? "md:cursor-none" : ""
          )}
        >
          {/* 1. FIRST (0.05s–1.25s): 4 Corner Amoeba Cards start tiny near center & glide outward with staggered timings */}
          <div className="pointer-events-none absolute inset-0 hidden md:block">
            {EDGE_MODULES.map((edge) => {
              const mod = APP_MODULES.find((m) => m.id === edge.id);
              if (!mod) return null;
              const Icon = MODULE_ICONS[mod.id] ?? Compass;

              return (
                <motion.div
                  key={`${mod.id}-${orbitReplayKey}`}
                  ref={(el) => {
                    cardRefs.current[edge.id] = el;
                  }}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 1, scale: 0.14, x: edge.fromX, y: edge.fromY }
                  }
                  animate={
                    isConverging
                      ? {
                          scale: [1, 0.5, 0.14],
                          opacity: [1, 1, 0],
                          x: [0, convergeTarget.cards[edge.id]?.dx ?? 0],
                          y: [0, convergeTarget.cards[edge.id]?.dy ?? 0],
                        }
                      : { scale: 1, opacity: 1, x: 0, y: 0 }
                  }
                  transition={
                    isConverging
                      ? {
                          duration: 0.72,
                          ease: [0.42, 0, 0.58, 1],
                          scale: { duration: 0.72, times: [0, 0.75, 1], ease: [0.42, 0, 0.58, 1] },
                          opacity: {
                            duration: 0.72,
                            times: [0, 0.75, 1],
                            ease: [0.42, 0, 0.58, 1],
                          },
                        }
                      : {
                          duration: edge.duration,
                          delay: edge.delay,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  className={cn("pointer-events-auto absolute z-10", edge.positionClass)}
                >
                  <Link
                    href="/modules"
                    onClick={(e) => e.stopPropagation()}
                    className={cn(
                      "group relative flex flex-col items-center justify-center gap-2 p-8 text-center transition-transform duration-300 hover:scale-[1.04] lg:p-9",
                      edge.sizeClass
                    )}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox={edge.viewBox}
                      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_14px_30px_rgba(17,19,26,0.08)]"
                    >
                      <path
                        d={edge.amoebaPath}
                        transform={edge.outlineTransform}
                        fill="none"
                        stroke="rgba(17, 19, 26, 0.34)"
                        strokeWidth="1.35"
                      />
                      <path
                        d={edge.amoebaPath}
                        fill="#ffffff"
                        stroke="rgba(17, 19, 26, 0.18)"
                        strokeWidth="1.35"
                      />
                    </svg>
                    <div className="relative z-10 flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f4f4f6] text-[#11131a] shadow-sm transition-colors group-hover:bg-[#11131a] group-hover:text-white">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-[#686e82]">
                        {String(mod.order).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="relative z-10 px-2">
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

          {/* 2. SECOND (0.45s–0.93s): Dotted Orbital Rings cascade in outer-to-inner; expand off-screen on converge */}
          <motion.div
            key={`rings-${orbitReplayKey}`}
            animate={
              isConverging
                ? {
                    scale: 2.55,
                    opacity: [1, 1, 0],
                  }
                : {
                    scale: 1,
                    opacity: 1,
                  }
            }
            transition={
              isConverging
                ? {
                    duration: 0.78,
                    times: [0, 0.75, 1],
                    ease: [0.42, 0, 0.58, 1],
                  }
                : {
                    duration: 0.75,
                    ease: [0.16, 1, 0.3, 1],
                  }
            }
            className="pointer-events-none absolute inset-0 flex items-center justify-center pt-14"
          >
            {[270, 370, 470, 570].map((size, idx) => (
              <motion.div
                key={size}
                initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.2 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.9,
                  delay: shouldReduceMotion ? 0 : 0.45 + (3 - idx) * 0.16,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute flex items-center justify-center"
              >
                <motion.svg
                  width={size}
                  height={size}
                  viewBox={`0 0 ${size} ${size}`}
                  animate={shouldReduceMotion ? undefined : { rotate: idx % 2 === 0 ? 360 : -360 }}
                  transition={{
                    duration: 18 + idx * 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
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
              </motion.div>
            ))}
          </motion.div>

          {/* 3. THIRD (0.95s+): 6 Orbiting Module Badges appear onto settled rings & rotate */}
          <motion.div
            key={`orbit-badges-${orbitReplayKey}`}
            initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.28 }}
            animate={
              shouldReduceMotion || isConverging
                ? isConverging
                  ? {
                      scale: [1, 0.4, 0.1],
                      opacity: [1, 1, 0],
                      x: convergeTarget.x,
                      y: convergeTarget.y,
                    }
                  : { scale: 1, opacity: 1, x: 0, y: 0 }
                : { rotate: 360, opacity: 1, scale: 1, x: 0, y: 0 }
            }
            transition={
              isConverging
                ? { duration: 0.72, times: [0, 0.75, 1], ease: [0.42, 0, 0.58, 1] }
                : {
                    opacity: { duration: 0.55, delay: 0.95 },
                    scale: { duration: 0.85, delay: 0.95, ease: [0.16, 1, 0.3, 1] },
                    rotate: { duration: 28, repeat: Infinity, ease: "linear" },
                  }
            }
            className="pointer-events-none absolute inset-0 hidden items-center justify-center pt-14 md:flex"
          >
            <div className="relative h-[570px] w-[570px]">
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
                      onClick={(e) => e.stopPropagation()}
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
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{
              scale: isConverging ? 0.9 : 1,
              opacity: isConverging ? 0 : 1,
              y: 0,
            }}
            transition={{
              duration: isConverging ? 0.16 : 0.7,
              delay: isConverging ? 0 : 0.55,
            }}
            className="relative z-10 mx-auto flex max-w-md flex-col items-center text-center"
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
                  className="bg-gradient-to-r from-[#3b28cc] via-[#6d5ef2] to-[#3b28cc] bg-clip-text font-display text-[clamp(1.6rem,3.1vw,2.65rem)] font-medium leading-[1.15] tracking-[-0.03em] text-transparent"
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
                  onClick={(e) => e.stopPropagation()}
                  className="rounded-full border border-[#11131a]/12 bg-white/95 px-3 py-1.5 font-display text-xs font-semibold text-[#11131a] shadow-sm"
                >
                  {mod.name}
                </Link>
              ))}
            </div>

            {/* Touch/Mobile "Click to Enter" button (desktop uses cursor follower below) */}
            <motion.button
              type="button"
              onClick={handleEnter}
              initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 1.15 }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "mt-8 flex h-18 w-18 cursor-pointer flex-col items-center justify-center rounded-full bg-[#11131a] text-center text-[11px] font-medium leading-tight text-white shadow-[0_14px_34px_-6px_rgba(17,19,26,0.38)] transition-colors hover:bg-primary",
                hasPointerMoved && !shouldReduceMotion ? "md:hidden" : "md:mt-6"
              )}
            >
              <span>Click to</span>
              <span>Enter</span>
            </motion.button>
          </motion.div>

          {/* Cursor-Following "Click to Enter" Circle (clean black circle — blue ring animates ONLY on click) */}
          {hasPointerMoved && !shouldReduceMotion && !isConverging ? (
            <motion.div
              aria-hidden="true"
              style={{
                left: smoothCursorX,
                top: smoothCursorY,
              }}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              className="pointer-events-none absolute z-30 hidden h-20 w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-[#11131a] text-center text-[11px] font-medium leading-tight text-white shadow-[0_14px_34px_-6px_rgba(17,19,26,0.38)] md:flex"
            >
              <span>Click to</span>
              <span>Enter</span>
            </motion.div>
          ) : null}

          {/* Converging Compact Circle ("All 10 modules coming together") — rounded blue ring draws on click */}
          {isConverging ? (
            <motion.div
              style={
                hasPointerMoved && !shouldReduceMotion
                  ? { left: smoothCursorX, top: smoothCursorY }
                  : undefined
              }
              initial={{ scale: 0.85, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "pointer-events-none absolute z-30 flex h-24 w-24 items-center justify-center rounded-full bg-[#11131a] p-2 text-center text-[11px] font-medium leading-tight text-white shadow-[0_14px_34px_-6px_rgba(17,19,26,0.45)] sm:h-26 sm:w-26",
                hasPointerMoved && !shouldReduceMotion ? "-translate-x-1/2 -translate-y-1/2" : ""
              )}
            >
              <svg
                viewBox="0 0 100 100"
                className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
              >
                <motion.circle
                  cx="50"
                  cy="50"
                  r="47"
                  fill="none"
                  stroke="#3b5bff"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
              <span>
                All 10 modules
                <br />
                coming
                <br />
                together
              </span>
            </motion.div>
          ) : null}
        </div>
      </section>

      {/* Stage 2: Cosmic Dark Reveal (accessible both on scroll and via "Click to Enter") */}
      <section
        ref={cosmicRef}
        aria-label="Unified Consumer Super App Cosmic Vision"
        className="relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden bg-[#030308] px-4 py-24 text-center text-white"
      >
        {/* Subtle Deep-Space Galaxy Nebula Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(69, 48, 179, 0.22) 0%, rgba(18, 13, 46, 0.14) 38%, rgba(3, 3, 8, 0) 72%)",
          }}
        />

        {/* Far Galaxy Star Layer — Slow Motion Drift */}
        <motion.div
          aria-hidden="true"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: ["-2%", "2%", "-2%"],
                  y: ["2%", "-3%", "2%"],
                  scale: [1, 1.07, 1],
                }
          }
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -inset-8"
        >
          {GALAXY_FAR_STARS.map((star, idx) => (
            <span
              key={idx}
              className="absolute rounded-full bg-white"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: star.s,
                height: star.s,
                opacity: star.o,
              }}
            />
          ))}
        </motion.div>

        {/* Near Galaxy Star Layer — Slow Motion Parallax & Soft Glow */}
        <motion.div
          aria-hidden="true"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: ["2.5%", "-2.5%", "2.5%"],
                  y: ["3.5%", "-4%", "3.5%"],
                  scale: [1, 1.12, 1],
                }
          }
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -inset-8"
        >
          {GALAXY_NEAR_STARS.map((star, idx) => (
            <span
              key={idx}
              className="absolute rounded-full"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: star.s,
                height: star.s,
                backgroundColor: star.warm ? "#ffd29d" : "#ffffff",
                opacity: star.warm ? 0.9 : 0.85,
                boxShadow: star.glow
                  ? star.warm
                    ? "0 0 12px 3px rgba(255, 180, 96, 0.7)"
                    : "0 0 10px 2px rgba(255, 255, 255, 0.55)"
                  : undefined,
              }}
            />
          ))}
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex w-full flex-col items-center justify-center"
        >
          <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-white/75">
            THE FUTURE IS TODAY
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white">
            One App. Every Part of Your Life.
          </h2>

          {/* Central Amoeba Portal Window with Rotating Contour & Smoky Nebula */}
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    y: [0, -6, 0],
                    scale: [1, 1.025, 1],
                  }
            }
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
            className="relative mt-8 flex h-68 w-68 items-center justify-center sm:h-76 sm:w-76"
          >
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

            {/* Slowly rotating outer amoeba contour loop */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 280 280"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              <path
                d="M 136 22 C 190 16, 246 56, 254 114 C 262 164, 232 226, 176 246 C 128 264, 72 246, 38 206 C 6 168, 12 106, 44 64 C 72 28, 94 26, 136 22 Z"
                transform="translate(-4, -4) rotate(-6 140 140)"
                fill="none"
                stroke="rgba(124, 110, 246, 0.78)"
                strokeWidth="1.5"
              />
            </motion.svg>

            {/* Inner Amoeba Portal Surface */}
            <svg
              aria-hidden="true"
              viewBox="0 0 280 280"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              <path
                d="M 136 22 C 190 16, 246 56, 254 114 C 262 164, 232 226, 176 246 C 128 264, 72 246, 38 206 C 6 168, 12 106, 44 64 C 72 28, 94 26, 136 22 Z"
                fill="rgba(14, 11, 34, 0.92)"
                stroke="rgba(124, 110, 246, 0.55)"
                strokeWidth="1.75"
              />
            </svg>

            <div className="relative z-10 flex flex-col items-center justify-center px-9 text-center">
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
          </motion.div>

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
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-4 text-xs font-medium text-white/75 transition-colors hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Orbit</span>
            </button>
          </div>
        </motion.div>

        {/* Bottom Purple Wave Horizon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 z-0 h-44 w-[140%] -translate-x-1/2 rounded-[100%] bg-gradient-to-r from-[#3b28cc] via-[#6d5ef2] to-[#3b28cc] opacity-90 blur-[2px]"
        />
      </section>

      {/* Stage 3: 10 Everyday Modules Editorial Showcase */}
      <ModulesStoryShowcase />
    </div>
  );
}
