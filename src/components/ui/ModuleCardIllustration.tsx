import { Calendar, Car, Home, MessageCircle, Search, Sparkles, Users, Zap } from "lucide-react";

export function ModuleCardIllustration({ moduleId }: { moduleId: string }) {
  if (moduleId === "meet") {
    return (
      <div
        aria-hidden="true"
        className="flex flex-col gap-2.5 rounded-[var(--radius-md)] border border-primary/15 bg-surface/90 p-3.5 shadow-sm"
      >
        <div className="flex items-center justify-between rounded-lg bg-primary-soft/70 px-3 py-2">
          <span className="flex items-center gap-2 text-xs font-semibold text-primary">
            <Users className="h-3.5 w-3.5" />
            Activities &amp; Events
          </span>
          <span className="rounded-full bg-surface px-2 py-0.5 text-[10px] font-medium text-foreground">
            Social
          </span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-border-subtle bg-background-secondary/60 px-3 py-2">
          <span className="flex items-center gap-2 text-xs font-medium text-foreground">
            <Calendar className="h-3.5 w-3.5 text-accent" />
            Kitty Groups
          </span>
          <span className="h-2 w-2 rounded-full bg-primary" />
        </div>
      </div>
    );
  }

  if (moduleId === "home") {
    return (
      <div
        aria-hidden="true"
        className="grid grid-cols-2 gap-2 rounded-[var(--radius-md)] border border-border-subtle bg-background-secondary/60 p-3.5"
      >
        {[
          { label: "Utilities", icon: Zap },
          { label: "Vehicles", icon: Car },
          { label: "Properties", icon: Home },
          { label: "Expenses", icon: Sparkles },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-2.5 py-2 shadow-sm"
            >
              <Icon className="h-3.5 w-3.5 text-primary" />
              <span className="text-[11px] font-medium text-foreground">{item.label}</span>
            </div>
          );
        })}
      </div>
    );
  }

  if (moduleId === "explore-and-ask") {
    return (
      <div
        aria-hidden="true"
        className="w-full space-y-2.5 rounded-[var(--radius-lg)] border border-white/15 bg-white/5 p-4 backdrop-blur-sm lg:max-w-sm"
      >
        <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs text-white/90">
          <Search className="h-3.5 w-3.5 shrink-0 text-white/75" />
          <span className="truncate">Search across all 10 modules...</span>
        </div>
        <div className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-white/80">
          <MessageCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
          <span>
            Conversational assistant connecting your everyday records &amp; local discovery.
          </span>
        </div>
      </div>
    );
  }

  return null;
}
