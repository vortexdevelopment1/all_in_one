import type { CSSProperties } from "react";
import {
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
import { REMOTION_MODULES } from "../module-data";

const cardStyle: CSSProperties = {
  borderRadius: 16,
  border: "1px solid rgba(255,255,255,0.12)",
  background: "rgba(255,255,255,0.05)",
  padding: "14px 16px",
};

const accentCardStyle = (accentHex: string): CSSProperties => ({
  borderRadius: 16,
  border: `1px solid ${accentHex}66`,
  background: `${accentHex}24`,
  padding: "14px 16px",
});

export function ModuleScreen({ moduleId }: { moduleId: string }) {
  const mod = REMOTION_MODULES.find((m) => m.id === moduleId) ?? REMOTION_MODULES[0];
  const Icon = mod.icon;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        gap: 12,
        color: "#ffffff",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Top App Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          paddingBottom: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: `${mod.accentHex}33`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: mod.accentHex,
            }}
          >
            <Icon size={15} />
          </div>
          <div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.55)", fontWeight: 600 }}>
              {mod.category.toUpperCase()}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>{mod.name}</div>
          </div>
        </div>
        <span
          style={{
            fontSize: 11,
            fontFamily: "monospace",
            color: "rgba(255,255,255,0.6)",
            background: "rgba(255,255,255,0.08)",
            padding: "3px 8px",
            borderRadius: 999,
          }}
        >
          {String(mod.order).padStart(2, "0")}/10
        </span>
      </div>

      {/* Main Module UI Content */}
      <div
        style={{
          display: "flex",
          flex: 1,
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        {renderModuleBody(mod.id, mod.accentHex)}
      </div>

      {/* Bottom Mobile App Navigation */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          borderRadius: 14,
          background: "rgba(255,255,255,0.06)",
          padding: "10px 0",
          color: "rgba(255,255,255,0.55)",
        }}
      >
        <Home size={16} />
        <Compass size={16} color={mod.accentHex} />
        <Bell size={16} />
        <User size={16} />
      </div>
    </div>
  );
}

