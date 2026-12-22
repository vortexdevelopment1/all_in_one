import { ArrowRight, Layers, Split } from "lucide-react";
import { sectionReveal } from "@/animations";
import { Container } from "@/components/common/Container";
import { AboutEcosystemVisual } from "@/components/ui/AboutEcosystemVisual";
import { AboutOrbitalShowcase } from "@/components/ui/AboutOrbitalShowcase";
import { MaskedHeading, Reveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About the platform"
      className="relative border-t border-border-subtle bg-background-secondary/50 py-[var(--section-py-md)] lg:py-[var(--section-py-lg)]"
    >
      <Container size="wide" className="space-y-10 lg:space-y-12">
        {/* Top Editorial Header Row */}
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-3 lg:col-span-7">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-primary">
                ABOUT THE PLATFORM
              </p>
            </Reveal>
            <MaskedHeading>
              <h2 className="font-display text-[length:var(--text-h1)] font-semibold leading-[var(--leading-tight)] text-foreground">
                Designed to Unite Everyday Life in One Calm Mobile Space.
              </h2>
            </MaskedHeading>
          </div>

          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-[length:var(--text-body-lg)] leading-[var(--leading-relaxed)] text-foreground-secondary">
              Managing daily routines, home upkeep, family coordination, and local connections
              should not require switching between ten separate apps. Our platform brings essential
              everyday consumer needs together in one cohesive mobile experience.
            </p>
          </Reveal>
        </div>

        {/* Main Balanced Split: Connected Ecosystem + Visual Problem/Solution Storytelling */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Connected Ecosystem Diagram */}
          <div className="lg:col-span-6">
            <AboutEcosystemVisual />
          </div>

          {/* Right: Visual Contrast (Fragmented -> Unified) */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <StaggerGroup className="grid h-full gap-5">
              <StaggerItem>
                <div className="rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6 shadow-sm sm:p-7">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-muted text-muted">
                        <Split className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <p className="text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-muted">
                        Before · Fragmented Tools
                      </p>
                    </div>
                    <span className="font-mono text-xs text-muted">10+ Separate Apps</span>
                  </div>
                  <h3 className="font-display text-[length:var(--text-h3)] font-semibold text-foreground">
                    Too many disconnected apps for everyday needs
                  </h3>
                  <p className="mt-2 text-sm leading-[var(--leading-relaxed)] text-foreground-secondary sm:text-base">
                    Modern life spreads simple tasks across isolated tools — one app for planning,
                    another for household items, separate threads for family or neighbours, and
                    scattered records for warranties and shared belongings.
                  </p>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div
                  className="rounded-[var(--radius-xl)] border border-[var(--color-showcase-border)] p-6 text-[var(--color-showcase-text)] shadow-[var(--shadow-md)] sm:p-7"
                  style={{ background: "var(--gradient-showcase)" }}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white">
                        <Layers className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <p className="text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-white/75">
                        After · One Unified Mobile App
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
                      10 Modules
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />1 Hub
                    </span>
                  </div>
                  <h3 className="font-display text-[length:var(--text-h3)] font-semibold text-white">
                    Ten connected modules, built around real life
                  </h3>
                  <p className="mt-2 text-sm leading-[var(--leading-relaxed)] text-[var(--color-showcase-muted)] sm:text-base">
                    Our mobile application unites social discovery, trusted circles, daily planning,
                    home management, borrowing and lending, wardrobe organization, warranty
                    tracking, family coordination, neighbourhood services, and AI-powered assistance
                    under one roof.
                  </p>
                </div>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </div>

        {/* Relocated Orbital Ecosystem Visual */}
        <Reveal variants={sectionReveal}>
          <AboutOrbitalShowcase />
        </Reveal>

        {/* Full-Width Brand Vision Bar */}
        <Reveal variants={sectionReveal}>
          <div
            className="flex flex-col justify-between gap-4 rounded-[var(--radius-xl)] border border-border-subtle p-6 shadow-sm sm:p-8 lg:flex-row lg:items-center lg:gap-10"
            style={{ background: "var(--gradient-surface)" }}
          >
            <div className="space-y-1.5 lg:max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-accent">
                Brand Vision
              </p>
              <p className="font-display text-lg font-medium leading-snug text-foreground sm:text-xl">
                &ldquo;One thoughtful mobile companion that simplifies how individuals, families,
                and neighbourhoods organize and share everyday life.&rdquo;
              </p>
            </div>
            <p className="shrink-0 border-t border-border-subtle pt-3 text-xs leading-relaxed text-muted lg:max-w-xs lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              This website introduces our platform vision and ten core modules. All interactive
              features and daily operations take place inside the mobile application.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
