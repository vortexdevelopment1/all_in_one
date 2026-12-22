import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-3",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-primary">
          {eyebrow}
        </p>
      ) : null}
      <Tag className="font-display text-[length:var(--text-h2)] font-semibold leading-[var(--leading-snug)] text-foreground">
        {title}
      </Tag>
      {subtitle ? (
        <p className="text-[length:var(--text-body-lg)] leading-[var(--leading-relaxed)] text-muted">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
