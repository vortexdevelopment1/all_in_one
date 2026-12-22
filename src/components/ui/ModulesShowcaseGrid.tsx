"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TRANSITION_SPRING_SNAPPY, VIEWPORT_ONCE, staggerContainer } from "@/animations";
import { ModuleBentoCard } from "@/components/ui/ModuleBentoCard";
import { APP_MODULES } from "@/data/modules";
import { cn } from "@/lib/utils";

const PILLAR_FILTERS = [
  { id: "all", label: "All 10 Modules", ids: null },
  {
    id: "social",
    label: "Social & Local",
    ids: ["meet", "circles", "neighbourhood"],
  },
  {
    id: "daily",
    label: "Daily & Home",
    ids: ["my-day", "home", "my-wardrobe"],
  },
  {
    id: "trust",
    label: "Trust & Family",
    ids: ["borrow-and-lend", "check-warranty", "family"],
  },
  {
    id: "ai",
    label: "AI Discovery",
    ids: ["explore-and-ask"],
  },
] as const;

export function ModulesShowcaseGrid() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const currentFilter = PILLAR_FILTERS.find((f) => f.id === activeFilter) ?? PILLAR_FILTERS[0];
  const visibleModules = currentFilter.ids
    ? APP_MODULES.filter((m) => (currentFilter.ids as readonly string[]).includes(m.id))
    : APP_MODULES;

  return (
    <div className="space-y-8">
      {/* Interactive Pillar Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter modules by everyday pillar"
        className="flex flex-wrap gap-2"
      >
        {PILLAR_FILTERS.map((filter) => {
          const isActive = filter.id === activeFilter;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter.id)}
              className={cn(
                "relative cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                isActive
                  ? "border-primary bg-primary text-foreground-inverse"
                  : "border-border-subtle bg-surface text-foreground-secondary hover:border-border hover:text-foreground"
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="modules-filter-active"
                  transition={TRANSITION_SPRING_SNAPPY}
                  className="absolute inset-0 rounded-full bg-primary"
                />
              ) : null}
              <span className="relative z-10">{filter.label}</span>
            </button>
          );
        })}
      </div>

      {/* Bento Grid */}
      <motion.div
        key={activeFilter}
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6"
      >
        {visibleModules.map((mod) => (
          <ModuleBentoCard key={mod.id} module={mod} isFiltered={activeFilter !== "all"} />
        ))}
      </motion.div>
    </div>
  );
}
