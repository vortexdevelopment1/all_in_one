export type ModuleLayoutVariant = "standard" | "wide" | "feature";
export type ModuleTone = "primary" | "accent" | "neutral";

export interface AppModule {
  id: string;
  order: number;
  slug: string;
  name: string;
  category: string;
  description: string;
  highlights: readonly string[];
  layout: ModuleLayoutVariant;
  tone: ModuleTone;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
}
