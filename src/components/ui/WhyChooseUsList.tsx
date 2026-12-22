"use client";

import { motion } from "framer-motion";
import { Compass, FolderCheck, HeartHandshake, Network, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { VIEWPORT_ONCE, cardHover, staggerContainer, staggerItem } from "@/animations";
import { cn } from "@/lib/utils";

interface BenefitItem {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const BENEFITS: readonly BenefitItem[] = [
  {
    number: "01",
    title: "One Unified Experience",
    description: "Discover multiple everyday-life services within one mobile platform.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Connected Everyday Needs",
    description: "Bring different aspects of everyday life into a connected ecosystem.",
    icon: Network,
  },
  {
    number: "03",
    title: "Simplified Management",
    description: "Make everyday activities and information easier to organize.",
    icon: FolderCheck,
  },
  {
    number: "04",
    title: "Built Around Real Life",
    description: "Cover social, personal, household, family and neighbourhood needs.",
    icon: HeartHandshake,
  },
  {
    number: "05",
    title: "A More Organized Lifestyle",
    description: "Reduce the need to manage everyday information across disconnected platforms.",
    icon: Compass,
  },
];

export function WhyChooseUsList() {
  const [featured, ...rest] = BENEFITS;
  const FeaturedIcon = featured.icon;

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6"
    >
      {/* Featured Anchor Tile (01) */}
      <motion.div variants={staggerItem} className="md:col-span-2 lg:col-span-5">
        <motion.div
          initial="rest"
          whileHover="hover"
          variants={cardHover}
          style={{ background: "var(--gradient-showcase)" }}
          className="flex h-full flex-col justify-between rounded-[var(--radius-xl)] border border-[var(--color-showcase-border)] p-7 text-[var(--color-showcase-text)] shadow-[var(--shadow-lg)] sm:p-8"
        >
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] bg-white/15 text-white">
                <FeaturedIcon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs font-semibold text-white/60">
                {featured.number}
              </span>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                {featured.title}
              </h3>
              <p className="text-sm leading-[var(--leading-relaxed)] text-[var(--color-showcase-muted)] sm:text-base">
                {featured.description}
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-[var(--radius-lg)] border border-white/10 bg-white/5 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[var(--tracking-wide)] text-white/65">
              Core Advantage
            </p>
            <p className="mt-1 text-xs leading-relaxed text-white/85">
              Ten everyday modules designed to work side by side inside one mobile experience.
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Remaining 4 Structured Tiles (02–05) */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:col-span-2 lg:col-span-7 lg:gap-6">
        {rest.map((benefit, idx) => {
          const Icon = benefit.icon;
          const isTinted = idx === 0 || idx === 3;
          return (
            <motion.div key={benefit.number} variants={staggerItem} className="h-full">
              <motion.div
                initial="rest"
                whileHover="hover"
                variants={cardHover}
                className={cn(
                  "group flex h-full flex-col justify-between rounded-[var(--radius-xl)] border p-6 shadow-sm transition-all duration-300 hover:shadow-[var(--shadow-card-hover)]",
                  isTinted
                    ? "border-primary/20 bg-primary-soft/35 hover:border-primary/40"
                    : "border-border-subtle bg-surface hover:border-border"
                )}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-surface text-primary shadow-sm transition-colors group-hover:bg-primary group-hover:text-foreground-inverse">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-muted">
                      {benefit.number}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-[length:var(--text-h3)] font-semibold text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="text-sm leading-[var(--leading-relaxed)] text-foreground-secondary">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
