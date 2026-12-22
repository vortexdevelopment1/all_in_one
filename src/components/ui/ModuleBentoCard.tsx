"use client";

import { motion } from "framer-motion";
import {
  ArrowLeftRight,
  CalendarCheck2,
  CircleDot,
  HeartHandshake,
  Home,
  MapPin,
  ShieldCheck,
  Shirt,
  Sparkles,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cardHover, staggerItem } from "@/animations";
import { ModuleCardIllustration } from "@/components/ui/ModuleCardIllustration";
import { cn } from "@/lib/utils";
import type { AppModule, ModuleTone } from "@/types";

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
  "explore-and-ask": Sparkles,
};

const SURFACE_CLASSES: Record<ModuleTone, string> = {
  primary: "border-primary/20 bg-primary-soft/40 hover:border-primary/40",
  accent: "border-accent/25 bg-accent-soft/35 hover:border-accent/50",
  neutral: "border-border-subtle bg-surface hover:border-border",
};

const TONE_ICON_CLASSES: Record<ModuleTone, string> = {
  primary: "bg-primary text-foreground-inverse",
  accent: "bg-accent text-foreground-inverse",
  neutral:
    "bg-surface-muted text-foreground group-hover:bg-primary group-hover:text-foreground-inverse",
};

const TONE_BADGE_CLASSES: Record<ModuleTone, string> = {
  primary: "text-primary",
  accent: "text-accent",
  neutral: "text-muted",
};

function getGridSpanClasses(mod: AppModule, isFiltered: boolean): string {
  if (isFiltered) {
    return mod.layout === "feature" ? "md:col-span-2 lg:col-span-12" : "lg:col-span-4";
  }
  if (mod.layout === "feature") {
    return "md:col-span-2 lg:col-span-12";
  }
  if (mod.layout === "wide") {
    return "md:col-span-2 lg:col-span-6";
  }
  if (mod.order === 7 || mod.order === 8) {
    return "lg:col-span-4";
  }
  if (mod.order === 9) {
    return "md:col-span-2 lg:col-span-4";
  }
  return "lg:col-span-3";
}

interface ModuleBentoCardProps {
  module: AppModule;
  isFiltered?: boolean;
}

export function ModuleBentoCard({ module, isFiltered = false }: ModuleBentoCardProps) {
  const Icon = MODULE_ICONS[module.id] ?? Sparkles;
  const orderLabel = String(module.order).padStart(2, "0");
  const isFeature = module.layout === "feature";
  const isWide = module.layout === "wide" && !isFiltered;
  const hasIllustration = isFeature || isWide;

  return (
    <motion.article
      variants={staggerItem}
      className={cn("h-full", getGridSpanClasses(module, isFiltered))}
    >
      <motion.div
        initial="rest"
        whileHover="hover"
        variants={cardHover}
        style={isFeature ? { background: "var(--gradient-showcase)" } : undefined}
        className={cn(
          "group relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border p-6 shadow-sm transition-all duration-300 hover:shadow-[var(--shadow-card-hover)]",
          isFeature
            ? "border-[var(--color-showcase-border)] text-[var(--color-showcase-text)] lg:flex-row lg:items-center lg:gap-10 lg:p-8"
            : SURFACE_CLASSES[module.tone]
        )}
      >
        <div
          className={cn(
            "relative z-10 flex h-full flex-col justify-between gap-6",
            isWide && "sm:grid sm:grid-cols-12 sm:items-center sm:gap-6",
            isFeature && "lg:max-w-2xl"
          )}
        >
          <div className={cn("space-y-4", isWide && "sm:col-span-7")}>
            {/* Top metadata row */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] transition-transform duration-300 group-hover:scale-105",
                    isFeature ? "bg-white/15 text-white" : TONE_ICON_CLASSES[module.tone]
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p
                    className={cn(
                      "text-[11px] font-semibold uppercase tracking-[var(--tracking-wide)]",
                      isFeature ? "text-white/70" : TONE_BADGE_CLASSES[module.tone]
                    )}
                  >
                    {module.category}
                  </p>
                  <h3
                    className={cn(
                      "font-display text-[length:var(--text-h3)] font-semibold",
                      isFeature ? "text-white" : "text-foreground"
                    )}
                  >
                    {module.name}
                  </h3>
                </div>
              </div>
              <span
                className={cn(
                  "font-mono text-xs font-medium",
                  isFeature ? "text-white/55" : "text-muted/80"
                )}
              >
                {orderLabel}
              </span>
            </div>

            {/* Intended purpose */}
            <p
              className={cn(
                "text-sm leading-[var(--leading-relaxed)] sm:text-base",
                isFeature ? "text-[var(--color-showcase-muted)]" : "text-foreground-secondary"
              )}
            >
              {module.description}
            </p>

            {/* Capability Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {module.highlights.map((tag) => (
                <span
                  key={tag}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium",
                    isFeature
                      ? "border-white/15 bg-white/10 text-white/90"
                      : "border-border-subtle bg-surface/90 text-foreground-secondary"
                  )}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Custom CSS Illustration for Wide Cards */}
          {isWide && hasIllustration ? (
            <div className="sm:col-span-5">
              <ModuleCardIllustration moduleId={module.id} />
            </div>
          ) : null}
        </div>

        {/* Custom CSS Illustration for Full-Width Feature Card */}
        {isFeature ? (
          <div className="relative z-10 mt-6 lg:mt-0 lg:shrink-0">
            <ModuleCardIllustration moduleId={module.id} />
          </div>
        ) : null}
      </motion.div>
    </motion.article>
  );
}
