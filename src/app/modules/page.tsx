import type { Metadata } from "next";
import { ModulesSection } from "@/sections/ModulesSection";

export const metadata: Metadata = {
  title: "Explore All 10 Modules",
  description:
    "Explore Meet, Circles, My Day, Home, Borrow & Lend, My Wardrobe, Check Warranty, Family, Neighbourhood, and Explore & Ask.",
};

export default function ModulesPage() {
  return <ModulesSection />;
}
