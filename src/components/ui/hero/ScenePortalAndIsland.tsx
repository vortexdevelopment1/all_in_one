"use client";

import { motion } from "framer-motion";
import { Layers } from "lucide-react";

export function ScenePortalOrb() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#f8f7fc] px-4">
      {/* Left & Right Phone Bezel Edges (cleanly framed, no grey tint) */}
      <motion.div
        aria-hidden="true"
        initial={{ x: -40 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none hidden h-[360px] w-20 rounded-r-[2.75rem] border-y-[5px] border-r-[5px] border-[#1b173a] bg-white shadow-[0_20px_50px_-15px_rgba(17,19,26,0.12)] sm:block"
      />

      {/* Luminous Radial Purple Portal Orb */}
      <motion.div
        initial={{ scale: 0.72 }}
        animate={{ scale: [0.82, 1.1, 1] }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-6 flex h-56 w-56 items-center justify-center rounded-full sm:mx-16 sm:h-72 sm:w-72"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,1) 36%, rgba(124,110,246,0.52) 62%, rgba(59,40,204,0.2) 78%, transparent 100%)",
          boxShadow: "0 0 90px 22px rgba(94, 74, 227, 0.32)",
        }}
      >
        <div className="flex h-28 w-28 items-center justify-center rounded-full border border-primary/20 bg-white shadow-sm sm:h-36 sm:w-36">
          <Layers className="h-8 w-8 text-primary" aria-hidden="true" />
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ x: 40 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none hidden h-[360px] w-20 rounded-l-[2.75rem] border-y-[5px] border-l-[5px] border-[#1b173a] bg-white shadow-[0_20px_50px_-15px_rgba(17,19,26,0.12)] sm:block"
      />
    </div>
  );
}

export function SceneDynamicIslandZoom() {
  return (
    <div className="relative flex h-full w-full items-end justify-center overflow-hidden bg-[#f8f7fc] px-4 pt-12">
      {/* Zoomed Top-of-Phone Dynamic Island View */}
      <motion.div
        initial={{ y: 36, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[430px] rounded-t-[3.25rem] border-x-[6px] border-t-[6px] border-[#1b173a] bg-white px-6 pb-16 pt-6 shadow-[0_-20px_60px_-15px_rgba(17,19,26,0.16)] sm:px-10 sm:pt-8"
      >
        <div className="mb-10 flex items-center justify-between">
          <span className="font-mono text-sm font-semibold text-[#11131a]">12:00</span>
          <div className="h-7 w-28 rounded-full bg-[#11131a]" aria-hidden="true" />
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-3 rounded-sm bg-[#11131a]" />
            <span className="h-2.5 w-4 rounded-sm bg-[#11131a]" />
          </div>
        </div>

        <div className="flex flex-col items-center space-y-4 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-sm">
            <Layers className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#11131a] sm:text-4xl">
            One App. Every Part of Your Life.
          </h2>
          <p className="max-w-xs text-sm text-[#3f4454]">
            Ten interconnected everyday modules inside one unified mobile application.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
