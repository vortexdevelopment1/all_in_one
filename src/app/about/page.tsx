import type { Metadata } from "next";
import { AboutSection } from "@/sections/AboutSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how the Unified Consumer Super App brings ten everyday consumer modules together in one cohesive mobile platform.",
};

export default function AboutPage() {
  return <AboutSection />;
}
