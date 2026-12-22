"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface PhoneMockupProps {
  children: ReactNode;
}

export function PhoneMockup({ children }: PhoneMockupProps) {
  return (
    <div className="relative mx-auto w-full max-w-[310px] sm:max-w-[335px]">
      {/* Glowing Purple/Indigo Rim Aura Behind Phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-gradient-to-b from-primary/35 via-primary/15 to-transparent opacity-80 blur-2xl"
      />

      <motion.div
        initial={{ opacity: 1, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-[2.85rem] border border-white/25 bg-gradient-to-b from-[#2f295e] via-[#191538] to-[#0b091c] p-2.5 shadow-[0_32px_80px_-12px_rgba(94,74,227,0.45)]"
      >
        {/* Dark Phone Screen Surface */}
        <div className="relative flex min-h-[455px] flex-col overflow-hidden rounded-[2.25rem] border border-white/15 bg-[#090814] p-4 sm:min-h-[485px]">
          {/* Subtle Top Screen Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.07]"
          />

          {/* Dynamic Island & Status Bar */}
          <div className="relative z-10 mb-4 flex items-center justify-between px-1">
            <span className="font-mono text-[10px] font-medium text-white/70">12:00</span>
            <div
              className="h-4 w-22 rounded-full bg-black ring-1 ring-white/15"
              aria-hidden="true"
            />
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
              <span className="h-1.5 w-3 rounded-sm bg-white/70" aria-hidden="true" />
            </span>
          </div>

          {/* Dynamic Screen Content */}
          <div className="relative z-10 flex-1">{children}</div>
        </div>
      </motion.div>
    </div>
  );
}
