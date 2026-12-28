"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { Container } from "@/components/common/Container";
import { APP_MODULES } from "@/data/modules";
import { cn } from "@/lib/utils";
import type { AppModule } from "@/types";

/**
 * Distinct asymmetric organic amoeba paths (viewBox 0..300) with offset contour
 * transforms matching the reference editorial showcase silhouettes.
 */
const AMOEBA_SHAPES = [
  {
    path: "M 148 24 C 216 14, 276 52, 282 126 C 288 194, 238 256, 174 268 C 118 278, 86 240, 48 214 C 12 188, 16 118, 44 72 C 70 30, 96 32, 148 24 Z",
    outlineTransform: "translate(-12, -8) rotate(-10 150 150)",
  },
  {
    path: "M 94 34 C 144 12, 198 38, 238 30 C 278 22, 292 76, 280 144 C 268 208, 224 268, 164 266 C 112 264, 92 220, 52 216 C 14 212, 14 152, 28 102 C 42 54, 56 50, 94 34 Z",
    outlineTransform: "translate(12, -6) rotate(9 150 150)",
  },
  {
    path: "M 154 22 C 218 26, 274 68, 278 134 C 282 198, 236 254, 178 272 C 126 288, 76 250, 40 212 C 8 176, 18 108, 52 64 C 82 26, 108 18, 154 22 Z",
    outlineTransform: "translate(-10, 10) rotate(-8 150 150)",
  },
  {
    path: "M 134 26 C 194 12, 258 46, 278 108 C 296 164, 260 226, 206 256 C 154 284, 96 266, 52 228 C 12 194, 20 124, 46 76 C 70 34, 88 36, 134 26 Z",
    outlineTransform: "translate(10, 8) rotate(11 150 150)",
  },
] as const;

