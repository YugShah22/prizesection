"use client";

import { useState, useEffect, useRef } from "react";
import ReactorCard from "./ReactorCard";

export default function PrizeSection() {
  // stage 0 = waiting | 1 = ironman | 2 = thor | 3 = cap | 4 = all placed
  const [stage, setStage] = useState(0);

  const [ironmanShockwave, setIronmanShockwave] = useState(false);
  const [thorFlash, setThorFlash] = useState(false);
  const [thorShockwave, setThorShockwave] = useState(false);
  const [capShockwave, setCapShockwave] = useState(false);
  const [shieldOrbitActive, setShieldOrbitActive] = useState(false);

  // Cap card ref — used to anchor the orbiting shield
  const capCardRef = useRef(null);
  const [capCenter, setCapCenter] = useState({ x: -999, y: -999 });

  useEffect(() => {
    const timers = [];
    const t = (ms, fn) => timers.push(setTimeout(fn, ms));

    t(300,  () => setStage(1));                          // Iron Man rises
    t(2700, () => setIronmanShockwave(true));             // landing shockwave
    t(4000, () => setStage(2));                          // Thor stage
    t(4200, () => setThorFlash(true));                   // white flash
    t(6900, () => setThorShockwave(true));               // Thor landing
    t(8000, () => setStage(3));                          // Cap stage
    t(8250, () => {
      if (capCardRef.current) {
        const r = capCardRef.current.getBoundingClientRect();
        setCapCenter({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }
      setShieldOrbitActive(true);
    });
    t(11100, () => { setCapShockwave(true); setShieldOrbitActive(false); });
    t(12200, () => setStage(4));                         // all placed

    return () => timers.forEach(clearTimeout);
  }, []);

  const ironmanAnimating = stage === 1;
  const ironmanPlaced    = stage >= 2;
  const thorAnimating    = stage === 2;
  const thorPlaced       = stage >= 3;
  const capAnimating     = stage === 3;
  const capPlaced        = stage >= 4;

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(ellipse at 50% -10%, #0d1b2a 0%, #030a16 45%, #000000 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Starfield ──────────────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `
            radial-gradient(1px 1px at 12% 18%, rgba(255,255,255,0.55) 0%, transparent 100%),
            radial-gradient(1px 1px at 38%  6%, rgba(255,255,255,0.40) 0%, transparent 100%),
            radial-gradient(2px 2px at 72% 12%, rgba(255,255,255,0.30) 0%, transparent 100%),
            radial-gradient(1px 1px at 85% 48%, rgba(255,255,255,0.50) 0%, transparent 100%),
            radial-gradient(1px 1px at 58% 68%, rgba(255,255,255,0.40) 0%, transparent 100%),
            radial-gradient(1px 1px at 20% 62%, rgba(255,255,255,0.35) 0%, transparent 100%),
            radial-gradient(2px 2px at 33% 88%, rgba(255,255,255,0.45) 0%, transparent 100%),
            radial-gradient(1px 1px at  5% 42%, rgba(255,255,255,0.40) 0%, transparent 100%),
            radial-gradient(1px 1px at 93% 78%, rgba(255,255,255,0.35) 0%, transparent 100%),
            radial-gradient(1px 1px at 52% 32%, rgba(255,255,255,0.50) 0%, transparent 100%),
            radial-gradient(1px 1px at 67% 90%, rgba(255,255,255,0.30) 0%, transparent 100%),
            radial-gradient(1px 1px at 45% 55%, rgba(255,255,255,0.25) 0%, transparent 100%)
          `,
        }}
      />

      {/* ── Page title ─────────────────────────────────────── */}
      <h1
        style={{
          fontSize: "clamp(1.2rem, 3.5vw, 2.6rem)",
          fontWeight: 900,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          marginBottom: "4rem",
          textAlign: "center",
          background: "linear-gradient(90deg, #ef4444 0%, #f59e0b 30%, #3b82f6 60%, #bfdbfe 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: "drop-shadow(0 0 18px rgba(239,68,68,0.35))",
          userSelect: "none",
        }}
      >
        ⚡ Marvel Trophy Hall ⚡
      </h1>

      {/* ── Thor: full-screen white flash ──────────────────── */}
      {thorFlash && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            background: "white",
            zIndex: 100,
            pointerEvents: "none",
            animation: "thunder-flash 0.9s ease-out forwards",
          }}
          onAnimationEnd={() => setThorFlash(false)}
        />
      )}

      {/* ── Thor: lightning SVG overlay ────────────────────── */}
      {thorAnimating && (
        <svg
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            width: "100%",
            height: "100%",
            zIndex: 88,
            pointerEvents: "none",
          }}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {/* Centre bolt — gold */}
          <path
            d="M50,0 L45,16 L55,16 L47,34 L57,34 L43,55 L53,55 L44,74 L54,74 L48,100"
            stroke="#fbbf24"
            strokeWidth="0.55"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="500"
            strokeDashoffset="500"
            style={{ animation: "lightning-bolt 1.9s ease-out 0.15s forwards" }}
          />
          {/* Left bolt — blue */}
          <path
            d="M28,0 L23,18 L33,18 L26,38 L36,38 L26,62 L36,62 L30,100"
            stroke="#93c5fd"
            strokeWidth="0.35"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="500"
            strokeDashoffset="500"
            style={{ animation: "lightning-bolt 1.7s ease-out 0.05s forwards" }}
          />
          {/* Right bolt — blue */}
          <path
            d="M72,0 L77,18 L67,18 L74,38 L64,38 L74,62 L64,62 L70,100"
            stroke="#93c5fd"
            strokeWidth="0.35"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="500"
            strokeDashoffset="500"
            style={{ animation: "lightning-bolt 1.7s ease-out 0.28s forwards" }}
          />
          {/* Thin accent bolt */}
          <path
            d="M60,0 L63,12 L57,12 L61,28 L55,28 L59,55 L53,55 L57,80 L51,80 L55,100"
            stroke="#fde68a"
            strokeWidth="0.22"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="500"
            strokeDashoffset="500"
            style={{ animation: "lightning-bolt 1.6s ease-out 0.35s forwards" }}
          />
        </svg>
      )}

      {/* ── Cap: orbiting shield ────────────────────────────── */}
      {shieldOrbitActive && capCenter.x > 0 && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            left: capCenter.x,
            top: capCenter.y,
            zIndex: 80,
            pointerEvents: "none",
            animation: "shield-orbit 2.7s ease-out forwards",
          }}
        >
          {/* Inner wrapper centres the emoji at (0,0) */}
          <div
            style={{
              fontSize: "6rem",
              lineHeight: 1,
              transform: "translate(-50%, -50%)",
              filter: "drop-shadow(0 0 18px #3b82f6) drop-shadow(0 0 36px #bfdbfe)",
            }}
          >
            🛡️
          </div>
        </div>
      )}

      {/* ── Trophy row ─────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          gap: "clamp(1.5rem, 4vw, 3rem)",
          alignItems: "flex-end",
          zIndex: 10,
          position: "relative",
        }}
      >
        {/* ── Iron Man ───────────────────────────────────── */}
        <div
          style={{
            position: "relative",
            opacity: stage === 0 ? 0 : 1,
            animation:
              ironmanAnimating
                ? "ironman-rise 2.5s cubic-bezier(0.23, 1, 0.32, 1) forwards"
                : "none",
          }}
        >
          {/* Repulsor jet blast during rise */}
          {ironmanAnimating && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "-40px",
                left: "50%",
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, #ff8c00 0%, #ff3300 45%, transparent 72%)",
                animation: "repulsor-blast 0.38s ease-out infinite",
                zIndex: -1,
                filter: "blur(6px)",
              }}
            />
          )}

          {/* Iron Man landing shockwave */}
          {ironmanShockwave && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: "200px",
                height: "200px",
                borderRadius: "50%",
                border: "3px solid #f59e0b",
                zIndex: 20,
                pointerEvents: "none",
                animation: "shockwave-ring 0.65s ease-out forwards",
              }}
              onAnimationEnd={() => setIronmanShockwave(false)}
            />
          )}

          <ReactorCard
            hero="ironman"
            title="Iron Man"
            subtitle="Mark L Trophy"
            emoji="🏆"
            isAnimating={ironmanAnimating}
            isPlaced={ironmanPlaced}
          />
        </div>

        {/* ── Thor ───────────────────────────────────────── */}
        <div
          style={{
            position: "relative",
            opacity: thorAnimating || thorPlaced ? 1 : 0,
            animation:
              thorAnimating
                ? "thor-materialize 2.2s ease-out forwards"
                : "none",
          }}
        >
          {/* Thor landing shockwave */}
          {thorShockwave && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: "200px",
                height: "200px",
                borderRadius: "50%",
                border: "3px solid #3b82f6",
                zIndex: 20,
                pointerEvents: "none",
                animation: "shockwave-ring 0.65s ease-out forwards",
              }}
              onAnimationEnd={() => setThorShockwave(false)}
            />
          )}

          <ReactorCard
            hero="thor"
            title="Thor"
            subtitle="Mjolnir Trophy"
            emoji="🏆"
            isAnimating={thorAnimating}
            isPlaced={thorPlaced}
          />
        </div>

        {/* ── Captain America ────────────────────────────── */}
        <div
          ref={capCardRef}
          style={{
            position: "relative",
            opacity: capAnimating || capPlaced ? 1 : 0,
          }}
        >
          {/* Vibranium pulse on landing */}
          {capShockwave && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: "200px",
                height: "200px",
                borderRadius: "50%",
                border: "4px solid #1d4ed8",
                zIndex: 20,
                pointerEvents: "none",
                animation: "vibranium-pulse 0.85s ease-out forwards",
              }}
              onAnimationEnd={() => setCapShockwave(false)}
            />
          )}

          <ReactorCard
            hero="cap"
            title="Captain America"
            subtitle="Vibranium Trophy"
            emoji="🏆"
            isAnimating={capAnimating}
            isPlaced={capPlaced}
          />
        </div>
      </div>

      {/* ── Stage label ────────────────────────────────────── */}
      <p
        style={{
          marginTop: "3rem",
          fontSize: "0.7rem",
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.28)",
          userSelect: "none",
        }}
      >
        {stage === 0 && "Initialising…"}
        {stage === 1 && "🔴 Iron Man — Mark L Trophy"}
        {stage === 2 && "⚡ Thor — Mjolnir Trophy"}
        {stage === 3 && "🛡️ Captain America — Vibranium Trophy"}
        {stage === 4 && "✦ Avengers Initiative — All Trophies Awarded ✦"}
      </p>
    </div>
  );
}
