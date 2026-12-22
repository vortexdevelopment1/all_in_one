import Link from "next/link";
import { ArrowRight, Download, Smartphone } from "lucide-react";
import { Container } from "@/components/common/Container";
import { AppDownloadVisual } from "@/components/ui/AppDownloadVisual";
import {
  AmbientGlow,
  MaskedHeading,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export function AppDownloadSection() {
  return (
    <section
      id="app-download"
      aria-label="App Download"
      className="relative overflow-hidden border-t border-border-subtle bg-background-secondary/50 py-[var(--section-py-md)] lg:py-[var(--section-py-lg)]"
    >
      <Container size="wide" className="relative">
        <div
          className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-showcase-border)] p-8 text-[var(--color-showcase-text)] shadow-[var(--shadow-lg)] sm:p-12 lg:p-16"
          style={{ background: "var(--gradient-showcase)" }}
        >
          <AmbientGlow className="absolute -bottom-24 right-1/4 h-80 w-80 opacity-60" />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy & Download Placeholders */}
            <div className="space-y-6 lg:col-span-7">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-white/90">
                  <Smartphone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Mobile Application · Coming Soon
                </span>
              </Reveal>

              <MaskedHeading>
                <h2 className="font-display text-[length:var(--text-h1)] font-semibold leading-[var(--leading-tight)] text-white">
                  Your Everyday Life, One App Away.
                </h2>
              </MaskedHeading>

              <Reveal delay={0.08}>
                <p className="max-w-xl text-[length:var(--text-body-lg)] leading-[var(--leading-relaxed)] text-[var(--color-showcase-muted)]">
                  Soon you will be able to explore and manage all 10 modules — from daily planning,
                  home records, and warranties to family spaces and neighbourhood discovery —
                  directly inside the Unified Consumer Super App.
                </p>
              </Reveal>

              {/* Store Placeholders (Disabled cleanly until official store URLs exist) */}
              <StaggerGroup className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <StaggerItem>
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title="App Store release coming soon"
                    className="inline-flex h-12 w-full cursor-not-allowed items-center justify-between gap-3 rounded-[var(--radius-md)] border border-white/15 bg-white/10 px-5 text-left opacity-85 sm:w-auto"
                  >
                    <span className="flex items-center gap-2.5">
                      <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>
                        <span className="block text-[10px] font-medium uppercase tracking-wider text-white/65">
                          App Store
                        </span>
                        <span className="block text-sm font-semibold text-white">Coming Soon</span>
                      </span>
                    </span>
                  </button>
                </StaggerItem>

                <StaggerItem>
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title="Google Play release coming soon"
                    className="inline-flex h-12 w-full cursor-not-allowed items-center justify-between gap-3 rounded-[var(--radius-md)] border border-white/15 bg-white/10 px-5 text-left opacity-85 sm:w-auto"
                  >
                    <span className="flex items-center gap-2.5">
                      <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>
                        <span className="block text-[10px] font-medium uppercase tracking-wider text-white/65">
                          Google Play
                        </span>
                        <span className="block text-sm font-semibold text-white">Coming Soon</span>
                      </span>
                    </span>
                  </button>
                </StaggerItem>

                <StaggerItem>
                  <Link
                    href="/modules"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-full)] bg-white px-6 text-sm font-semibold text-[#120f29] shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-white/90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
                  >
                    <span>Explore All 10 Modules</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </StaggerItem>
              </StaggerGroup>

              <p className="text-xs text-white/60">
                Official iOS and Android store links will be published here upon public release.
              </p>
            </div>

            {/* Right Mockup Visual */}
            <div className="lg:col-span-5">
              <AppDownloadVisual />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
