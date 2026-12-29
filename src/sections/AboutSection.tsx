"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass, HeartHandshake, Home, Users } from "lucide-react";
import { Container } from "@/components/common/Container";

const ECOSYSTEM_PILLARS = [
  {
    number: "01",
    title: "Social & Communities",
    modules: ["Meet", "Circles"],
    description: "Discover activities, events, kitty groups, discussions, and opportunities.",
    icon: Users,
  },
  {
    number: "02",
    title: "Daily & Home",
    modules: ["My Day", "Home", "My Wardrobe"],
    description: "Organize tasks, household records, utilities, vehicles, and wardrobe.",
    icon: Home,
  },
  {
    number: "03",
    title: "Trust & Family Care",
    modules: ["Borrow & Lend", "Check Warranty", "Family"],
    description: "Share items peer-to-peer, track warranties, and preserve family milestones.",
    icon: HeartHandshake,
  },
  {
    number: "04",
    title: "Local & AI Discovery",
    modules: ["Neighbourhood", "Explore & Ask"],
    description: "Find trusted local services and search across all modules conversationally.",
    icon: Compass,
  },
] as const;

const ABOUT_AMOEBA_PATH =
  "M 148 24 C 216 14, 276 52, 282 126 C 288 194, 238 256, 174 268 C 118 278, 86 240, 48 214 C 12 188, 16 118, 44 72 C 70 30, 96 32, 148 24 Z";

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="w-full overflow-x-clip bg-white text-[#11131a]">
      {/* Band 1: Clean White Editorial Intro + Floating Amoeba Visual */}
      <section id="about" aria-label="About the platform" className="relative py-16 lg:py-24">
        <Container size="wide" className="space-y-16 lg:space-y-24">
          {/* Editorial Header */}
          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 lg:col-span-7"
            >
              <span className="inline-flex items-center rounded-full bg-primary-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                ABOUT THE PLATFORM
              </span>
              <h1 className="bg-gradient-to-r from-[#11131a] via-[#271b70] to-[#4e3ce6] bg-clip-text font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-transparent">
                Designed to Unite Everyday Life in One Calm Mobile Space.
              </h1>
            </motion.div>

            <motion.p
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-base leading-relaxed text-[#3a3f52] sm:text-lg lg:col-span-5"
            >
              Managing daily routines, home upkeep, family coordination, and local connections
              should not require switching between ten separate apps. Our platform brings essential
              everyday consumer needs together in one cohesive mobile experience.
            </motion.p>
          </div>

          {/* Editorial Split: Fragmented vs Unified + Organic Amoeba Image */}
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-10 lg:col-span-6"
            >
              <div className="border-l-2 border-[#11131a]/15 pl-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#686e82]">
                  Before · 10+ Disconnected Tools
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#11131a]">
                  Too many separate apps for everyday needs
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[#3a3f52]">
                  Modern life spreads simple tasks across isolated tools — one app for planning,
                  another for household items, separate threads for family or neighbours, and
                  scattered records for warranties and shared belongings.
                </p>
              </div>

              <div className="border-l-2 border-primary pl-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  After · One Unified Mobile App
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#11131a]">
                  Ten connected modules, built around real life
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[#3a3f52]">
                  Our mobile application unites social discovery, trusted circles, daily planning,
                  home management, borrowing and lending, wardrobe organization, warranty tracking,
                  family coordination, neighbourhood services, and AI-powered assistance under one
                  roof.
                </p>
              </div>
            </motion.div>

            {/* Right: Organic Amoeba Visual matching Home Screen */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96 lg:h-[26rem] lg:w-[26rem]">
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 300 300"
                  animate={
                    shouldReduceMotion ? undefined : { y: [9, -9, 9], rotate: [-2.5, 2.5, -2.5] }
                  }
                  transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                >
                  <path
                    d={ABOUT_AMOEBA_PATH}
                    transform="translate(-12, -8) rotate(-10 150 150)"
                    fill="none"
                    stroke="rgba(109, 94, 242, 0.55)"
                    strokeWidth="1.4"
                  />
                </motion.svg>

                <svg aria-hidden="true" viewBox="0 0 300 300" className="absolute h-0 w-0">
                  <defs>
                    <clipPath id="about-amoeba-clip" clipPathUnits="objectBoundingBox">
                      <path d={ABOUT_AMOEBA_PATH} transform="scale(0.003333, 0.003333)" />
                    </clipPath>
                  </defs>
                </svg>

                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [-8, 8, -8] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10 h-full w-full overflow-hidden bg-[#f4f1ff]"
                  style={{ clipPath: "url(#about-amoeba-clip)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/modules/family.jpg"
                    alt="Connected everyday life inside one unified mobile ecosystem"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Band 2: Cosmic Galaxy Ecosystem Architecture (Matching Stage 2 on Home) */}
      <section
        aria-label="Four-pillar ecosystem architecture"
        className="relative overflow-hidden bg-[#030308] py-20 text-white lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 25%, rgba(69, 48, 179, 0.28) 0%, rgba(18, 13, 46, 0.14) 45%, rgba(3, 3, 8, 0) 75%)",
          }}
        />

        <Container size="wide" className="relative z-10 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.26em] text-accent">
              10 MODULES · 4 PILLARS · 1 UNIFIED HUB
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-tight tracking-tight text-white">
              One Connected Ecosystem Across Every Part of Life.
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ECOSYSTEM_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.number}
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-primary/50 hover:bg-white/[0.07]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-white/45">{pillar.number}</span>
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">
                        {pillar.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {pillar.modules.map((m) => (
                      <span
                        key={m}
                        className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-white/85"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Band 3: Clean Brand Vision Conclusion */}
      <section aria-label="Brand vision" className="bg-white py-20 lg:py-24">
        <Container size="wide">
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-primary">
              BRAND VISION
            </p>
            <p className="bg-gradient-to-r from-[#11131a] via-[#271b70] to-[#4e3ce6] bg-clip-text font-display text-[clamp(1.45rem,2.5vw,2.15rem)] font-medium leading-snug tracking-tight text-transparent">
              &ldquo;One thoughtful mobile companion that simplifies how individuals, families, and
              neighbourhoods organize and share everyday life.&rdquo;
            </p>
            <p className="text-sm text-[#5e6478]">
              This website introduces our platform vision and ten consumer modules. All operations
              take place inside the mobile application.
            </p>
            <div className="pt-2">
              <Link
                href="/modules"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#11131a] px-6 text-sm font-semibold text-white transition-colors hover:bg-primary"
              >
                <span>Explore All 10 Modules</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
