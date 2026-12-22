"use client";

import {
  ArrowLeft,
  Bell,
  Briefcase,
  Calendar,
  Camera,
  Check,
  Clock,
  Compass,
  Heart,
  Home,
  Layers,
  MapPin,
  MessageSquare,
  Package,
  Search,
  ShieldCheck,
  Shirt,
  Sparkles,
  User,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { HERO_SHOWCASE_MODULES } from "./hero-showcase-data";

export function ModuleDetailScreen({
  moduleId,
  onNextModule,
}: {
  moduleId: string;
  onNextModule: () => void;
}) {
  const mod = HERO_SHOWCASE_MODULES.find((m) => m.id === moduleId) ?? HERO_SHOWCASE_MODULES[0];
  const Icon = mod.icon;

  return (
    <div className="flex h-full flex-col justify-between gap-2.5">
      {/* Top App Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <button
          type="button"
          onClick={onNextModule}
          aria-label="Next module preview"
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/85 transition-colors hover:bg-white/20"
        >
          <ArrowLeft className="h-2.5 w-2.5" aria-hidden="true" />
          <span>Hub</span>
        </button>
        <div className="flex items-center gap-1.5">
          <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span className="font-display text-xs font-semibold text-white">{mod.name}</span>
        </div>
        <span className="font-mono text-[10px] text-white/60">
          {String(mod.order).padStart(2, "0")}/10
        </span>
      </div>

      {/* Full-Height Module-Specific Interface */}
      <div className="flex flex-1 flex-col justify-between gap-2">
        {renderModuleSpecificUI(moduleId)}
      </div>

      {/* Bottom Mobile App Tab Bar + Active Caption */}
      <div className="space-y-2 border-t border-white/10 pt-2">
        <p className="line-clamp-2 text-[10px] leading-snug text-white/70">{mod.description}</p>
        <div className="flex items-center justify-around rounded-xl bg-white/[0.06] py-1.5 text-white/55">
          <Home className="h-3.5 w-3.5" aria-hidden="true" />
          <Compass className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <Bell className="h-3.5 w-3.5" aria-hidden="true" />
          <User className="h-3.5 w-3.5" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

function renderModuleSpecificUI(moduleId: string) {
  switch (moduleId) {
    case "meet":
      return (
        <>
          <div className="rounded-xl border border-primary/40 bg-primary/20 p-2.5">
            <div className="flex items-center justify-between text-[10px] text-white/80">
              <span>Featured Activity</span>
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[9px] text-white">
                This Weekend
              </span>
            </div>
            <p className="mt-1 text-xs font-semibold text-white">Book &amp; Coffee Meetup</p>
            <p className="mt-0.5 flex items-center gap-1 text-[10px] text-white/70">
              <Calendar className="h-3 w-3" /> Saturday · Community Lounge
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
              <Users className="h-3.5 w-3.5 text-accent" />
              <p className="mt-1 text-[11px] font-semibold text-white">Kitty Groups</p>
              <p className="text-[9px] text-white/60">Monthly circles</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <p className="mt-1 text-[11px] font-semibold text-white">Interests</p>
              <p className="text-[9px] text-white/60">Curated matches</p>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="text-[10px] font-medium text-white">Evening Walk Club</span>
            <span className="rounded-full bg-primary/30 px-2 py-0.5 text-[9px] text-white">
              Join
            </span>
          </div>
        </>
      );

    case "circles":
      return (
        <>
          <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-accent">
              <MessageSquare className="h-3 w-3" /> Community Feed
            </div>
            <p className="mt-1 text-xs font-semibold text-white">Design &amp; Builders Circle</p>
            <p className="mt-0.5 text-[10px] text-white/65">
              Discussion: Local co-working recommendations &amp; peer help
            </p>
          </div>
          <div className="rounded-xl border border-primary/35 bg-primary/15 p-2.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
                <Briefcase className="h-3.5 w-3.5 text-accent" />
                Opportunities Board
              </span>
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[9px] text-white">
                Active
              </span>
            </div>
            <p className="mt-1 text-[10px] text-white/70">
              Member referrals, part-time roles &amp; skill exchange
            </p>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="text-[10px] font-medium text-white">Community Help Desk</span>
            <span className="text-[9px] text-accent">Ask Circle</span>
          </div>
        </>
      );

    case "my-day":
      return (
        <>
          <div className="flex items-center justify-between rounded-xl border border-primary/35 bg-primary/15 px-3 py-2">
            <div className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-accent" />
              <span className="text-[11px] font-semibold text-white">Today&apos;s Agenda</span>
            </div>
            <span className="text-[10px] text-white/75">3 Tasks · 2 Alerts</span>
          </div>
          <div className="space-y-1.5">
            {[
              { label: "Review household utility bill", done: true },
              { label: "Confirm family milestone reminder", done: false },
              { label: "Renew annual cloud subscription", done: false },
            ].map((task) => (
              <div
                key={task.label}
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-2"
              >
                <span
                  className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded border",
                    task.done
                      ? "border-primary bg-primary text-white"
                      : "border-white/30 bg-transparent"
                  )}
                >
                  {task.done ? <Check className="h-2.5 w-2.5" /> : null}
                </span>
                <span className="truncate text-[10px] text-white/90">{task.label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="text-[10px] text-white/75">Important Dates &amp; Notes</span>
            <span className="text-[9px] font-semibold text-accent">Synced</span>
          </div>
        </>
      );

    case "home":
      return (
        <>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
              <Zap className="h-3.5 w-3.5 text-accent" />
              <p className="mt-1 text-[11px] font-semibold text-white">Utilities</p>
              <p className="text-[9px] text-white/60">Power, Water &amp; Gas</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
              <Layers className="h-3.5 w-3.5 text-primary" />
              <p className="mt-1 text-[11px] font-semibold text-white">Properties</p>
              <p className="text-[9px] text-white/60">Records &amp; Docs</p>
            </div>
          </div>
          <div className="rounded-xl border border-primary/35 bg-primary/15 p-2.5">
            <div className="flex items-center justify-between text-[11px] font-semibold text-white">
              <span>Monthly Expense Overview</span>
              <span className="text-accent">Tracked</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-primary to-accent" />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="text-[10px] font-medium text-white">Vehicle Service &amp; Docs</span>
            <span className="text-[9px] text-white/65">Up to date</span>
          </div>
        </>
      );

    case "borrow-and-lend":
      return (
        <>
          <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
                <Package className="h-3.5 w-3.5 text-accent" />
                Cordless Drill Kit
              </span>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[9px] font-semibold text-emerald-300">
                Available
              </span>
            </div>
            <p className="mt-1 text-[10px] text-white/65">Shared within your trusted circle</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-white">Camping Tent (4-Person)</span>
              <span className="text-[9px] text-white/60">Weekend</span>
            </div>
            <p className="mt-0.5 text-[10px] text-white/60">Return reminder enabled</p>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-primary/35 bg-primary/20 px-3 py-2">
            <span className="text-[10px] font-medium text-white">Borrow Request</span>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[9px] font-semibold text-[#090814]">
              Send
            </span>
          </div>
        </>
      );

    case "my-wardrobe":
      return (
        <>
          <div className="flex gap-1.5">
            {["Casual", "Workwear", "Festive"].map((cat, idx) => (
              <span
                key={cat}
                className={cn(
                  "flex-1 rounded-full py-1 text-center text-[10px] font-medium",
                  idx === 0 ? "bg-primary text-white" : "bg-white/10 text-white/75"
                )}
              >
                {cat}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
              <Shirt className="h-4 w-4 text-accent" />
              <p className="mt-1 text-[11px] font-semibold text-white">Digital Closet</p>
              <p className="text-[9px] text-white/60">Sorted by season</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
              <Sparkles className="h-4 w-4 text-primary" />
              <p className="mt-1 text-[11px] font-semibold text-white">Outfit Combos</p>
              <p className="text-[9px] text-white/60">Daily suggestions</p>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-primary/30 bg-primary/15 px-3 py-2">
            <span className="text-[10px] font-medium text-white">Clothing Marketplace</span>
            <span className="text-[9px] text-accent">Browse</span>
          </div>
        </>
      );

    case "check-warranty":
      return (
        <>
          <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
                <ShieldCheck className="h-3.5 w-3.5 text-accent" />
                Smart Kitchen Appliance
              </span>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[9px] font-semibold text-emerald-300">
                Covered
              </span>
            </div>
            <p className="mt-1 text-[10px] text-white/65">Invoice &amp; serial number stored</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-white">Living Room Display</span>
              <span className="text-[9px] text-white/60">Active Claim</span>
            </div>
            <p className="mt-0.5 text-[10px] text-white/60">Follow-up scheduled</p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-primary/35 bg-primary/15 px-3 py-2">
            <Bell className="h-3.5 w-3.5 text-accent" />
            <span className="text-[10px] font-medium text-white">
              Service &amp; Renewal Reminders
            </span>
          </div>
        </>
      );

    case "family":
      return (
        <>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="text-[11px] font-semibold text-white">Family Members</span>
            <div className="flex -space-x-1.5">
              {["A", "R", "M", "S"].map((initial) => (
                <span
                  key={initial}
                  className="flex h-5 w-5 items-center justify-center rounded-full border border-[#090814] bg-primary text-[9px] font-semibold text-white"
                >
                  {initial}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-primary/35 bg-primary/15 p-2.5">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-white">
              <Camera className="h-3.5 w-3.5 text-accent" />
              <span>Shared Albums &amp; Memories</span>
            </div>
            <p className="mt-1 text-[10px] text-white/70">
              Private spaces with role-based permissions
            </p>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="flex items-center gap-1.5 text-[10px] text-white">
              <Heart className="h-3 w-3 text-accent" /> Milestones Timeline
            </span>
            <span className="text-[9px] text-white/60">2026</span>
          </div>
        </>
      );

    case "neighbourhood":
      return (
        <>
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <MapPin className="h-3.5 w-3.5 text-accent" />
            <span className="text-[11px] font-medium text-white">Nearby Services &amp; Shops</span>
          </div>
          <div className="space-y-1.5">
            {[
              { name: "Home Maintenance", tag: "Local Service", icon: Wrench },
              { name: "Neighbourhood Studio", tag: "Local Business", icon: Clock },
              { name: "Community Pharmacy", tag: "Nearby Facility", icon: MapPin },
            ].map((item) => {
              const RowIcon = item.icon;
              return (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-2.5 py-2"
                >
                  <span className="flex items-center gap-2 text-[10px] font-medium text-white">
                    <RowIcon className="h-3 w-3 text-primary" />
                    {item.name}
                  </span>
                  <span className="text-[9px] text-white/60">{item.tag}</span>
                </div>
              );
            })}
          </div>
        </>
      );

    case "explore-and-ask":
    default:
      return (
        <>
          <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2">
            <Search className="h-3.5 w-3.5 text-white/75" />
            <span className="text-[11px] text-white/85">Ask across all 10 modules...</span>
          </div>
          <div className="rounded-xl border border-primary/40 bg-primary/20 p-2.5">
            <p className="text-[10px] font-semibold text-accent">Suggested Question</p>
            <p className="mt-1 text-[11px] text-white">
              &ldquo;Which appliance warranties need a service follow-up?&rdquo;
            </p>
          </div>
          <div className="space-y-1.5 rounded-xl border border-white/10 bg-white/5 p-2.5">
            <p className="text-[10px] font-semibold text-white/85">Assistant Response</p>
            <p className="text-[10px] leading-relaxed text-white/70">
              Connecting Check Warranty, Home records, and My Day reminders in one answer.
            </p>
          </div>
        </>
      );
  }
}
