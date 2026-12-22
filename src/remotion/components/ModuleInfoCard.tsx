import type { RemotionModule } from "../module-data";

interface ModuleInfoCardProps {
  module: RemotionModule;
  opacity: number;
  translateY: number;
  moduleProgress: number;
}

export function ModuleInfoCard({
  module,
  opacity,
  translateY,
  moduleProgress,
}: ModuleInfoCardProps) {
  const Icon = module.icon;

  return (
    <div
      style={{
        width: 470,
        borderRadius: 28,
        border: "1px solid rgba(255,255,255,0.16)",
        background: "rgba(18, 15, 41, 0.82)",
        backdropFilter: "blur(24px)",
        padding: "32px 34px",
        color: "#ffffff",
        fontFamily: "system-ui, -apple-system, sans-serif",
        boxShadow: `0 28px 70px -16px rgba(0,0,0,0.65), 0 0 40px -12px ${module.accentHex}44`,
        opacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
      }}
    >
      {/* Header Counter */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(255,255,255,0.12)",
          paddingBottom: 16,
          marginBottom: 22,
        }}
      >
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 14,
            fontWeight: 700,
            color: module.accentHex,
          }}
        >
          MODULE {String(module.order).padStart(2, "0")} / 10
        </span>
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: "rgba(255,255,255,0.68)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {module.category}
        </span>
      </div>

      {/* Icon & Title */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: `${module.accentHex}2a`,
            border: `1px solid ${module.accentHex}66`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: module.accentHex,
          }}
        >
          <Icon size={26} />
        </div>
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.025em" }}>
          {module.name}
        </div>
      </div>

      {/* Description */}
      <p
        style={{
          fontSize: 18,
          lineHeight: 1.55,
          color: "rgba(255,255,255,0.82)",
          margin: "0 0 22px 0",
        }}
      >
        {module.description}
      </p>

      {/* Feature Highlights */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
        {module.highlights.map((tag) => (
          <span
            key={tag}
            style={{
              fontSize: 13,
              fontWeight: 500,
              color: "#ffffff",
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.14)",
              padding: "6px 14px",
              borderRadius: 999,
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Module Progress Bar */}
      <div
        style={{
          height: 4,
          width: "100%",
          borderRadius: 999,
          background: "rgba(255,255,255,0.1)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${Math.min(100, Math.max(0, moduleProgress * 100))}%`,
            background: `linear-gradient(90deg, #7c6ef6, ${module.accentHex})`,
          }}
        />
      </div>
    </div>
  );
}
