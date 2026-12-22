import type { ReactNode } from "react";

interface CinematicPhoneProps {
  wireframeOpacity: number;
  uiOpacity: number;
  accentHex?: string;
  children: ReactNode;
}

export function CinematicPhone({
  wireframeOpacity,
  uiOpacity,
  accentHex = "#7c6ef6",
  children,
}: CinematicPhoneProps) {
  return (
    <div
      style={{
        position: "relative",
        width: 390,
        height: 780,
      }}
    >
      {/* Ambient Device Rim Glow */}
      <div
        style={{
          position: "absolute",
          inset: -28,
          borderRadius: 68,
          background: `radial-gradient(circle, ${accentHex}44 0%, transparent 72%)`,
          filter: "blur(32px)",
        }}
      />

      {/* Outer Wireframe Blueprint Outline */}
      <div
        style={{
          position: "absolute",
          inset: -10,
          borderRadius: 62,
          border: "2px dashed #a79bff",
          opacity: wireframeOpacity,
        }}
      />

      {/* Phone Hardware Frame */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 56,
          padding: 12,
          border: `1.5px solid ${wireframeOpacity > 0.5 ? "rgba(167,155,255,0.75)" : "rgba(255,255,255,0.22)"}`,
          background: "linear-gradient(180deg, #272250 0%, #14112c 55%, #0a0818 100%)",
          boxShadow: "0 40px 90px -20px rgba(10, 8, 28, 0.85)",
          boxSizing: "border-box",
        }}
      >
        {/* Screen Surface */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            borderRadius: 46,
            overflow: "hidden",
            backgroundColor: "#090814",
            border: "1px solid rgba(255,255,255,0.12)",
            padding: "18px 18px 20px",
            display: "flex",
            flexDirection: "column",
            boxSizing: "border-box",
          }}
        >
          {/* Glass Sheen */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 45%, rgba(255,255,255,0.02) 100%)",
            }}
          />

          {/* Status Bar & Dynamic Island */}
          <div
            style={{
              position: "relative",
              zIndex: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
              padding: "0 6px",
            }}
          >
            <span
              style={{ fontFamily: "monospace", fontSize: 12, color: "rgba(255,255,255,0.72)" }}
            >
              12:00
            </span>
            <div
              style={{
                width: 96,
                height: 24,
                borderRadius: 999,
                backgroundColor: "#000000",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            />
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: 999,
                  backgroundColor: accentHex,
                }}
              />
              <span
                style={{
                  width: 14,
                  height: 7,
                  borderRadius: 2,
                  backgroundColor: "rgba(255,255,255,0.72)",
                }}
              />
            </div>
          </div>

          {/* Inner Morphing Layers */}
          <div style={{ position: "relative", flex: 1 }}>
            {/* Wireframe Blueprint Skeleton */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: wireframeOpacity,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 14,
              }}
            >
              <div
                style={{
                  height: 36,
                  borderRadius: 12,
                  border: "1px solid rgba(167,155,255,0.55)",
                  backgroundColor: "rgba(167,155,255,0.08)",
                }}
              />
              <div
                style={{
                  height: 150,
                  borderRadius: 16,
                  border: "1.5px dashed rgba(167,155,255,0.7)",
                  backgroundColor: "rgba(167,155,255,0.1)",
                }}
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div
                  style={{
                    height: 120,
                    borderRadius: 16,
                    border: "1px solid rgba(167,155,255,0.55)",
                  }}
                />
                <div
                  style={{
                    height: 120,
                    borderRadius: 16,
                    border: "1px solid rgba(167,155,255,0.55)",
                  }}
                />
              </div>
              <div
                style={{
                  height: 76,
                  borderRadius: 16,
                  border: "1px dashed rgba(167,155,255,0.55)",
                }}
              />
              <div
                style={{
                  height: 44,
                  borderRadius: 14,
                  border: "1px solid rgba(167,155,255,0.45)",
                  backgroundColor: "rgba(167,155,255,0.08)",
                }}
              />
            </div>

            {/* Live Module UI */}
            <div style={{ position: "relative", zIndex: 5, height: "100%", opacity: uiOpacity }}>
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
