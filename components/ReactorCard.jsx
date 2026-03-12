"use client";

const HERO_CONFIG = {
  ironman: {
    primary: "#ef4444",
    secondary: "#f59e0b",
    pedestal: "#dc2626",
    bg: "rgba(120, 0, 0, 0.15)",
    border: "rgba(239, 68, 68, 0.35)",
  },
  thor: {
    primary: "#3b82f6",
    secondary: "#e0f2fe",
    pedestal: "#60a5fa",
    bg: "rgba(0, 30, 120, 0.15)",
    border: "rgba(59, 130, 246, 0.35)",
  },
  cap: {
    primary: "#1d4ed8",
    secondary: "#bfdbfe",
    pedestal: "#2563eb",
    bg: "rgba(0, 20, 100, 0.15)",
    border: "rgba(29, 78, 216, 0.35)",
  },
};

export default function ReactorCard({
  hero,
  title,
  subtitle,
  emoji,
  isAnimating,
  isPlaced,
}) {
  const c = HERO_CONFIG[hero];

  return (
    <div className="relative flex flex-col items-center" style={{ minWidth: "200px" }}>
      {/* Main card */}
      <div
        className={`trophy-card trophy-${hero}${isPlaced ? " placed" : ""} relative flex flex-col items-center justify-center rounded-2xl overflow-hidden`}
        style={{
          background: `linear-gradient(145deg, rgba(5,5,20,0.92) 0%, ${c.bg} 100%)`,
          border: `1px solid ${isPlaced ? c.border : "rgba(255,255,255,0.06)"}`,
          padding: "2.5rem 1.5rem",
          width: "200px",
          minHeight: "280px",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          boxShadow: isPlaced
            ? `0 0 20px ${c.primary}28, inset 0 0 30px rgba(0,0,0,0.6)`
            : "inset 0 0 30px rgba(0,0,0,0.6)",
        }}
      >
        {/* Shimmer overlay when placed */}
        {isPlaced && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(180deg, transparent 0%, ${c.primary}0a 50%, transparent 100%)`,
              pointerEvents: "none",
            }}
          />
        )}

        {/* Trophy emoji */}
        <div
          style={{
            fontSize: "5rem",
            lineHeight: 1,
            marginBottom: "1.2rem",
            position: "relative",
            zIndex: 2,
            filter: isPlaced
              ? `drop-shadow(0 0 14px ${c.primary}) drop-shadow(0 0 28px ${c.secondary}70)`
              : "grayscale(1) brightness(0.4)",
            transition: "filter 0.6s ease",
          }}
        >
          {emoji}
        </div>

        {/* Arc reactor — Iron Man only */}
        {hero === "ironman" && isPlaced && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: "22px",
              height: "22px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, #fff 0%, #93c5fd 35%, #3b82f6 75%)",
              animation: "arc-reactor-pulse 1.5s ease-in-out infinite",
              zIndex: 3,
            }}
          />
        )}

        {/* Hero name */}
        <div
          style={{
            fontSize: "0.95rem",
            fontWeight: 800,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: c.primary,
            textShadow: isPlaced ? `0 0 12px ${c.primary}` : "none",
            marginBottom: "0.35rem",
            zIndex: 2,
            textAlign: "center",
          }}
        >
          {title}
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: "0.68rem",
            letterSpacing: "0.12em",
            color: c.secondary,
            opacity: 0.72,
            zIndex: 2,
            textAlign: "center",
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Glowing pedestal */}
      <div
        style={{
          width: "130px",
          height: "18px",
          marginTop: "2px",
          background: `linear-gradient(to right, transparent, ${c.primary}70, ${c.primary}, ${c.primary}70, transparent)`,
          borderRadius: "50%",
          boxShadow: isPlaced
            ? `0 0 12px ${c.primary}, 0 0 28px ${c.primary}55`
            : "none",
          animation: isPlaced ? "pedestal-glow 2.2s ease-in-out infinite" : "none",
        }}
      />
      {/* Pedestal reflection */}
      <div
        style={{
          width: "70px",
          height: "6px",
          marginTop: "2px",
          background: isPlaced ? c.primary : "transparent",
          borderRadius: "50%",
          filter: "blur(8px)",
          opacity: 0.45,
        }}
      />
    </div>
  );
}
