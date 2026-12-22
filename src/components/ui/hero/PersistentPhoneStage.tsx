"use client";

import { motion } from "framer-motion";
import { ModuleDetailScreen } from "./ModuleScreenPreviews";
import type { HeroShowcaseModule } from "./hero-showcase-data";

export type PhonePhase = "wireframe" | "morph" | "showcase";

interface PersistentPhoneStageProps {
  phase: PhonePhase;
  activeModule: HeroShowcaseModule;
  onNextModule: () => void;
}

/**
 * Single persistent smartphone container across Scenes B (wireframe),
 * C (wireframe-to-UI morph), and D (zoomed dark-mode module showcase).
 * Never unmounts between these three scenes.
 */
export function PersistentPhoneStage({
  phase,
  activeModule,
  onNextModule,
}: PersistentPhoneStageProps) {
  const isWireframe = phase === "wireframe";
  const isShowcase = phase === "showcase";

  return (
    <div className="relative flex h-full w-full items-center justify-center px-4">
      {/* Persistent Smartphone Container */}
      <motion.div
        initial={{ y: 80, scale: 0.94 }}
        animate={{
          y: 0,
          scale: isShowcase ? 1.04 : 1,
        }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[310px] sm:max-w-[340px]"
      >
        {/* Outer Glowing Wireframe Blueprint Frame */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: isWireframe ? 1 : 0.12 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute -inset-2.5 rounded-[3rem] border-2 border-dashed border-[#a79bff]"
        />

        {/* Phone Hardware Bezel */}
        <div
          className="relative rounded-[2.85rem] border p-2.5 transition-colors duration-700"
          style={{
            borderColor: isWireframe ? "rgba(167, 155, 255, 0.75)" : "rgba(124, 110, 246, 0.55)",
            backgroundColor: isWireframe ? "#0b091c" : "#120f29",
            boxShadow: isShowcase
              ? "0 0 80px -10px rgba(124, 110, 246, 0.55)"
              : "0 24px 60px -15px rgba(94, 74, 227, 0.4)",
          }}
        >
          {/* Phone Screen */}
          <div className="relative flex h-[450px] flex-col overflow-hidden rounded-[2.25rem] border border-white/15 bg-[#090814] p-4 sm:h-[475px]">
            {/* Status Bar & Dynamic Island */}
            <div className="relative z-20 mb-3 flex items-center justify-between px-1">
              <span className="font-mono text-[10px] text-white/70">12:00</span>
              <div
                className="h-4 w-20 rounded-full bg-black ring-1 ring-white/20"
                aria-hidden="true"
              />
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                <span className="h-1.5 w-3 rounded-sm bg-white/70" aria-hidden="true" />
              </span>
            </div>

            {/* Inner Layered Morphing Screen */}
            <div className="relative flex-1">
              {/* Layer 1: High-Contrast Wireframe Blueprint Skeleton */}
              <motion.div
                aria-hidden="true"
                animate={{ opacity: isWireframe ? 1 : 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute inset-0 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between border-b border-[#a79bff]/30 pb-2">
                  <div className="h-4 w-12 rounded-full border border-[#a79bff]/60" />
                  <div className="h-4 w-24 rounded-full border border-[#a79bff]/70 bg-[#a79bff]/15" />
                  <div className="h-4 w-8 rounded border border-[#a79bff]/50" />
                </div>
                <div className="h-24 rounded-xl border border-dashed border-[#a79bff]/65 bg-[#a79bff]/10" />
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="h-20 rounded-xl border border-[#a79bff]/55 bg-[#a79bff]/5" />
                  <div className="h-20 rounded-xl border border-[#a79bff]/55 bg-[#a79bff]/5" />
                </div>
                <div className="h-12 rounded-xl border border-dashed border-[#a79bff]/55" />
                <div className="h-8 rounded-xl border border-[#a79bff]/45 bg-[#a79bff]/10" />
              </motion.div>

              {/* Layer 2: Live Full-Height Dark-Mode Module UI */}
              <motion.div
                animate={{ opacity: isWireframe ? 0 : 1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 h-full"
              >
                <ModuleDetailScreen moduleId={activeModule.id} onNextModule={onNextModule} />
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