function ModuleAmoebaVisual({
  mod,
  index,
  shouldReduceMotion,
}: {
  mod: AppModule;
  index: number;
  shouldReduceMotion: boolean | null;
}) {
  const shape = AMOEBA_SHAPES[index % AMOEBA_SHAPES.length];

  return (
    <div className="group relative mx-auto flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96 lg:h-[27rem] lg:w-[27rem]">
      {/* Thin offset purple-indigo amoeba contour loop gently floating up & down at all times */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 300 300"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [9, -9, 9],
                rotate: [-2.5, 2.5, -2.5],
              }
        }
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <path
          d={shape.path}
          transform={shape.outlineTransform}
          fill="none"
          stroke="rgba(109, 94, 242, 0.55)"
          strokeWidth="1.4"
        />
      </motion.svg>

      {/* SVG ClipPath Definition */}
      <svg aria-hidden="true" viewBox="0 0 300 300" className="absolute h-0 w-0">
        <defs>
          <clipPath id={`amoeba-clip-${mod.id}`} clipPathUnits="objectBoundingBox">
            <path d={shape.path} transform="scale(0.003333, 0.003333)" />
          </clipPath>
        </defs>
      </svg>

      {/* Full-Bleed Editorial Image Clipped Inside Organic Amoeba — gently bobbing up & down */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { y: [-8, 8, -8] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 h-full w-full overflow-hidden bg-[#f4f1ff]"
        style={{ clipPath: `url(#amoeba-clip-${mod.id})` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/images/modules/${mod.id}.jpg`}
          alt={`${mod.name} — ${mod.description}`}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </motion.div>
    </div>
  );
}

export function ModulesStoryShowcase() {
  const trackRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIdx = Math.min(
      APP_MODULES.length - 1,
      Math.max(0, Math.floor(latest * APP_MODULES.length))
    );
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  });

  const scrollToModule = (idx: number) => {
    const trackEl = trackRef.current;
    if (!trackEl) return;
    const rect = trackEl.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, trackEl.offsetHeight - window.innerHeight);
    const targetY = trackTop + ((idx + 0.5) / APP_MODULES.length) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      ref={trackRef}
      id="modules-showcase"
      aria-label="10 Everyday Modules Editorial Showcase"
      className="relative w-full bg-white text-[#11131a] md:h-[580vh]"
    >
      {/* Desktop/Tablet Sticky Stage with Smooth Overlapping Crossfade */}
      <div className="hidden md:sticky md:top-0 md:flex md:h-svh md:w-full md:items-center md:overflow-hidden md:bg-white">
        <Container size="wide" className="relative flex items-center">
          <div className="grid w-full pr-14">
            {APP_MODULES.map((mod, idx) => {
              const isActive = activeIndex === idx;
              const isPast = idx < activeIndex;

              return (
                <motion.div
                  key={mod.id}
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                  }}
                  transition={{
                    duration: isActive ? 0.52 : 0.28,
                    delay: isActive ? 0.14 : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={cn(
                    "col-start-1 row-start-1 grid items-center gap-10 lg:grid-cols-12 lg:gap-12",
                    isActive ? "pointer-events-auto z-10" : "pointer-events-none z-0"
                  )}
                >
                  {/* Left Side: Smooth vertical glide matching reference */}
                  <motion.div
                    initial={false}
                    animate={shouldReduceMotion ? { y: 0 } : { y: isActive ? 0 : isPast ? 42 : 52 }}
                    transition={{
                      duration: isActive ? 0.62 : 0.32,
                      delay: isActive ? 0.14 : 0,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="space-y-5 lg:col-span-5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-6 items-center justify-center rounded-full bg-primary-soft px-2.5 font-mono text-[11px] font-bold text-primary">
                        {String(mod.order).padStart(2, "0")}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                        {mod.category}
                      </span>
                    </div>

                    <h3 className="bg-gradient-to-r from-[#11131a] via-[#271b70] to-[#4e3ce6] bg-clip-text font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-transparent">
                      {mod.name}
                    </h3>

                    <p className="max-w-md text-[clamp(1.05rem,1.45vw,1.25rem)] font-normal leading-[1.6] text-[#3a3f52]">
                      {mod.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {mod.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-[#f7f5ff] px-3.5 py-1.5 text-xs font-medium text-[#3b28cc]"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-primary"
                            aria-hidden="true"
                          />
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Right Side: Smooth scale + float Amoeba Visual */}
                  <motion.div
                    initial={false}
                    animate={shouldReduceMotion ? { scale: 1 } : { scale: isActive ? 1 : 0.95 }}
                    transition={{
                      duration: isActive ? 0.65 : 0.32,
                      delay: isActive ? 0.14 : 0,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="lg:col-span-7"
                  >
                    <ModuleAmoebaVisual
                      mod={mod}
                      index={idx}
                      shouldReduceMotion={shouldReduceMotion}
                    />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Right-Edge Vertical Dotted Progress Rail */}
          <aside
            aria-label="Modules scroll progress"
            className="pointer-events-auto absolute top-1/2 right-2 -translate-y-1/2"
          >
            <div className="relative flex flex-col items-center gap-3.5 py-2">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-2 left-1/2 -translate-x-1/2 border-l-2 border-dotted border-[#11131a]/20"
              />
              {APP_MODULES.map((mod, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => scrollToModule(idx)}
                    aria-label={`Jump to ${mod.name}`}
                    title={`${String(mod.order).padStart(2, "0")} · ${mod.name}`}
                    className="relative z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-110"
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="modules-rail-active"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#11131a]/45 bg-white p-0.5 shadow-sm"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`/images/modules/${mod.id}.jpg`}
                          alt=""
                          className="h-full w-full rounded-full object-cover"
                        />
                      </motion.span>
                    ) : (
                      <span className="h-2.5 w-2.5 rounded-full bg-[#11131a]/25 transition-colors hover:bg-primary/60" />
                    )}
                  </button>
                );
              })}
            </div>
          </aside>
        </Container>
      </div>

      {/* Mobile Stacked Fallback */}
      <div className="space-y-16 py-12 md:hidden">
        <Container size="wide" className="space-y-16">
          {APP_MODULES.map((mod, idx) => (
            <div key={mod.id} className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-6 items-center justify-center rounded-full bg-primary-soft px-2.5 font-mono text-[11px] font-bold text-primary">
                    {String(mod.order).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    {mod.category}
                  </span>
                </div>
                <h3 className="bg-gradient-to-r from-[#11131a] via-[#271b70] to-[#4e3ce6] bg-clip-text font-display text-3xl font-semibold tracking-tight text-transparent">
                  {mod.name}
                </h3>
                <p className="text-base leading-relaxed text-[#3a3f52]">{mod.description}</p>
              </div>
              <ModuleAmoebaVisual mod={mod} index={idx} shouldReduceMotion={shouldReduceMotion} />
            </div>
          ))}
        </Container>
      </div>
    </section>
  );
}
