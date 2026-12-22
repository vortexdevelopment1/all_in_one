import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { ArrowRight, Layers } from "lucide-react";
import { REMOTION_MODULES } from "../module-data";
import { CinematicPhone } from "../components/CinematicPhone";
import { LightingEffects } from "../components/LightingEffects";
import { ModuleInfoCard } from "../components/ModuleInfoCard";
import { ModuleScreen } from "../components/ModuleScreens";

/**
 * 30s (900 frames @ 30fps) 6-Scene Cinematic Hero Sequence:
 * Scene 1 (0–90):     Cinematic Opening
 * Scene 2 (90–150):   Phone Entrance (horizon sweep + wireframe rise)
 * Scene 3 (150–195):  Wireframe Morph into full smartphone
 * Scene 4 (195–765):  10 Module Showcase (57 frames = 1.9s per module)
 * Scene 5 (765–825):  Luminous Portal (lavender stage + glowing orb)
 * Scene 6 (825–900):  Brand Reveal (Dynamic Island zoom -> loop to Scene 1)
 */
const MODULE_START = 195;
const MODULE_FRAMES = 57; // 10 * 57 = 570 frames (195 -> 765)

export function HeroCinematicComposition() {
  const frame = useCurrentFrame();
  const easeOutExpo = Easing.bezier(0.16, 1, 0.3, 1);

  // Active module calculation (Module 01 during Scene 3 morph, then 01..10 in Scene 4)
  const rawModuleIdx =
    frame < MODULE_START ? 0 : Math.min(9, Math.floor((frame - MODULE_START) / MODULE_FRAMES));
  const activeModule = REMOTION_MODULES[rawModuleIdx] ?? REMOTION_MODULES[0];
  const localModuleFrame = frame < MODULE_START ? 0 : (frame - MODULE_START) % MODULE_FRAMES;
  const moduleProgress = frame < MODULE_START ? 0 : localModuleFrame / MODULE_FRAMES;

  // --- Scene 1: Opening Copy ---
  const heroHeadlineOpacity = interpolate(frame, [0, 22, 85, 115], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heroHeadlineY = interpolate(frame, [0, 28, 85, 120], [28, 0, 0, -60], {
    easing: easeOutExpo,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heroSubOpacity = interpolate(frame, [12, 34, 82, 110], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Horizon Sweep ---
  const horizonY = interpolate(frame, [0, 90, 150, 765], [40, 0, -340, -340], {
    easing: easeOutExpo,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const horizonOpacity = interpolate(frame, [0, 25, 750, 780], [0.5, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Scenes 2, 3 & 4: Persistent Phone ---
  const phoneVisibleOpacity = interpolate(frame, [88, 112, 755, 780], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneY = interpolate(frame, [88, 148], [520, 0], {
    easing: easeOutExpo,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneX = interpolate(frame, [185, 220], [0, -240], {
    easing: easeOutExpo,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneScale = interpolate(frame, [88, 148, 755, 785], [0.92, 1, 1, 1.15], {
    easing: easeOutExpo,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const wireframeOpacity = interpolate(frame, [145, 190], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const uiOpacity = interpolate(frame, [150, 195], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Scene 4: Module Info Card & Module Crossfade ---
  const cardEnterOpacity = interpolate(frame, [195, 220, 748, 770], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const moduleSwapOpacity =
    frame < MODULE_START
      ? 1
      : interpolate(localModuleFrame, [0, 8, MODULE_FRAMES - 8, MODULE_FRAMES], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const moduleSwapY =
    frame < MODULE_START
      ? 0
      : interpolate(localModuleFrame, [0, 10], [14, 0], {
          easing: easeOutExpo,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // --- Scenes 5 & 6: Luminous Lavender Overlay ---
  const lightOverlayOpacity = interpolate(frame, [758, 786, 875, 900], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const portalOrbOpacity = interpolate(frame, [765, 785, 818, 835], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const portalOrbScale = interpolate(frame, [765, 825], [0.75, 1.15], {
    easing: easeOutExpo,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const islandOpacity = interpolate(frame, [820, 842, 882, 900], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const islandY = interpolate(frame, [820, 852], [90, 0], {
    easing: easeOutExpo,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#05050b",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Persistent Cosmic Backdrop, Particles & Horizon Arc */}
      <LightingEffects
        horizonY={horizonY}
        horizonOpacity={horizonOpacity}
        accentHex={activeModule.accentHex}
      />

      {/* Scene 1: Cinematic Opening Typography */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "0 120px",
          opacity: heroHeadlineOpacity,
          transform: `translate3d(0, ${heroHeadlineY}px, 0)`,
        }}
      >
        <div style={{ maxWidth: 980 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 18px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.16)",
              backgroundColor: "rgba(255,255,255,0.08)",
              color: "#e8e6ff",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 28,
            }}
          >
            <Layers size={15} color="#e2a952" />
            Unified Consumer Super App
          </div>

          <h1
            style={{
              fontSize: 82,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: "#ffffff",
              margin: "0 0 24px 0",
            }}
          >
            One App.{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #a79bff 0%, #d4ceff 55%, #e2a952 100%)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Every Part of Your Life.
            </span>
          </h1>

          <p
            style={{
              fontSize: 24,
              lineHeight: 1.5,
              color: "rgba(255,255,255,0.78)",
              maxWidth: 740,
              margin: "0 auto 36px",
              opacity: heroSubOpacity,
            }}
          >
            Bring together everyday life, communities, activities, family, home management and
            useful services in one connected mobile experience.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 16,
              opacity: heroSubOpacity,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "14px 30px",
                borderRadius: 999,
                backgroundColor: "#ffffff",
                color: "#05050b",
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              Discover the App <ArrowRight size={18} />
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "14px 30px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.28)",
                backgroundColor: "rgba(255,255,255,0.06)",
                color: "#ffffff",
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              Explore Features
            </div>
          </div>
        </div>
      </AbsoluteFill>

      {/* Scenes 2, 3 & 4: Persistent Smartphone */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          opacity: phoneVisibleOpacity,
          transform: `translate3d(${phoneX}px, ${phoneY}px, 0) scale(${phoneScale})`,
        }}
      >
        <CinematicPhone
          wireframeOpacity={wireframeOpacity}
          uiOpacity={uiOpacity}
          accentHex={activeModule.accentHex}
        >
          <div style={{ height: "100%", opacity: moduleSwapOpacity }}>
            <ModuleScreen moduleId={activeModule.id} />
          </div>
        </CinematicPhone>
      </AbsoluteFill>

      {/* Scene 4: Floating Module Information Card */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          pointerEvents: "none",
          opacity: cardEnterOpacity,
          transform: "translate3d(260px, 0, 0)",
        }}
      >
        <ModuleInfoCard
          module={activeModule}
          opacity={moduleSwapOpacity}
          translateY={moduleSwapY}
          moduleProgress={moduleProgress}
        />
      </AbsoluteFill>

      {/* Scenes 5 & 6: Full-Screen Light Lavender Stage */}
      <AbsoluteFill
        style={{
          backgroundColor: "#f8f7fc",
          opacity: lightOverlayOpacity,
          overflow: "hidden",
        }}
      >
        {/* Scene 5: Luminous Portal Orb */}
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: portalOrbOpacity,
          }}
        >
          <div
            style={{
              width: 440,
              height: 440,
              borderRadius: "9999px",
              transform: `scale(${portalOrbScale})`,
              background:
                "radial-gradient(circle, rgba(255,255,255,1) 34%, rgba(124,110,246,0.52) 60%, rgba(59,40,204,0.2) 78%, transparent 100%)",
              boxShadow: "0 0 140px 36px rgba(94, 74, 227, 0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 200,
                height: 200,
                borderRadius: "9999px",
                backgroundColor: "#ffffff",
                border: "1px solid rgba(94,74,227,0.22)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Layers size={48} color="#3b28cc" />
            </div>
          </div>
        </AbsoluteFill>

        {/* Scene 6: Brand Reveal (Dynamic Island Top-of-Phone Zoom) */}
        <AbsoluteFill
          style={{
            justifyContent: "flex-end",
            alignItems: "center",
            opacity: islandOpacity,
            transform: `translate3d(0, ${islandY}px, 0)`,
          }}
        >
          <div
            style={{
              width: 680,
              height: 640,
              borderTopLeftRadius: 72,
              borderTopRightRadius: 72,
              borderTop: "10px solid #1b173a",
              borderLeft: "10px solid #1b173a",
              borderRight: "10px solid #1b173a",
              backgroundColor: "#ffffff",
              padding: "36px 56px",
              boxShadow: "0 -30px 90px -20px rgba(17,19,26,0.18)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 72,
              }}
            >
              <span
                style={{ fontFamily: "monospace", fontSize: 18, fontWeight: 700, color: "#11131a" }}
              >
                12:00
              </span>
              <div
                style={{
                  width: 148,
                  height: 36,
                  borderRadius: 999,
                  backgroundColor: "#11131a",
                }}
              />
              <div style={{ display: "flex", gap: 6 }}>
                <span
                  style={{ width: 16, height: 10, borderRadius: 3, backgroundColor: "#11131a" }}
                />
                <span
                  style={{ width: 22, height: 10, borderRadius: 3, backgroundColor: "#11131a" }}
                />
              </div>
            </div>

            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 22,
                backgroundColor: "#3b28cc",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                marginBottom: 28,
              }}
            >
              <Layers size={34} />
            </div>

            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#3b28cc",
                marginBottom: 14,
              }}
            >
              Unified Consumer Super App
            </div>

            <h2
              style={{
                fontSize: 48,
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "#11131a",
                margin: "0 0 18px 0",
              }}
            >
              One App. Every Part of Your Life.
            </h2>

            <p style={{ fontSize: 18, color: "#3f4454", maxWidth: 440, lineHeight: 1.5 }}>
              Ten interconnected everyday modules inside one unified mobile application.
            </p>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
