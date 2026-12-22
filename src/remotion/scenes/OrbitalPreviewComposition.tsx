import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  ArrowLeftRight,
  CalendarCheck2,
  CircleDot,
  Compass,
  HeartHandshake,
  Home,
  MapPin,
  ShieldCheck,
  Shirt,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { REMOTION_MODULES } from "../module-data";

const ICONS: Record<string, LucideIcon> = {
  meet: Users,
  circles: CircleDot,
  "my-day": CalendarCheck2,
  home: Home,
  "borrow-and-lend": ArrowLeftRight,
  "my-wardrobe": Shirt,
  "check-warranty": ShieldCheck,
  family: HeartHandshake,
  neighbourhood: MapPin,
  "explore-and-ask": Compass,
};

const TAGLINES = [
  "The future is our purpose",
  "The future is a belief",
  "One App. Every Part of Your Life.",
] as const;

const STAR_DOTS = [
  { x: 5, y: 12, s: 3 },
  { x: 11, y: 36, s: 2.5 },
  { x: 16, y: 64, s: 3.5 },
  { x: 22, y: 84, s: 2.5 },
  { x: 27, y: 18, s: 3 },
  { x: 34, y: 74, s: 3 },
  { x: 41, y: 12, s: 2.5 },
  { x: 47, y: 88, s: 3 },
  { x: 54, y: 10, s: 2.5 },
  { x: 61, y: 82, s: 3.5 },
  { x: 68, y: 16, s: 2.5 },
  { x: 75, y: 76, s: 3 },
  { x: 82, y: 14, s: 3.5 },
  { x: 88, y: 44, s: 2.5 },
  { x: 93, y: 68, s: 3 },
  { x: 96, y: 24, s: 3.5 },
  { x: 8, y: 48, s: 2.5 },
  { x: 91, y: 85, s: 2.5 },
] as const;

const RING_ITEMS = [
  { id: "circles", radius: 295, baseDeg: 325 },
  { id: "borrow-and-lend", radius: 295, baseDeg: 215 },
  { id: "my-wardrobe", radius: 225, baseDeg: 115 },
  { id: "check-warranty", radius: 225, baseDeg: 255 },
  { id: "family", radius: 295, baseDeg: 45 },
  { id: "neighbourhood", radius: 295, baseDeg: 145 },
] as const;

const EDGE_CARDS = [
  { id: "meet", x: 90, y: 110, driftX: 26, driftY: 18, phase: 0 },
  { id: "my-day", x: 90, y: 760, driftX: 22, driftY: -20, phase: 1.5 },
  { id: "home", x: 1470, y: 110, driftX: -26, driftY: 20, phase: 2.2 },
  { id: "explore-and-ask", x: 1470, y: 760, driftX: -22, driftY: -18, phase: 0.8 },
] as const;

/**
 * 12s (360 frames @ 30fps) Preview of Proposed Orbital Home Upgrades:
 * - 0–195: Bold dotted concentric rings + drifting left/right organic cards + rotating tagline
 * - 195–255: "Click to Enter" trigger -> convergence into smoky rotating purple orb
 * - 255–360: Cosmic dark reveal with smoky rotating portal halo
 */
