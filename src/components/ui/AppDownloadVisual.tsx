"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Smartphone, Sparkles } from "lucide-react";
import { VIEWPORT_ONCE, imageScaleReveal } from "@/animations";
import { ImageReveal, ParallaxBox } from "@/components/ui/MotionPrimitives";
import { APP_MODULES } from "@/data/modules";

export function AppDownloadVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-[420px] items-center justify-center py-2">
      {/* Secondary layered card behind phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute hidden h-[360px] w-[300px] rotate-6 rounded-[2rem] border border-white/15 bg-white/5 backdrop-blur-sm sm:block sm:translate-x-8"
      />

      <ImageReveal className="relative z-10 w-full max-w-[360px] rounded-[2rem]">
        <motion.div
          variants={imageScaleReveal}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="relative rounded-[2rem] border border-white/20 bg-[var(--color-showcase-surface)] p-3 shadow-[var(--shadow-lg)]"
        >
          <div className="rounded-[1.5rem] border border-white/10 bg-[#14112e] p-5">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white">
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="font-display text-xs font-semibold text-white">
                  Unified Super App
                </span>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-accent">
                Coming Soon
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {APP_MODULES.map((mod) => (
                <div
                  key={mod.id}
                  className="flex items-center justify-between gap-1.5 rounded-[var(--radius-sm)] border border-white/10 bg-white/5 px-2.5 py-2"
                >
                  <span className="truncate text-[11px] font-medium text-white/90">{mod.name}</span>
                  <CheckCircle2 className="h-3 w-3 shrink-0 text-primary" aria-hidden="true" />
                </div>
              ))}
            </div>

            <p className="mt-4 text-center text-[10px] font-medium tracking-wide text-white/55">
              Illustrative Mobile Preview
            </p>
          </div>
        </motion.div>
      </ImageReveal>

      <div className="pointer-events-none hidden sm:block">
        <ParallaxBox
          distance={14}
          className="absolute -left-6 bottom-8 z-20 rounded-[var(--radius-md)] border border-white/15 bg-white/10 px-3.5 py-2 shadow-[var(--shadow-md)] backdrop-blur-md"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span className="text-xs font-medium text-white">10 Modules · 1 App</span>
          </div>
        </ParallaxBox>
      </div>
    </div>
  );
}