function renderModuleBody(id: string, accent: string) {
  switch (id) {
    case "meet":
      return (
        <>
          <div style={accentCardStyle(accent)}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 11,
                color: "rgba(255,255,255,0.75)",
              }}
            >
              <span>Upcoming Activity</span>
              <span
                style={{
                  background: "rgba(255,255,255,0.16)",
                  padding: "2px 8px",
                  borderRadius: 999,
                }}
              >
                Saturday
              </span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, marginTop: 6 }}>
              Book &amp; Coffee Meetup
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 11,
                color: "rgba(255,255,255,0.7)",
                marginTop: 4,
              }}
            >
              <Calendar size={12} /> Community Lounge · 4:30 PM
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div style={cardStyle}>
              <Users size={16} color="#e2a952" />
              <div style={{ fontSize: 13, fontWeight: 600, marginTop: 8 }}>Kitty Groups</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>Monthly gatherings</div>
            </div>
            <div style={cardStyle}>
              <Sparkles size={16} color={accent} />
              <div style={{ fontSize: 13, fontWeight: 600, marginTop: 8 }}>Social Events</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>Curated interests</div>
            </div>
          </div>
          <div
            style={{
              ...cardStyle,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 600 }}>Morning Walk Club</span>
            <span
              style={{
                fontSize: 11,
                background: accent,
                padding: "4px 10px",
                borderRadius: 999,
                fontWeight: 600,
              }}
            >
              Explore
            </span>
          </div>
        </>
      );

    case "circles":
      return (
        <>
          <div style={cardStyle}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 11,
                color: "#e2a952",
                fontWeight: 600,
              }}
            >
              <MessageSquare size={13} /> Community Feed
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, marginTop: 6 }}>Local Creators Circle</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.68)", marginTop: 4 }}>
              Active discussion: Shared workspace tips &amp; local meetups
            </div>
          </div>
          <div style={accentCardStyle(accent)}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                <Briefcase size={15} color="#e2a952" /> Opportunities
              </span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.75)" }}>Open</span>
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.72)", marginTop: 6 }}>
              Community referrals, part-time collaborations &amp; peer support
            </div>
          </div>
          <div
            style={{
              ...cardStyle,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 600 }}>Ask Your Circle</span>
            <span style={{ fontSize: 11, color: accent, fontWeight: 600 }}>New Post</span>
          </div>
        </>
      );

    case "my-day":
      return (
        <>
          <div
            style={{
              ...accentCardStyle(accent),
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Calendar size={16} color={accent} />
              <span style={{ fontSize: 14, fontWeight: 700 }}>Today&apos;s Agenda</span>
            </div>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.75)" }}>Calendar</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { label: "Pay monthly electricity utility", done: true },
              { label: "Family dinner reminder at 8 PM", done: false },
              { label: "Review annual subscriptions", done: false },
            ].map((t) => (
              <div
                key={t.label}
                style={{
                  ...cardStyle,
                  padding: "10px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 5,
                    border: t.done ? `1px solid ${accent}` : "1px solid rgba(255,255,255,0.3)",
                    background: t.done ? accent : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {t.done ? <Check size={11} color="#090814" /> : null}
                </span>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.9)" }}>{t.label}</span>
              </div>
            ))}
          </div>
          <div style={{ ...cardStyle, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.75)" }}>
              Documents &amp; Notes
            </span>
            <span style={{ fontSize: 11, color: accent, fontWeight: 600 }}>Organized</span>
          </div>
        </>
      );

    case "home":
      return (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div style={cardStyle}>
              <Zap size={16} color="#e2a952" />
              <div style={{ fontSize: 13, fontWeight: 700, marginTop: 8 }}>Utilities</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>Power, Water, Gas</div>
            </div>
            <div style={cardStyle}>
              <Layers size={16} color={accent} />
              <div style={{ fontSize: 13, fontWeight: 700, marginTop: 8 }}>Properties</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>Records &amp; Docs</div>
            </div>
          </div>
          <div style={accentCardStyle(accent)}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              <span>Household Expenses</span>
              <span style={{ color: "#e2a952" }}>Tracked</span>
            </div>
            <div
              style={{
                marginTop: 10,
                height: 7,
                borderRadius: 999,
                background: "rgba(255,255,255,0.12)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "68%",
                  height: "100%",
                  background: "linear-gradient(90deg, #7c6ef6, #e2a952)",
                }}
              />
            </div>
          </div>
          <div
            style={{
              ...cardStyle,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 600 }}>Vehicles &amp; Service Log</span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.65)" }}>Up to date</span>
          </div>
        </>
      );

    case "borrow-and-lend":
      return (
        <>
          <div style={cardStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                <Package size={15} color={accent} /> Cordless Drill Kit
              </span>
              <span
                style={{
                  fontSize: 10,
                  background: "rgba(52,211,153,0.2)",
                  color: "#6ee7b7",
                  padding: "3px 8px",
                  borderRadius: 999,
                }}
              >
                Available
              </span>
            </div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.65)", marginTop: 6 }}>
              Shared within your trusted community
            </div>
          </div>
          <div style={cardStyle}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>Camping Tent (4-Person)</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 4 }}>
              Return date reminder enabled
            </div>
          </div>
          <div
            style={{
              ...accentCardStyle(accent),
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 600 }}>Borrow Request</span>
            <span
              style={{
                fontSize: 11,
                background: "#ffffff",
                color: "#090814",
                padding: "4px 12px",
                borderRadius: 999,
                fontWeight: 700,
              }}
            >
              Send
            </span>
          </div>
        </>
      );

    case "my-wardrobe":
      return (
        <>
          <div style={{ display: "flex", gap: 8 }}>
            {["Casual", "Workwear", "Festive"].map((cat, idx) => (
              <span
                key={cat}
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "7px 0",
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 600,
                  background: idx === 0 ? accent : "rgba(255,255,255,0.08)",
                  color: idx === 0 ? "#090814" : "rgba(255,255,255,0.8)",
                }}
              >
                {cat}
              </span>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div style={cardStyle}>
              <Shirt size={16} color="#e2a952" />
              <div style={{ fontSize: 13, fontWeight: 700, marginTop: 8 }}>Digital Closet</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>
                Organized by season
              </div>
            </div>
            <div style={cardStyle}>
              <Sparkles size={16} color={accent} />
              <div style={{ fontSize: 13, fontWeight: 700, marginTop: 8 }}>Outfit Planner</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>Daily combinations</div>
            </div>
          </div>
          <div
            style={{
              ...accentCardStyle(accent),
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 600 }}>Clothing Marketplace</span>
            <span style={{ fontSize: 11, color: "#ffffff", fontWeight: 600 }}>Discover</span>
          </div>
        </>
      );

    case "check-warranty":
      return (
        <>
          <div style={cardStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                <ShieldCheck size={15} color={accent} /> Kitchen Appliance
              </span>
              <span
                style={{
                  fontSize: 10,
                  background: "rgba(52,211,153,0.2)",
                  color: "#6ee7b7",
                  padding: "3px 8px",
                  borderRadius: 999,
                }}
              >
                Active
              </span>
            </div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.65)", marginTop: 6 }}>
              Registered product · Invoice saved
            </div>
          </div>
          <div style={cardStyle}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>Living Room Display</span>
              <span style={{ fontSize: 11, color: "#e2a952" }}>Claim Open</span>
            </div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 4 }}>
              Service follow-up scheduled
            </div>
          </div>
          <div
            style={{ ...accentCardStyle(accent), display: "flex", alignItems: "center", gap: 8 }}
          >
            <Bell size={15} color={accent} />
            <span style={{ fontSize: 12, fontWeight: 600 }}>Warranty &amp; Service Reminders</span>
          </div>
        </>
      );

    case "family":
      return (
        <>
          <div
            style={{
              ...cardStyle,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 700 }}>Family Space</span>
            <div style={{ display: "flex" }}>
              {["A", "R", "M", "S"].map((ch, idx) => (
                <span
                  key={ch}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 999,
                    background: idx % 2 === 0 ? "#7c6ef6" : accent,
                    border: "2px solid #090814",
                    marginLeft: idx === 0 ? 0 : -6,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10,
                    fontWeight: 700,
                  }}
                >
                  {ch}
                </span>
              ))}
            </div>
          </div>
          <div style={accentCardStyle(accent)}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              <Camera size={15} color={accent} /> Shared Albums &amp; Memories
            </div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.72)", marginTop: 6 }}>
              Private spaces with family member permissions
            </div>
          </div>
          <div
            style={{
              ...cardStyle,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              <Heart size={14} color={accent} /> Family Milestones
            </span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>Timeline</span>
          </div>
        </>
      );

    case "neighbourhood":
      return (
        <>
          <div
            style={{ ...accentCardStyle(accent), display: "flex", alignItems: "center", gap: 8 }}
          >
            <MapPin size={15} color={accent} />
            <span style={{ fontSize: 13, fontWeight: 700 }}>Nearby Services &amp; Businesses</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { name: "Home Maintenance", tag: "Local Service", icon: Wrench },
              { name: "Neighbourhood Studio", tag: "Local Business", icon: Clock },
              { name: "Community Pharmacy", tag: "Nearby Facility", icon: MapPin },
            ].map((row) => {
              const RowIcon = row.icon;
              return (
                <div
                  key={row.name}
                  style={{
                    ...cardStyle,
                    padding: "10px 14px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    <RowIcon size={13} color={accent} /> {row.name}
                  </span>
                  <span style={{ fontSize: 10, color: "rgba(255,255,255,0.6)" }}>{row.tag}</span>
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
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.22)",
              background: "rgba(255,255,255,0.1)",
              padding: "10px 14px",
              fontSize: 12,
              color: "rgba(255,255,255,0.85)",
            }}
          >
            <Search size={14} /> Ask across all 10 modules...
          </div>
          <div style={accentCardStyle(accent)}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#e2a952" }}>Suggested Prompt</div>
            <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>
              &ldquo;Which appliance warranties need a service follow-up?&rdquo;
            </div>
          </div>
          <div style={cardStyle}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.8)" }}>
              Intelligent Assistant
            </div>
            <div
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.68)",
                marginTop: 4,
                lineHeight: 1.45,
              }}
            >
              Connecting Check Warranty, Home records, and My Day reminders in one response.
            </div>
          </div>
        </>
      );
  }
}
