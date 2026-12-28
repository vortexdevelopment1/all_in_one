import { Container } from "@/components/common/Container";
import { ModulesStoryShowcase } from "@/components/ui/ModulesStoryShowcase";
import { MaskedHeading, Reveal } from "@/components/ui/MotionPrimitives";

export function ModulesSection() {
  return (
    <section
      id="modules"
      aria-label="Explore all 10 modules"
      className="relative border-t border-border-subtle py-[var(--section-py-md)] lg:py-[var(--section-py-lg)]"
    >
      <Container size="wide" className="space-y-10 lg:space-y-12">
        {/* Section Heading & Intro */}
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-3 lg:col-span-7">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-primary">
                EXPLORE ALL 10 MODULES
              </p>
            </Reveal>
            <MaskedHeading>
              <h2 className="font-display text-[length:var(--text-h1)] font-semibold leading-[var(--leading-tight)] text-foreground">
                Ten Purpose-Built Modules. One Unified Mobile App.
              </h2>
            </MaskedHeading>
          </div>

          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-[length:var(--text-body-lg)] leading-[var(--leading-relaxed)] text-foreground-secondary">
              Every module addresses a real part of everyday life — from social discovery and
              household records to family spaces and cross-module AI assistance inside the mobile
              application.
            </p>
          </Reveal>
        </div>

        {/* Editorial 10-Module Showcase */}
        <ModulesStoryShowcase />
      </Container>
    </section>
  );
}
