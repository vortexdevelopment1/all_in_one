import Link from "next/link";
import { Container } from "@/components/common/Container";
import { FooterWave } from "@/components/layout/FooterWave";
import { APP_MODULES } from "@/data/modules";
import { FOOTER_NAV, FOOTER_SECTIONS } from "@/data/navigation";
import { SITE_CONFIG } from "@/lib/constants";

async function getCurrentYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="relative bg-background-inverse text-foreground-inverse">
      <FooterWave />
      <Container size="wide" className="py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand & Short Description */}
          <div className="space-y-4 md:col-span-5">
            <Link
              href="/"
              className="inline-block font-display text-lg font-semibold tracking-tight text-foreground-inverse transition-opacity hover:opacity-80"
            >
              {SITE_CONFIG.name}
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-foreground-inverse/70">
              {SITE_CONFIG.description}
            </p>
            <span className="inline-flex items-center rounded-full border border-foreground-inverse/15 px-3 py-1 text-xs font-medium text-foreground-inverse/75">
              Mobile Application · Coming Soon
            </span>
          </div>

          {/* Primary Navigation Links */}
          <div className="space-y-3 md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-foreground-inverse/55">
              Navigation
            </p>
            <nav aria-label="Footer primary navigation" className="flex flex-col gap-2.5">
              {FOOTER_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-foreground-inverse/75 transition-colors hover:text-foreground-inverse"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Platform Sections */}
          <div className="space-y-3 md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-foreground-inverse/55">
              Platform
            </p>
            <nav aria-label="Footer section links" className="flex flex-col gap-2.5">
              {FOOTER_SECTIONS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-foreground-inverse/75 transition-colors hover:text-foreground-inverse"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Core Modules Quick List */}
          <div className="space-y-3 md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-foreground-inverse/55">
              Modules
            </p>
            <ul className="flex flex-col gap-2 text-xs text-foreground-inverse/70">
              {APP_MODULES.slice(0, 5).map((mod) => (
                <li key={mod.id}>
                  <Link href="/modules" className="transition-colors hover:text-foreground-inverse">
                    {mod.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Modules Quick List */}
          <div className="space-y-3 md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-foreground-inverse/55">
              Modules
            </p>
            <ul className="flex flex-col gap-2 text-xs text-foreground-inverse/70">
              {APP_MODULES.slice(0, 5).map((mod) => (
                <li key={mod.id}>
                  <Link href="/modules" className="transition-colors hover:text-foreground-inverse">
                    {mod.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-foreground-inverse/15 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-foreground-inverse/60">
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="text-xs text-foreground-inverse/55">
            Informational website · Mobile application coming soon
          </p>
        </div>
      </Container>
    </footer>
  );
}
