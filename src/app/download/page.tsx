import type { Metadata } from "next";
import { AppDownloadSection } from "@/sections/AppDownloadSection";

export const metadata: Metadata = {
  title: "Download App",
  description:
    "The Unified Consumer Super App mobile application is coming soon for iOS and Android.",
};

export default function DownloadPage() {
  return <AppDownloadSection />;
}
