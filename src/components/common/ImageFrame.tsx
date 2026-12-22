import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AspectRatio = "square" | "video" | "portrait" | "wide";

interface ImageFrameProps {
  children: ReactNode;
  aspect?: AspectRatio;
  className?: string;
}

const ASPECT_CLASSES: Record<AspectRatio, string> = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[4/5]",
  wide: "aspect-[16/10]",
};

export function ImageFrame({ children, aspect = "wide", className }: ImageFrameProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface-muted",
        ASPECT_CLASSES[aspect],
        className
      )}
    >
      {children}
    </div>
  );
}
