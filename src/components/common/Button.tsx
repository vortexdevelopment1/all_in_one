"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import { buttonInteraction } from "@/animations";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-foreground-inverse shadow-sm hover:bg-primary-hover focus-visible:outline-primary",
  secondary:
    "bg-surface-elevated text-foreground border border-border hover:border-border-strong hover:bg-surface-muted",
  outline:
    "border border-border-strong bg-transparent text-foreground hover:bg-primary-soft hover:border-primary/40",
  ghost: "bg-transparent text-foreground-secondary hover:bg-surface-muted hover:text-foreground",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs rounded-[var(--radius-sm)]",
  md: "h-11 px-5 text-sm rounded-[var(--radius-full)]",
  lg: "h-12 px-7 text-base rounded-[var(--radius-full)]",
};

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      whileHover={buttonInteraction.hover}
      whileTap={buttonInteraction.tap}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
