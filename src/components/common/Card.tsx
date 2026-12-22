"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cardHover } from "@/animations";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  interactive?: boolean;
  className?: string;
}

export function Card({ children, interactive = false, className }: CardProps) {
  const baseClasses = cn(
    "rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-6 shadow-sm transition-shadow duration-300",
    interactive && "hover:border-border hover:shadow-[var(--shadow-card-hover)]",
    className
  );

  if (!interactive) {
    return <div className={baseClasses}>{children}</div>;
  }

  return (
    <motion.div initial="rest" whileHover="hover" variants={cardHover} className={baseClasses}>
      {children}
    </motion.div>
  );
}
