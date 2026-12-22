import { Container } from "@/components/common/Container";
import { MaskedHeading, Reveal } from "@/components/ui/MotionPrimitives";
import { WhyChooseUsList } from "@/components/ui/WhyChooseUsList";

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      aria-label="Why Choose Us"
      className="relative border-t border-border-subtle py-[var(--section-py-md)] lg:py-[var(--section-py-lg)]"
    >
      <Container size="wide" className="space-y-10 lg:space-y-12">
        {/* Editorial Header */}
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-3 lg:col-span-7">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-primary">
                WHY CHOOSE US
              </p>
            </Reveal>
            <MaskedHeading>
              <h2 className="font-display text-[length:var(--text-h1)] font-semibold leading-[var(--leading-tight)] text-foreground">
                Thoughtfully Built for Everyday Clarity.
              </h2>
            </MaskedHeading>
          </div>

          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-[length:var(--text-body-lg)] leading-[var(--leading-relaxed)] text-foreground-secondary">
              Bringing everyday consumer needs together into a single mobile platform helps
              individuals, families, and communities stay organized without juggling separate tools.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric 5-Benefit Matrix */}
        <WhyChooseUsList />
      </Container>
    </section>
  );
}
