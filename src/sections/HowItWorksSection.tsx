"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass, Layers, Smartphone } from "lucide-react";
import { Container } from "@/components/common/Container";
import { cn } from "@/lib/utils";

const STAGES = [
  {
    number: "01",
    eyebrow: "WEBSITE OVERVIEW",
    title: "Discover Your Needs",
    description:
      "Explore the 10 consumer modules covering social discovery, communities, daily planning, home management, family, wardrobe, warranties, and neighbourhood services.",
    image: "/images/modules/meet.jpg",
    imageAlt: "Social discovery and everyday consumer modules overview",
    icon: Compass,
    amoebaPath:
      "M 148 24 C 216 14, 276 52, 282 126 C 288 194, 238 256, 174 268 C 118 278, 86 240, 48 214 C 12 188, 16 118, 44 72 C 70 30, 96 32, 148 24 Z",
  },
  {
    number: "02",
    eyebrow: "CONNECTED ARCHITECTURE",
    title: "One Unified Platform",
    description:
      "Understand how these different everyday-life needs are brought together within one calm, cohesive mobile ecosystem instead of ten disconnected apps.",
    image: "/images/modules/explore-and-ask.jpg",
    imageAlt: "Unified platform connecting all 10 modules",
    icon: Layers,
    amoebaPath:
      "M 94 34 C 144 12, 198 38, 238 30 C 278 22, 292 76, 280 144 C 268 208, 224 268, 164 266 C 112 264, 92 220, 52 216 C 14 212, 14 152, 28 102 C 42 54, 56 50, 94 34 Z",
  },
  {
    number: "03",
    eyebrow: "MOBILE EXPERIENCE",
    title: "Manage Through the Mobile App",
    description:
      "This website introduces the product vision. The mobile application is where users will access and perform all everyday operations.",
    image: "/images/modules/my-day.jpg",
    imageAlt: "Everyday mobile application experience",
    icon: Smartphone,
    amoebaPath:
      "M 134 26 C 194 12, 258 46, 278 108 C 296 164, 260 226, 206 256 C 154 284, 96 266, 52 228 C 12 194, 20 124, 46 76 C 70 34, 88 36, 134 26 Z",
  },
] as const;

export function HowItWorksSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STAGES[activeIndex];

  return (
    <div className="w-full overflow-x-clip bg-white text-[#11131a]">
      {/* Band 1: Clean Editorial Header + Interactive 3-Stage Amoeba Showcase */}
      <section id="how-it-works" aria-label="How It Works" className="py-16 lg:py-24">
        <Container size="wide" className="space-y-14 lg:space-y-20">
          {/* Editorial Header */}
          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 lg:col-span-7"
            >
              <span className="inline-flex items-center rounded-full bg-primary-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                HOW IT WORKS
              </span>
              <h1 className="bg-gradient-to-r from-[#11131a] via-[#271b70] to-[#4e3ce6] bg-clip-text font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-transparent">
                From Discovery to Everyday Life in Three Simple Stages.
              </h1>
            </motion.div>

            <motion.p
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-base leading-relaxed text-[#3a3f52] sm:text-lg lg:col-span-5"
            >
              This website introduces the platform and its ten modules. When you are ready to use
              the product, all everyday operations take place inside the mobile application.
            </motion.p>
          </div>

          {/* Interactive Split matching Home Screen */}
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left: Clean Hairline Step List (No heavy boxes) */}
            <div className="divide-y divide-[#11131a]/10 border-y border-[#11131a]/10 lg:col-span-6">
              {STAGES.map((stage, idx) => {
                const isActive = activeIndex === idx;
                const Icon = stage.icon;

                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group relative flex w-full cursor-pointer items-start gap-5 py-7 text-left transition-colors"
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="how-it-works-active-bar"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        className="absolute top-6 bottom-6 left-0 w-0.5 rounded-full bg-primary"
                      />
                    ) : null}

                    <span
                      className={cn(
                        "ml-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors",
                        isActive
                          ? "bg-primary text-white"
                          : "bg-[#f4f4f7] text-[#5e6478] group-hover:text-[#11131a]"
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <div className="space-y-1.5">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                        {stage.number} · {stage.eyebrow}
                      </p>
                      <h2
                        className={cn(
                          "font-display text-xl font-semibold transition-colors sm:text-2xl",
                          isActive ? "text-[#11131a]" : "text-[#5e6478] group-hover:text-[#11131a]"
                        )}
                      >
                        {stage.title}
                      </h2>
                      <p className="max-w-lg text-sm leading-relaxed text-[#3a3f52] sm:text-base">
                        {stage.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Floating Amoeba Visual synced with Active Stage */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96 lg:h-[26rem] lg:w-[26rem]">
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 300 300"
                  animate={
                    shouldReduceMotion ? undefined : { y: [9, -9, 9], rotate: [-2.5, 2.5, -2.5] }
                  }
                  transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                >
                  <path
                    d={current.amoebaPath}
                    transform="translate(-12, -8) rotate(-10 150 150)"
                    fill="none"
                    stroke="rgba(109, 94, 242, 0.55)"
                    strokeWidth="1.4"
                  />
                </motion.svg>

                <svg aria-hidden="true" viewBox="0 0 300 300" className="absolute h-0 w-0">
                  <defs>
                    <clipPath id="how-amoeba-clip" clipPathUnits="objectBoundingBox">
                      <path d={current.amoebaPath} transform="scale(0.003333, 0.003333)" />
                    </clipPath>
                  </defs>
                </svg>

                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [-8, 8, -8] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10 h-full w-full overflow-hidden bg-[#f4f1ff]"
                  style={{ clipPath: "url(#how-amoeba-clip)" }}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={current.number}
                      src={current.image}
                      alt={current.imageAlt}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </motion.div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Band 2: Cosmic Galaxy CTA Band */}
      <section
        aria-label="Explore modules and mobile app"
        className="relative overflow-hidden bg-[#030308] py-20 text-center text-white lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(69, 48, 179, 0.28) 0%, rgba(18, 13, 46, 0.14) 45%, rgba(3, 3, 8, 0) 75%)",
          }}
        />
        <Container size="wide" className="relative z-10 space-y-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.26em] text-accent">
            ONE APP · EVERY PART OF YOUR LIFE
          </p>
          <h2 className="mx-auto max-w-2xl font-display text-[clamp(1.75rem,3.2vw,2.65rem)] font-semibold leading-tight text-white">
            Ready to Explore All Ten Everyday Modules?
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/modules"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#05050b] transition-transform hover:scale-[1.03]"
            >
              <span>Explore All 10 Modules</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/download"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <span>Download App</span>
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
