"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { PersistentPhoneStage } from "./hero/PersistentPhoneStage";
import { SceneHorizonHero } from "./hero/SceneHorizonHero";
import { SceneDynamicIslandZoom, ScenePortalOrb } from "./hero/ScenePortalAndIsland";
import { HERO_SHOWCASE_MODULES } from "./hero/hero-showcase-data";

type HeroScene = "horizon" | "wireframe" | "morph" | "showcase" | "portal" | "island";

const SCENE_DURATIONS: Record<HeroScene, number> = {
  horizon: 2200,
  wireframe: 1200,
  morph: 850,
  showcase: 3000,
  portal: 1000,
  island: 1200,
};

const SCENE_ORDER: readonly HeroScene[] = [
  "horizon",
  "wireframe",
  "morph",
  "showcase",
  "portal",
  "island",
];

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();
  const [scene, setScene] = useState<HeroScene>("horizon");
  const [moduleIndex, setModuleIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;

    const timer = window.setTimeout(() => {
      const currentIdx = SCENE_ORDER.indexOf(scene);
      const nextScene = SCENE_ORDER[(currentIdx + 1) % SCENE_ORDER.length];
      if (nextScene === "horizon") {
        setModuleIndex((prev) => (prev + 1) % HERO_SHOWCASE_MODULES.length);
      }
      setScene(nextScene);
    }, SCENE_DURATIONS[scene]);

    return () => window.clearTimeout(timer);
  }, [scene, isPaused, shouldReduceMotion]);

  const activeModule = HERO_SHOWCASE_MODULES[moduleIndex] ?? HERO_SHOWCASE_MODULES[0];
  const isPhoneStage = scene === "wireframe" || scene === "morph" || scene === "showcase";
  const isLightStage = scene === "portal" || scene === "island";

  const handleSelectModule = (idx: number) => {
    setModuleIndex(idx);
    setScene("showcase");
  };

  return (
    <div className="relative w-full bg-[#05050b]">
      {/* Fixed-Height Overlapping Animation Stage (Zero Layout Shifts) */}
      <div className="relative h-[540px] w-full overflow-hidden sm:h-[580px]">
        {/* Layer 1: Persistent Dark Cosmic Backdrop & Sweeping Horizon Arc */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#05050b]">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />
          <motion.div
            animate={{
              y: isPhoneStage ? -130 : 0,
              opacity: isLightStage ? 0 : 1,
            }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -bottom-[36rem] left-1/2 h-[42rem] w-[145%] -translate-x-1/2 rounded-[100%] border-t-2 border-[#8e7dff] bg-[#05050b] shadow-[0_-24px_100px_16px_rgba(108,86,245,0.55)]"
          />
        </div>

        {/* Layer 2: Scene A — Cosmic Horizon Editorial Hero */}
        <AnimatePresence>
          {scene === "horizon" ? (
            <motion.div
              key="layer-horizon"
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -32 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 z-10"
            >
              <SceneHorizonHero />
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Layer 3: Scenes B, C & D — One Persistent Morphing Smartphone */}
        <AnimatePresence>
          {isPhoneStage ? (
            <motion.div
              key="layer-persistent-phone"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 z-10"
            >
              <PersistentPhoneStage
                phase={scene}
                activeModule={activeModule}
                onNextModule={() =>
                  setModuleIndex((prev) => (prev + 1) % HERO_SHOWCASE_MODULES.length)
                }
              />
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Layer 4: Scenes E & F — Solid Light Overlay (Zero Grey Flash) */}
        <AnimatePresence>
          {isLightStage ? (
            <motion.div
              key="layer-light-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 z-20 bg-[#f8f7fc]"
            >
              {scene === "portal" ? <ScenePortalOrb /> : <SceneDynamicIslandZoom />}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Dedicated Non-Overlapping Sequence & 10-Module Control Bar */}
      <div className="border-t border-white/10 bg-[#080714] px-4 py-3">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Resume Hero sequence" : "Pause Hero sequence"}
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-primary text-white transition-transform hover:scale-105"
            >
              {isPaused ? (
                <Play className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Pause className="h-3 w-3" aria-hidden="true" />
              )}
            </button>
            <span className="font-mono text-xs font-medium text-white/85">
              {String(activeModule.order).padStart(2, "0")} / 10 · {activeModule.name}
            </span>
          </div>

          <div
            className="flex flex-1 items-center justify-end gap-1.5 sm:max-w-xs"
            role="tablist"
            aria-label="Select module preview"
          >
            {HERO_SHOWCASE_MODULES.map((mod, idx) => {
              const isSelected = idx === moduleIndex;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${String(mod.order).padStart(2, "0")} ${mod.name}`}
                  onClick={() => handleSelectModule(idx)}
                  className={cn(
                    "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                    isSelected ? "w-6 bg-primary" : "w-2 bg-white/25 hover:bg-white/55"
                  )}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
