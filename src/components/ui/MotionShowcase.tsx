"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Layers, Sparkles } from "lucide-react";
import { TRANSITION_SPRING_SNAPPY, sectionReveal, slideInLeft, slideInRight } from "@/animations";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { Container } from "@/components/common/Container";
import { ImageFrame } from "@/components/common/ImageFrame";
import { SectionHeading } from "@/components/common/SectionHeading";
import {
  AmbientGlow,
  ImageReveal,
  MaskedHeading,
  ParallaxBox,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

const DEMO_TABS = ["Overview", "Motion", "Tokens"] as const;

export function MotionShowcase() {
  const [activeTab, setActiveTab] = useState<(typeof DEMO_TABS)[number]>("Overview");

  return (
    <div className="relative overflow-hidden py-16">
      <AmbientGlow className="absolute -top-24 right-0 h-80 w-80" />

      <Container className="relative space-y-20">
        {/* 1 & 2. Masked Heading Entrance + Staggered Text Reveal */}
        <section aria-label="Typography motion demo" className="space-y-6">
          <MaskedHeading>
            <SectionHeading
              eyebrow="Phase 1 — Motion System"
              title="Design Tokens & Motion Primitives"
              subtitle="Isolated verification of typography scale, surface tokens, and GPU-accelerated Framer Motion patterns."
              as="h1"
            />
          </MaskedHeading>

          <StaggerGroup className="flex flex-wrap gap-3">
            {["Staggered Reveal", "Masked Heading", "Reduced-Motion Aware"].map((label) => (
              <StaggerItem key={label}>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground-secondary shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 text-primary" />
                  {label}
                </span>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* 7 & 9. Button Micro-Interactions + Navigation Layout Indicator */}
        <Reveal variants={sectionReveal}>
          <section aria-label="Interactive controls demo" className="grid gap-8 md:grid-cols-2">
            <Card className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-muted">
                Button Interactions
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">
                  Primary Action
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
            </Card>

            <Card className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-muted">
                Navigation Pill Indicator
              </p>
              <div
                role="tablist"
                aria-label="Motion demo tabs"
                className="inline-flex rounded-full border border-border-subtle bg-surface-muted p-1"
              >
                {DEMO_TABS.map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab)}
                      className="relative cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium text-foreground-secondary transition-colors hover:text-foreground"
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="demo-nav-pill"
                          transition={TRANSITION_SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-surface shadow-sm"
                        />
                      ) : null}
                      <span className="relative z-10">{tab}</span>
                    </button>
                  );
                })}
              </div>
            </Card>
          </section>
        </Reveal>

        {/* 6. Interactive Card Hover */}
        <section aria-label="Card hover demo" className="space-y-6">
          <SectionHeading
            eyebrow="Surface & Elevation"
            title="Interactive Card Foundations"
            subtitle="Smooth spring elevation paired with centralized border and shadow tokens."
          />
          <StaggerGroup className="grid gap-6 sm:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <StaggerItem key={item}>
                <Card interactive className="space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-primary-soft text-primary">
                    <Layers className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-[length:var(--text-h3)] font-semibold text-foreground">
                    Surface Token {item}
                  </h3>
                  <p className="text-sm text-muted">
                    Hover to inspect spring elevation and shadow transition.
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* 3, 4 & 5. Image Clip Reveal + Directional Slide + Parallax */}
        <section
          aria-label="Scroll and parallax demo"
          className="grid items-center gap-8 md:grid-cols-2"
        >
          <Reveal variants={slideInLeft} className="space-y-3">
            <SectionHeading
              eyebrow="Scroll & Clipping"
              title="Image Reveal & Parallax"
              subtitle="Clip-path entrance paired with scroll-linked vertical parallax (disabled automatically under prefers-reduced-motion)."
            />
          </Reveal>

          <Reveal variants={slideInRight}>
            <ImageReveal>
              <ImageFrame aspect="video">
                <ParallaxBox distance={28} className="h-full w-full">
                  <div
                    className="h-[120%] w-full"
                    style={{ background: "var(--gradient-accent)" }}
                  />
                </ParallaxBox>
              </ImageFrame>
            </ImageReveal>
          </Reveal>
        </section>
      </Container>
    </div>
  );
}
