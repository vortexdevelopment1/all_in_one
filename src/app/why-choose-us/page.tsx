import type { Metadata } from "next";
import { WhyChooseUsSection } from "@/sections/WhyChooseUsSection";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description:
    "Discover the five core advantages of uniting everyday consumer needs into one mobile platform.",
};

export default function WhyChooseUsPage() {
  return <WhyChooseUsSection />;
}