export function OrbitalPreviewComposition() {
  const frame = useCurrentFrame();
  const easeOutExpo = Easing.bezier(0.16, 1, 0.3, 1);

  const taglineIdx = frame < 75 ? 0 : frame < 145 ? 1 : 2;
  const convergeProgress = interpolate(frame, [195, 245], [0, 1], {
    easing: easeOutExpo,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cosmicOpacity = interpolate(frame, [242, 268], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const orbOpacity = interpolate(frame, [195, 212, 248, 265], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const orbScale = interpolate(frame, [195, 245], [0.45, 1.3], {
    easing: easeOutExpo,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ringScale = 1 + convergeProgress * 1.6;
  const ringOpacity = 1 - convergeProgress;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: cosmicOpacity > 0.5 ? "#05050b" : "#ffffff",
        fontFamily: "system-ui, -apple-system, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Light Orbit Stage */}
      <AbsoluteFill style={{ opacity: 1 - cosmicOpacity }}>
        {/* Star Dots */}
        {STAR_DOTS.map((d, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${d.x}%`,
              top: `${d.y}%`,
              width: d.s,
              height: d.s,
              borderRadius: 999,
              backgroundColor: "rgba(17,19,26,0.35)",
            }}
          />
        ))}

        {/* Bold Dotted Concentric Circles (SVG for crisp bold round dots) */}
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            transform: `scale(${ringScale})`,
            opacity: ringOpacity,
          }}
        >
          {[320, 450, 590, 730].map((size, idx) => {
            const rot = (idx % 2 === 0 ? 1 : -1) * frame * (0.28 + idx * 0.08);
            return (
              <svg
                key={size}
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                style={{
                  position: "absolute",
                  transform: `rotate(${rot}deg)`,
                }}
              >
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={size / 2 - 4}
                  fill="none"
                  stroke="rgba(17, 19, 26, 0.45)"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeDasharray="1 14"
                />
              </svg>
            );
          })}
        </AbsoluteFill>

        {/* Animated Drifting Left/Right Organic Module Cards */}
        {EDGE_CARDS.map((edge) => {
          const mod = REMOTION_MODULES.find((m) => m.id === edge.id);
          if (!mod) return null;
          const Icon = ICONS[mod.id] ?? Compass;

          const floatX = Math.sin(frame * 0.035 + edge.phase) * edge.driftX;
          const floatY = Math.cos(frame * 0.03 + edge.phase) * edge.driftY;
          const floatRot = Math.sin(frame * 0.025 + edge.phase) * 2.5;

          const targetX = 820 - edge.x;
          const targetY = 470 - edge.y;
          const curX = edge.x + floatX * (1 - convergeProgress) + targetX * convergeProgress;
          const curY = edge.y + floatY * (1 - convergeProgress) + targetY * convergeProgress;
          const curScale = 1 - convergeProgress * 0.85;

          return (
            <div
              key={mod.id}
              style={{
                position: "absolute",
                left: curX,
                top: curY,
                width: 340,
                padding: "22px 24px",
                borderRadius: "40px 52px 44px 56px",
                border: "1px solid rgba(17,19,26,0.12)",
                background:
                  "linear-gradient(135deg, rgba(124,110,246,0.14) 0%, #ffffff 55%, rgba(226,169,82,0.12) 100%)",
                boxShadow: "0 20px 44px -12px rgba(17,19,26,0.14)",
                transform: `scale(${curScale}) rotate(${floatRot}deg)`,
                opacity: 1 - convergeProgress,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 10,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#3b28cc",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
                  }}
                >
                  <Icon size={20} />
                </div>
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#686e82",
                  }}
                >
                  {String(mod.order).padStart(2, "0")}
                </span>
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#11131a" }}>{mod.name}</div>
              <div style={{ fontSize: 13, color: "#3f4454", marginTop: 4, lineHeight: 1.45 }}>
                {mod.description}
              </div>
            </div>
          );
        })}

        {/* 6 Orbiting Ring Module Badges */}
        {RING_ITEMS.map((item) => {
          const mod = REMOTION_MODULES.find((m) => m.id === item.id);
          if (!mod) return null;
          const Icon = ICONS[mod.id] ?? Compass;
          const angle = ((item.baseDeg + frame * 0.45) * Math.PI) / 180;
          const r = item.radius * (1 - convergeProgress * 0.88);
          const cx = 960 + r * Math.cos(angle);
          const cy = 540 + r * Math.sin(angle);

          return (
            <div
              key={mod.id}
              style={{
                position: "absolute",
                left: cx,
                top: cy,
                transform: `translate(-50%, -50%) scale(${1 - convergeProgress * 0.8})`,
                opacity: 1 - convergeProgress,
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 18px",
                borderRadius: 999,
                border: "1px solid rgba(17,19,26,0.12)",
                backgroundColor: "rgba(255,255,255,0.96)",
                boxShadow: "0 14px 32px -8px rgba(17,19,26,0.16)",
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 999,
                  backgroundColor: "rgba(59,40,204,0.1)",
                  color: "#3b28cc",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={15} />
              </span>
              <span
                style={{ fontSize: 14, fontWeight: 700, color: "#11131a", whiteSpace: "nowrap" }}
              >
                {mod.name}
              </span>
            </div>
          );
        })}

        {/* Center Brand & Rotating Tagline */}
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            opacity: 1 - convergeProgress,
            transform: `scale(${1 - convergeProgress * 0.15})`,
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.28em", color: "#11131a" }}>
            UNIFIED CONSUMER SUPER APP
          </div>
          <div
            style={{
              marginTop: 14,
              fontSize: 58,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              background: "linear-gradient(90deg, #3b28cc 0%, #7c6ef6 50%, #3b28cc 100%)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            {TAGLINES[taglineIdx]}
          </div>

          {/* Click to Enter Circle */}
          <div
            style={{
              position: "absolute",
              left: 1120,
              top: 390,
              width: 86,
              height: 86,
              borderRadius: 999,
              backgroundColor: frame >= 180 ? "#3b28cc" : "#11131a",
              color: "#ffffff",
              fontSize: 13,
              fontWeight: 600,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 16px 36px -8px rgba(17,19,26,0.35)",
              transform: `scale(${frame >= 180 && frame < 195 ? 0.92 : 1})`,
            }}
          >
            <span>Click to</span>
            <span>Enter</span>
          </div>
        </AbsoluteFill>

        {/* Smoky Rotating Converging Orb (195–255) */}
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: orbOpacity,
          }}
        >
          <div
            style={{
              position: "relative",
              width: 260,
              height: 260,
              transform: `scale(${orbScale})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Outer Smoky Rotating Halo */}
            <div
              style={{
                position: "absolute",
                inset: -50,
                borderRadius: 999,
                background:
                  "conic-gradient(from 0deg, rgba(124,110,246,0.65), rgba(226,169,82,0.35), rgba(59,40,204,0.7), rgba(124,110,246,0.65))",
                filter: "blur(32px)",
                transform: `rotate(${frame * 4}deg)`,
              }}
            />
            {/* Rotating Bold Dotted Ring around Orb */}
            <svg
              width={250}
              height={250}
              viewBox="0 0 250 250"
              style={{ position: "absolute", transform: `rotate(${-frame * 2.5}deg)` }}
            >
              <circle
                cx={125}
                cy={125}
                r={118}
                fill="none"
                stroke="rgba(124,110,246,0.75)"
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="2 12"
              />
            </svg>
            {/* Inner Core */}
            <div
              style={{
                position: "relative",
                width: 190,
                height: 190,
                borderRadius: 999,
                background: "radial-gradient(circle, #4e3ce6 0%, #2a1d99 75%, #19125e 100%)",
                color: "#ffffff",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                fontSize: 15,
                fontWeight: 600,
                boxShadow: "0 0 60px 16px rgba(94,74,227,0.55)",
              }}
            >
              All 10 modules
              <br />
              coming together
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>

      {/* Cosmic Dark Reveal with Smoky Rotating Portal Halo (245–360) */}
      <AbsoluteFill
        style={{
          backgroundColor: "#05050b",
          opacity: cosmicOpacity,
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          color: "#ffffff",
        }}
      >
        {STAR_DOTS.map((d, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${d.x}%`,
              top: `${d.y}%`,
              width: d.s,
              height: d.s,
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.65)",
            }}
          />
        ))}

        <div style={{ position: "relative", zIndex: 10 }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.28em",
              color: "rgba(255,255,255,0.75)",
            }}
          >
            THE FUTURE IS TODAY
          </div>
          <div style={{ fontSize: 54, fontWeight: 700, letterSpacing: "-0.03em", marginTop: 10 }}>
            One App. Every Part of Your Life.
          </div>

          {/* Smoky Portal Window */}
          <div
            style={{
              position: "relative",
              width: 320,
              height: 320,
              margin: "36px auto 0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Smoky Rotating Nebula */}
            <div
              style={{
                position: "absolute",
                inset: -38,
                borderRadius: 999,
                background:
                  "conic-gradient(from 0deg, rgba(124,110,246,0.55), rgba(59,40,204,0.2), rgba(226,169,82,0.35), rgba(124,110,246,0.55))",
                filter: "blur(28px)",
                transform: `rotate(${frame * 1.8}deg)`,
              }}
            />
            <div
              style={{
                position: "relative",
                width: 280,
                height: 280,
                borderRadius: 999,
                border: "2px solid rgba(124,110,246,0.6)",
                backgroundColor: "rgba(14,11,34,0.92)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: 24,
              }}
            >
              <span
                style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: "#e2a952" }}
              >
                10 MODULES · 1 HUB
              </span>
              <span style={{ fontSize: 20, fontWeight: 700, marginTop: 8 }}>
                Unified Mobile Ecosystem
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Purple Wave Horizon */}
        <div
          style={{
            position: "absolute",
            bottom: -140,
            left: "50%",
            width: "140%",
            height: 240,
            transform: "translateX(-50%)",
            borderRadius: "100%",
            background: "linear-gradient(90deg, #3b28cc, #6d5ef2, #3b28cc)",
            opacity: 0.9,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
