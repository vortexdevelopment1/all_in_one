"use client";

import { motion } from "framer-motion";
import {
  ArrowLeftRight,
  CalendarCheck2,
  CircleDot,
  Compass,
  HeartHandshake,
  Home,
  MapPin,
  ShieldCheck,
  Shirt,
  Sparkles,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { VIEWPORT_ONCE, staggerContainer, staggerItem } from "@/animations";
import { APP_MODULES } from "@/data/modules";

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

/**
 * Adapted from the previous HeroVisual orbital composition to illustrate
 * the unified 10-module Super App ecosystem inside the About section.
 */
export function AboutOrbitalShowcase() {
  return (
    <div
      className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-showcase-border)] px-5 py-8 shadow-[var(--shadow-lg)] sm:px-8 sm:py-10"
      style={{ background: "var(--gradient-showcase)" }}
    >
      {/* Orbital Glow & Concentric Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div
          className="h-[280px] w-[280px] rounded-full opacity-80 blur-3xl sm:h-[380px] sm:w-[380px]"
          style={{ background: "var(--gradient-ambient)" }}
        />
        <div className="absolute h-[260px] w-[260px] rounded-full border border-white/10 sm:h-[360px] sm:w-[360px]" />
        <div className="absolute hidden h-[480px] w-[480px] rounded-full border border-white/5 lg:block" />
      </div>

      <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12">
        {/* Left Depth Card */}
        <div className="hidden lg:col-span-3 lg:block">
          <div className="rounded-[var(--radius-lg)] border border-white/10 bg-white/5 p-4 backdrop-blur-md">
            <p className="text-[10px] font-semibold uppercase tracking-[var(--tracking-wide)] text-accent">
              Social &amp; Local
            </p>
            <p className="mt-1 font-display text-sm font-semibold text-white">
              Community &amp; Neighbourhood
            </p>
            <p className="mt-1 text-xs leading-relaxed text-white/70">
              Meet, Circles, and Neighbourhood connect people, discussions, and local services.
            </p>
          </div>
        </div>

        {/* Center 10-Module Ecosystem Grid */}
        <div className="lg:col-span-6">
          <div className="rounded-[var(--radius-xl)] border border-white/15 bg-[#14112e]/90 p-4 shadow-lg sm:p-5">
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="text-[10px] font-semibold uppercase tracking-[var(--tracking-wide)] text-accent">
                Unified Ecosystem Overview
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-white/90">
                10 Modules
              </span>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="grid grid-cols-2 gap-2"
            >
              {APP_MODULES.map((mod) => {
                const Icon = MODULE_ICONS[mod.id] ?? Sparkles;
                return (
                  <motion.div
                    key={mod.id}
                    variants={staggerItem}
                    className="flex items-center gap-2 rounded-[var(--radius-md)] border border-white/10 bg-white/5 px-2.5 py-2"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/30 text-white">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">{mod.name}</p>
                      <p className="truncate text-[10px] text-white/60">{mod.category}</p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Right Depth Card */}
        <div className="hidden lg:col-span-3 lg:block">
          <div className="rounded-[var(--radius-lg)] border border-white/10 bg-white/5 p-4 backdrop-blur-md">
            <p className="text-[10px] font-semibold uppercase tracking-[var(--tracking-wide)] text-accent">
              Daily, Home &amp; AI
            </p>
            <p className="mt-1 font-display text-sm font-semibold text-white">
              Personal &amp; Family Care
            </p>
            <p className="mt-1 text-xs leading-relaxed text-white/70">
              My Day, Home, Borrow &amp; Lend, Wardrobe, Warranties, Family, and Explore &amp; Ask.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
