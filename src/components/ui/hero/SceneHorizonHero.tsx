"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function SceneHorizonHero() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-4 py-12 text-center sm:px-8">
      {/* Centered Editorial Copy & CTAs */}
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-3xl space-y-6"
      >
        <h1 className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-white">
          One App.{" "}
          <span className="bg-gradient-to-r from-[#a79bff] via-[#c7c0ff] to-[#e2a952] bg-clip-text text-transparent">
            Every Part of Your Life.
          </span>
        </h1>

        <p className="mx-auto max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
          Bring together everyday life, communities, activities, family, home management and useful
          services in one connected experience.
        </p>

        <div className="flex flex-col items-center justify-center gap-3 pt-1 sm:flex-row">
          <a
            href="#app-download"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#05050b] shadow-sm transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>Discover the App</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#modules"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-200 hover:border-white/45 hover:bg-white/10"
          >
            <span>Explore Features</span>
          </a>
        </div>

        {/* 3 Centered Value Highlights */}
        <div className="mx-auto grid max-w-lg grid-cols-3 gap-4 pt-6 text-center">
          <div>
            <p className="font-display text-lg font-semibold text-white sm:text-xl">10</p>
            <p className="text-[11px] text-white/55">Unified Modules</p>
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-white sm:text-xl">1</p>
            <p className="text-[11px] text-white/55">Connected App</p>
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-white sm:text-xl">100%</p>
            <p className="text-[11px] text-white/55">Mobile First</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
