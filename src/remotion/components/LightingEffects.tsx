import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
}

const PARTICLES: readonly Particle[] = [
  { x: 12, y: 18, size: 3, speed: 0.35, opacity: 0.45 },
  { x: 24, y: 72, size: 2, speed: 0.25, opacity: 0.3 },
  { x: 35, y: 34, size: 4, speed: 0.4, opacity: 0.35 },
  { x: 48, y: 14, size: 2.5, speed: 0.3, opacity: 0.4 },
  { x: 63, y: 26, size: 3.5, speed: 0.28, opacity: 0.45 },
  { x: 78, y: 65, size: 2.5, speed: 0.38, opacity: 0.35 },
  { x: 88, y: 22, size: 3, speed: 0.22, opacity: 0.4 },
  { x: 19, y: 52, size: 2, speed: 0.32, opacity: 0.3 },
  { x: 71, y: 44, size: 3, speed: 0.27, opacity: 0.35 },
  { x: 92, y: 78, size: 2.5, speed: 0.34, opacity: 0.3 },
];

export function LightingEffects({
  horizonY,
  horizonOpacity,
  accentHex = "#7c6ef6",
}: {
  horizonY: number;
  horizonOpacity: number;
  accentHex?: string;
}) {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#05050b", overflow: "hidden" }}>
      {/* Subtle Cosmic Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.16,
          backgroundImage: "radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Ambient Purple-Blue Radial Lighting */}
      <div
        style={{
          position: "absolute",
          top: "18%",
          left: "50%",
          width: 960,
          height: 960,
          transform: "translate(-50%, -50%)",
          borderRadius: "9999px",
          background: `radial-gradient(circle, ${accentHex}2a 0%, rgba(59,40,204,0.12) 45%, transparent 72%)`,
          filter: "blur(60px)",
        }}
      />

      {/* Subtle Deterministic Particles */}
      {PARTICLES.map((p, idx) => {
        const driftY = interpolate((frame * p.speed + idx * 40) % 240, [0, 240], [20, -40]);
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              borderRadius: "9999px",
              backgroundColor: "#c7c0ff",
              opacity: p.opacity,
              transform: `translate3d(0, ${driftY}px, 0)`,
            }}
          />
        );
      })}

      {/* Glowing Purple-Blue Horizon Arc */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: -1120,
          width: "150%",
          height: 1320,
          transform: `translate3d(-50%, ${horizonY}px, 0)`,
          opacity: horizonOpacity,
          borderRadius: "100%",
          borderTop: "3px solid #9b8cff",
          backgroundColor: "#05050b",
          boxShadow: `0 -36px 140px 24px ${accentHex}88, 0 -10px 45px 6px rgba(124,110,246,0.6)`,
        }}
      />
    </AbsoluteFill>
  );
}
