import type { SiteConfig } from "@/types";

export const SITE_CONFIG: SiteConfig = {
  name: process.env.NEXT_PUBLIC_APP_NAME || "Unified Consumer Super App",
  description:
    "Informational website for the Unified Consumer Super App — one mobile platform uniting ten everyday consumer modules.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};
