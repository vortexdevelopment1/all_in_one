import Link from "next/link";
import { ArrowUpRight, Handshake, MessageSquare, Sparkles } from "lucide-react";
import { Container } from "@/components/common/Container";
import { MaskedHeading, Reveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";

const ENQUIRY_AREAS = [
  {
    number: "01",
    title: "General Platform Enquiries",
    description:
      "Questions about our product vision, upcoming mobile release, or the 10 consumer modules.",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Partnerships & Local Services",
    description:
      "Collaboration opportunities for neighbourhood service providers and community partners.",
    icon: Handshake,
  },
  {
    number: "03",
    title: "Early Release Interest",
    description:
      "Follow upcoming milestones as we prepare the mobile application for public launch.",
    icon: Sparkles,
  },
] as const;

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative border-t border-border-subtle py-[var(--section-py-md)] lg:py-[var(--section-py-lg)]"
    >
      <Container size="wide" className="space-y-10 lg:space-y-12">
        {/* Editorial Header Row */}
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-3 lg:col-span-7">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-primary">
                CONTACT &amp; ENQUIRIES
              </p>
            </Reveal>
            <MaskedHeading>
              <h2 className="font-display text-[length:var(--text-h1)] font-semibold leading-[var(--leading-tight)] text-foreground">
                Interested in the Platform or Partnerships?
              </h2>
            </MaskedHeading>
          </div>

          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-[length:var(--text-body-lg)] leading-[var(--leading-relaxed)] text-foreground-secondary">
              We welcome interest from future users, local service partners, and organizations
              looking to connect with the Unified Consumer Super App ecosystem.
            </p>
          </Reveal>
        </div>

        {/* 3-Column Enquiry Presentation Grid */}
        <StaggerGroup className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {ENQUIRY_AREAS.map((area) => {
            const Icon = area.icon;
            return (
              <StaggerItem key={area.title} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6 shadow-sm sm:p-7">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-primary-soft text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-muted">
                        {area.number}
                      </span>
                    </div>
                    <h3 className="font-display text-[length:var(--text-h3)] font-semibold text-foreground">
                      {area.title}
                    </h3>
                    <p className="text-sm leading-[var(--leading-relaxed)] text-foreground-secondary">
                      {area.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Bottom Status & Action Strip */}
        <Reveal>
          <div
            className="flex flex-col items-start justify-between gap-4 rounded-[var(--radius-xl)] border border-border-subtle px-6 py-5 sm:flex-row sm:items-center"
            style={{ background: "var(--gradient-surface)" }}
          >
            <p className="text-sm leading-relaxed text-foreground-secondary">
              Direct contact channels and enquiry submission details will be published here ahead of
              the mobile application launch.
            </p>
            <Link
              href="/download"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-[var(--radius-full)] bg-primary px-5 text-sm font-medium text-foreground-inverse transition-all duration-200 hover:scale-[1.02] hover:bg-primary-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>View App Release Status</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
