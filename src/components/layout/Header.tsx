"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { TRANSITION_SPRING_SNAPPY, buttonInteraction, navPanelReveal } from "@/animations";
import { Container } from "@/components/common/Container";
import { HEADER_NAV } from "@/data/navigation";
import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
    const vh = window.innerHeight;
    setIsPastHero(isHome && latest > vh * 0.45 && latest < vh * 1.45);
  });

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <motion.header
      initial={isHome && !shouldReduceMotion ? { y: "-100%", opacity: 0 } : false}
      animate={isHome && isPastHero ? { y: "-100%", opacity: 0 } : { y: 0, opacity: 1 }}
      transition={{
        duration: isPastHero ? 0.35 : 0.65,
        delay: isHome && !isScrolled ? 1.05 : 0,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn(
        "top-0 z-50 border-b backdrop-blur-xl transition-all duration-300",
        isHome ? "fixed inset-x-0" : "sticky",
        isScrolled ? "border-border-subtle shadow-[var(--shadow-sm)]" : "border-border-subtle/60"
      )}
      style={{
        backgroundColor: "var(--color-surface-glass)",
      }}
    >
      <Container size="wide" className="flex h-16 items-center justify-between gap-6 sm:h-18">
        {/* Clean Typographic Wordmark */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="font-display text-base font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-lg"
        >
          {SITE_CONFIG.name}
        </Link>

        {/* Centered Editorial Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          {HEADER_NAV.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
                  isActive ? "text-foreground" : "text-foreground-secondary hover:text-foreground"
                )}
              >
                <span>{item.label}</span>
                {isActive ? (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={TRANSITION_SPRING_SNAPPY}
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-primary/50 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <motion.div whileHover={buttonInteraction.hover} whileTap={buttonInteraction.tap}>
            <Link
              href="/download"
              className="hidden h-10 items-center justify-center gap-1.5 rounded-[var(--radius-full)] bg-foreground px-5 text-sm font-medium text-background shadow-sm transition-colors hover:bg-primary hover:text-foreground-inverse focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex"
            >
              <span>Download App</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Editorial Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            id="mobile-navigation"
            variants={navPanelReveal}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="border-t border-border-subtle bg-surface/98 backdrop-blur-xl lg:hidden"
          >
            <Container size="wide" className="py-6">
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col divide-y divide-border-subtle"
              >
                {HEADER_NAV.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "py-3.5 font-display text-xl font-medium transition-colors",
                        isActive ? "text-primary" : "text-foreground hover:text-primary"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-5 pt-2 sm:hidden">
                <Link
                  href="/download"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-full)] bg-primary px-5 text-sm font-medium text-foreground-inverse transition-colors hover:bg-primary-hover"
                >
                  <span>Download App</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
