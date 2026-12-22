import type { Metadata } from "next";
import { MotionShowcase } from "@/components/ui/MotionShowcase";

export const metadata: Metadata = {
  title: "Design & Motion Preview",
  description: "Isolated preview of Phase 1 design tokens and Framer Motion primitives.",
};

export default function MotionPreviewPage() {
  return <MotionShowcase />;
}
