"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, Home, Layers, ShieldCheck, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  TRANSITION_BASE,
  TRANSITION_FAST,
  TRANSITION_SPRING_GENTLE,
  VIEWPORT_ONCE,
  fadeUp,
} from "@/animations";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

interface LifePillar {
  id: string;
  label: string;
  modules: readonly string[];
  summary: string;
  icon: LucideIcon;
  lineCoords: { x1: number; y1: number; x2: number; y2: number };
}

const LIFE_PILLARS: readonly LifePillar[] = [
  {
    id: "social",
    label: "Social & Communities",
    modules: ["Meet", "Circles"],
    summary:
      "Social discovery, activities, events, kitty groups, communities, discussions, jobs and help.",
    icon: Users,
    lineCoords: { x1: 95, y1: 54, x2: 200, y2: 120 },
  },
  {
    id: "daily",
    label: "Daily & Home",
    modules: ["My Day", "Home", "My Wardrobe"],
    summary:
      "Tasks, calendar, reminders, household records, utilities, vehicles, properties, expenses and wardrobe.",
    icon: Home,
    lineCoords: { x1: 305, y1: 54, x2: 200, y2: 120 },
  },
  {
    id: "trust",
    label: "Trust & Family Care",
    modules: ["Borrow & Lend", "Check Warranty", "Family"],
    summary:
      "Peer-to-peer item sharing, warranty records, claims, follow-ups, family spaces, albums and milestones.",
    icon: ShieldCheck,
    lineCoords: { x1: 95, y1: 186, x2: 200, y2: 120 },
  },
  {
    id: "local",
    label: "Local & AI Discovery",
    modules: ["Neighbourhood", "Explore & Ask"],
    summary:
      "Local service and business discovery paired with cross-module search and conversational assistance.",
    icon: Compass,
    lineCoords: { x1: 305, y1: 186, x2: 200, y2: 120 },
  },
];

export function AboutEcosystemVisual() {
  const [activeId, setActiveId] = useState<string>(LIFE_PILLARS[0].id);
  const activePillar = LIFE_PILLARS.find((p) => p.id === activeId) ?? LIFE_PILLARS[0];

  return (
    <Reveal variants={fadeUp}>
      <div
        className="relative overflow-hidden rounded-[var(--radius-xl)] border border-border-subtle p-5 shadow-[var(--shadow-md)] sm:p-7"
        style={{ background: "var(--gradient-surface)" }}
      >
        {/* Header */}
        <div className="mb-5 flex items-center justify-between border-b border-border-subtle pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[var(--tracking-wide)] text-primary">
              Connected Ecosystem
            </p>
            <p className="font-display text-sm font-semibold text-foreground">
              Interactive 4-Pillar Architecture
            </p>
          </div>
          <span className="rounded-full bg-primary-soft px-3 py-1 text-[11px] font-semibold text-primary">
            10 Modules
          </span>
        </div>

        {/* Connected Hub-and-Spoke Diagram */}
        <div className="relative">
          {/* SVG Connector Lines (visible on sm+) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 240"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
          >
            {LIFE_PILLARS.map((pillar) => {
              const isSelected = pillar.id === activeId;
              return (
                <motion.line
                  key={pillar.id}
                  x1={pillar.lineCoords.x1}
                  y1={pillar.lineCoords.y1}
                  x2={pillar.lineCoords.x2}
                  y2={pillar.lineCoords.y2}
                  stroke={isSelected ? "var(--color-brand-primary)" : "var(--color-border-default)"}
                  strokeWidth={isSelected ? 2.5 : 1.5}
                  strokeDasharray={isSelected ? "0" : "4 4"}
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={TRANSITION_BASE}
                />
              );
            })}
          </svg>

          {/* Top 2 Pillar Nodes */}
          <div
            className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6"
            role="tablist"
            aria-label="Connected everyday life pillars"
          >
            {LIFE_PILLARS.slice(0, 2).map((pillar) => (
              <PillarNode
                key={pillar.id}
                pillar={pillar}
                isSelected={pillar.id === activeId}
                onSelect={() => setActiveId(pillar.id)}
              />
            ))}
          </div>

          {/* Central Hub Node */}
          <div className="relative z-10 my-4 flex justify-center sm:my-6">
            <div className="flex items-center gap-2.5 rounded-full border border-primary/40 bg-primary px-5 py-2.5 text-foreground-inverse shadow-[var(--shadow-md)]">
              <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-display text-xs font-semibold tracking-wide sm:text-sm">
                Unified Mobile App
              </span>
            </div>
          </div>

          {/* Bottom 2 Pillar Nodes */}
          <div
            className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6"
            role="tablist"
            aria-label="Additional everyday life pillars"
          >
            {LIFE_PILLARS.slice(2, 4).map((pillar) => (
              <PillarNode
                key={pillar.id}
                pillar={pillar}
                isSelected={pillar.id === activeId}
                onSelect={() => setActiveId(pillar.id)}
              />
            ))}
          </div>
        </div>

        {/* Active Pillar Detail Panel */}
        <div className="mt-5 rounded-[var(--radius-md)] border border-border-subtle bg-background-secondary/80 p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={TRANSITION_FAST}
              className="space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-primary">
                  {activePillar.label}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activePillar.modules.map((modName) => (
                    <span
                      key={modName}
                      className="rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 text-[11px] font-medium text-foreground"
                    >
                      {modName}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-sm leading-relaxed text-foreground-secondary">
                {activePillar.summary}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Reveal>
  );
}

interface PillarNodeProps {
  pillar: LifePillar;
  isSelected: boolean;
  onSelect: () => void;
}

function PillarNode({ pillar, isSelected, onSelect }: PillarNodeProps) {
  const Icon = pillar.icon;

  return (
    <motion.button
      type="button"
      role="tab"
      aria-selected={isSelected}
      onClick={onSelect}
      whileHover={{ y: -2 }}
      transition={TRANSITION_SPRING_GENTLE}
      className={cn(
        "relative flex cursor-pointer items-center gap-3 rounded-[var(--radius-md)] border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        isSelected
          ? "border-primary/50 bg-surface shadow-sm"
          : "border-border-subtle bg-surface/70 hover:border-border hover:bg-surface"
      )}
    >
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors",
          isSelected ? "bg-primary text-foreground-inverse" : "bg-primary-soft text-primary"
        )}
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-sm font-semibold text-foreground">
          {pillar.label}
        </p>
        <p className="truncate text-[11px] text-muted">{pillar.modules.join(" · ")}</p>
      </div>
      {isSelected ? (
        <motion.span
          layoutId="about-pillar-active-dot"
          transition={TRANSITION_SPRING_GENTLE}
          className="h-2 w-2 shrink-0 rounded-full bg-primary"
        />
      ) : null}
    </motion.button>
  );
}
