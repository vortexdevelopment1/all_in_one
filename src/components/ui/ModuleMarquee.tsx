import { APP_MODULES } from "@/data/modules";

export function ModuleMarquee() {
  return (
    <div
      aria-label="All 10 consumer modules"
      className="relative w-full overflow-hidden border-y border-border-subtle bg-surface/60 py-3.5 backdrop-blur-sm"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent sm:w-24"
      />

      <div className="animate-marquee flex w-max items-center">
        {/* Primary track */}
        <ul className="flex shrink-0 items-center gap-6 px-3 sm:gap-10 sm:px-5">
          {APP_MODULES.map((mod) => (
            <li key={mod.id} className="flex items-center gap-3 whitespace-nowrap">
              <span className="font-mono text-[11px] font-semibold text-primary/70">
                {String(mod.order).padStart(2, "0")}
              </span>
              <span className="font-display text-sm font-medium text-foreground-secondary">
                {mod.name}
              </span>
              <span className="h-1 w-1 rounded-full bg-border-strong" aria-hidden="true" />
            </li>
          ))}
        </ul>

        {/* Seamless duplicate track */}
        <ul aria-hidden="true" className="flex shrink-0 items-center gap-6 px-3 sm:gap-10 sm:px-5">
          {APP_MODULES.map((mod) => (
            <li key={`${mod.id}-dup`} className="flex items-center gap-3 whitespace-nowrap">
              <span className="font-mono text-[11px] font-semibold text-primary/70">
                {String(mod.order).padStart(2, "0")}
              </span>
              <span className="font-display text-sm font-medium text-foreground-secondary">
                {mod.name}
              </span>
              <span className="h-1 w-1 rounded-full bg-border-strong" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
