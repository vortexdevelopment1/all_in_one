import type { Metadata } from "next";
import { ContactSection } from "@/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Enquiries, local service partnerships, and early release updates for the Unified Consumer Super App.",
};

export default function ContactPage() {
  return <ContactSection />;
}
