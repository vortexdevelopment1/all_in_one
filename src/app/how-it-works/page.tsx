import type { Metadata } from "next";
import { HowItWorksSection } from "@/sections/HowItWorksSection";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Understand how the Unified Consumer Super App organizes everyday life in three simple stages.",
};

export default function HowItWorksPage() {
  return <HowItWorksSection />;
}
