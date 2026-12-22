import type { NavItem } from "@/types";

export const HEADER_NAV: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Explore Modules", href: "/modules" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_NAV: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Explore Modules", href: "/modules" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_SECTIONS: readonly NavItem[] = [
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "App Download", href: "/download" },
];
