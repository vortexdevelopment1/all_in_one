import { Container } from "@/components/common/Container";
import { HowItWorksFlow } from "@/components/ui/HowItWorksFlow";
import { MaskedHeading, Reveal } from "@/components/ui/MotionPrimitives";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-label="How It Works"
      className="relative border-t border-border-subtle bg-background-secondary/50 py-[var(--section-py-md)] lg:py-[var(--section-py-lg)]"
    >
      <Container size="wide" className="space-y-12 lg:space-y-16">
        {/* Top Editorial Header */}
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-3 lg:col-span-7">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-primary">
                HOW IT WORKS
              </p>
            </Reveal>
            <MaskedHeading>
              <h2 className="font-display text-[length:var(--text-h1)] font-semibold leading-[var(--leading-tight)] text-foreground">
                From Discovery to Everyday Life in Three Simple Stages.
              </h2>
            </MaskedHeading>
          </div>

          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-[length:var(--text-body-lg)] leading-[var(--leading-relaxed)] text-foreground-secondary">
              This website introduces the platform and its ten modules. When you are ready to use
              the product, all everyday operations take place inside the mobile application.
            </p>
          </Reveal>
        </div>

        {/* Connected Three-Step Flow */}
        <HowItWorksFlow />
      </Container>
    </section>
  );
}
