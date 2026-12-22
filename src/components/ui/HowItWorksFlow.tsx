"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Compass, Layers, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  TRANSITION_FAST,
  TRANSITION_SPRING_GENTLE,
  VIEWPORT_ONCE,
  staggerContainer,
  staggerItem,
} from "@/animations";
import { APP_MODULES } from "@/data/modules";
import { cn } from "@/lib/utils";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  stageTag: string;
  stageHeadline: string;
}

const STEPS: readonly ProcessStep[] = [
  {
    number: "01",
    title: "Discover Your Needs",
    description:
      "Explore the 10 consumer modules covering social discovery, communities, daily planning, home management, family, wardrobe, warranties and neighbourhood services.",
    icon: Compass,
    stageTag: "Website Overview",
    stageHeadline: "10 Everyday Modules Organized by Real Life",
  },
  {
    number: "02",
    title: "One Unified Platform",
    description:
      "Understand how these different everyday-life needs are brought together within one mobile application.",
    icon: Layers,
    stageTag: "Connected Architecture",
    stageHeadline: "One Shared Hub Across Every Module",
  },
  {
    number: "03",
    title: "Manage Through the Mobile App",
    description:
      "The mobile application is where users will access and use the actual platform features.",
    icon: Smartphone,
    stageTag: "Mobile Experience",
    stageHeadline: "Interactive Operations Inside the Mobile App",
  },
];

export function HowItWorksFlow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = STEPS[activeIndex] ?? STEPS[0];

  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left: Interactive 3-Stage Selector */}
      <motion.ol
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="flex flex-col justify-between gap-4 lg:col-span-6"
      >
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === activeIndex;
          return (
            <motion.li key={step.number} variants={staggerItem}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "group relative flex w-full cursor-pointer items-start gap-4 rounded-[var(--radius-xl)] border p-5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:p-6",
                  isActive
                    ? "border-primary/40 bg-surface shadow-[var(--shadow-md)]"
                    : "border-border-subtle bg-surface/60 hover:border-border hover:bg-surface"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="how-it-works-bar"
                    transition={TRANSITION_SPRING_GENTLE}
                    className="absolute bottom-4 left-0 top-4 w-1 rounded-r-full bg-primary"
                  />
                ) : null}

                <span
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] transition-colors",
                    isActive ? "bg-primary text-foreground-inverse" : "bg-primary-soft text-primary"
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-primary">
                      {step.number}
                    </span>
                    <h3 className="font-display text-[length:var(--text-h3)] font-semibold text-foreground">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-[var(--leading-relaxed)] text-foreground-secondary sm:text-base">
                    {step.description}
                  </p>
                </div>
              </button>
            </motion.li>
          );
        })}
      </motion.ol>

      {/* Right: Conceptual Stage Preview */}
      <div
        className="relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-showcase-border)] p-6 text-[var(--color-showcase-text)] shadow-[var(--shadow-lg)] sm:p-8 lg:col-span-6"
        style={{ background: "var(--gradient-showcase)" }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.number}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={TRANSITION_FAST}
            className="flex h-full flex-col justify-between gap-6"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[var(--tracking-wide)] text-white/85">
                  Stage {activeStep.number} · {activeStep.stageTag}
                </span>
                <span className="font-mono text-xs text-white/60">0{activeIndex + 1} / 03</span>
              </div>
              <h4 className="font-display text-xl font-semibold text-white sm:text-2xl">
                {activeStep.stageHeadline}
              </h4>
            </div>

            {/* Stage-Specific Illustrative Visual */}
            {activeIndex === 0 ? (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-2">
                {APP_MODULES.slice(0, 8).map((mod) => (
                  <div
                    key={mod.id}
                    className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/90"
                  >
                    <span className="truncate font-medium">{mod.name}</span>
                    <span className="font-mono text-[10px] text-white/55">
                      {String(mod.order).padStart(2, "0")}
                    </span>
                  </div>
                ))}
              </div>
            ) : null}

            {activeIndex === 1 ? (
              <div className="space-y-3 rounded-[var(--radius-lg)] border border-white/10 bg-white/5 p-5">
                <div className="flex flex-wrap gap-2">
                  {["Social", "Daily", "Home", "Family", "Local", "AI"].map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 pt-2 text-xs text-white/80">
                  <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Connected seamlessly inside one unified mobile platform</span>
                </div>
              </div>
            ) : null}

            {activeIndex === 2 ? (
              <div className="space-y-3 rounded-[var(--radius-lg)] border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white">
                    <Smartphone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      Mobile Application
                    </p>
                    <p className="text-xs text-white/70">Coming soon for everyday use</p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-white/75">
                  This website serves as an introduction to our product vision. All actual module
                  operations are performed inside the mobile application.
                </p>
              </div>
            ) : null}

            {/* Stage Progress Dots */}
            <div className="flex items-center gap-2 pt-2">
              {STEPS.map((s, idx) => (
                <button
                  key={s.number}
                  type="button"
                  aria-label={`View stage ${s.number}: ${s.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                    idx === activeIndex ? "w-8 bg-white" : "w-3 bg-white/25 hover:bg-white/45"
                  )}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
