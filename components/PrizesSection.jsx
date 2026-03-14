"use client";
import { useEffect, useState } from "react";

/* ─── Deterministic data (SSR-safe) ─── */
const STARS = Array.from({ length: 150 }, (_, i) => ({
  id: i,
  top: `${(i * 7.3 + 2) % 100}%`,
  left: `${(i * 9.1 + 1) % 100}%`,
  size: 1 + (i % 3),
  dur: `${2 + (i % 5) * 0.8}s`,
  del: `${(i * 0.17) % 4}s`,
  op: 0.25 + (i % 7) * 0.1,
}));

const SPARKS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${6 + (i * 5.3) % 88}%`,
  color: i % 3 === 0 ? "#ff4400" : i % 3 === 1 ? "#ff8800" : "#ffcc00",
  size: 2 + (i % 3),
  dur: `${0.5 + (i % 5) * 0.15}s`,
  delay: `${(i * 0.11) % 1.2}s`,
  drift: `${-20 + (i % 7) * 6}px`,
  rise: `${60 + (i % 4) * 32}px`,
}));

const LIGHTNING_BOLTS = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  left: `${10 + i * 15}%`,
  width: i % 2 === 0 ? 3 : 2,
  delay: `${i * 0.12}s`,
  dur: `${0.12 + (i % 3) * 0.08}s`,
}));

export default function PrizesSection() {
  // Cinematic sequence stages:
  // 0 → blank
  // 1 → ironman rising (appears from below)
  // 2 → ironman landed + glowing
  // 3 → thor lightning strike phase
  // 4 → thor trophy appears
  // 5 → cap shield orbiting screen
  // 6 → cap trophy appears
  // 7 → all settled (idle glow)
  const [stage, setStage] = useState(0);
  const [headerIn, setHeaderIn] = useState(false);
  const [ironHover, setIronHover] = useState(false);
  const [thorHover, setThorHover] = useState(false);
  const [capHover, setCapHover] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setHeaderIn(true), 400),
      setTimeout(() => setStage(1), 900),   // iron rises
      setTimeout(() => setStage(2), 2600),  // iron lands
      setTimeout(() => setStage(3), 3600),  // lightning strike
      setTimeout(() => setStage(4), 5100),  // thor lands
      setTimeout(() => setStage(5), 6200),  // shield orbits
      setTimeout(() => setStage(6), 8800),  // cap lands
      setTimeout(() => setStage(7), 9400),  // all done
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section style={{
      width: "100%", minHeight: "100vh",
      position: "relative", overflow: "hidden",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "60px 20px 80px",
      background: "#020208",
    }}>

      {/* ── Deep space radial bg ── */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
        background: `
          radial-gradient(ellipse 100% 60% at 50% 0%, rgba(45,20,110,0.7) 0%, transparent 70%),
          radial-gradient(ellipse 70% 50% at 10% 55%, rgba(200,80,0,0.05) 0%, transparent 60%),
          radial-gradient(ellipse 70% 50% at 90% 55%, rgba(30,80,220,0.05) 0%, transparent 60%),
          radial-gradient(ellipse 60% 45% at 50% 95%, rgba(30,10,70,0.8) 0%, transparent 65%)
        `,
      }} />

      {/* ── Stars ── */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}>
        {STARS.map(s => (
          <div key={s.id} style={{
            position: "absolute", top: s.top, left: s.left,
            width: s.size, height: s.size, borderRadius: "50%",
            background: "#fff", opacity: s.op,
            animation: `starTwinkle ${s.dur} ease-in-out ${s.del} infinite alternate`,
          }} />
        ))}
      </div>

      {/* ── Ground fog ── */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "22%",
        background: "linear-gradient(0deg,rgba(2,2,12,0.98) 0%,rgba(5,4,22,0.55) 50%,transparent 100%)",
        zIndex: 1, pointerEvents: "none",
      }}/>

      {/* ══════════════════════════════════════
          STAGE 3 — FULL-SCREEN THUNDER (Thor intro)
          No SVG, no lines — pure CSS glow effects
      ══════════════════════════════════════ */}
      {stage === 3 && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9999, pointerEvents: "none", overflow: "hidden",
        }}>
          {/* Full-screen bright sky flash */}
          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(ellipse at 50% -10%, rgba(180,210,255,0.95) 0%, rgba(100,140,255,0.4) 30%, transparent 65%)",
            animation: "skyBlast 1.5s ease-out forwards",
          }}/>

          {/* Ground impact glow */}
          <div style={{
            position: "absolute", bottom: "22%", left: "50%",
            transform: "translateX(-50%)",
            width: 120, height: 120, borderRadius: "50%",
            background: "rgba(210,228,255,1)",
            boxShadow: "0 0 160px 100px rgba(150,185,255,0.95), 0 0 360px 180px rgba(80,120,255,0.5)",
            animation: "groundGlow 1.5s ease-out forwards",
            filter: "blur(6px)",
          }}/>

          {/* Shockwave rings — no shapes, just expanding translucent borders */}
          {[0,1,2,3].map(i => (
            <div key={i} style={{
              position: "absolute", bottom: "22%", left: "50%",
              transform: "translate(-50%, 50%)",
              width: 10, height: 10, borderRadius: "50%",
              border: `${3-i*0.5}px solid rgba(160,195,255,${0.9-i*0.18})`,
              filter: "blur(1px)",
              animation: `shockRing 1.3s ease-out ${i*0.14}s forwards`,
            }}/>
          ))}

          {/* Blurred vertical lightning channel strips across the screen */}
          {[
            { left:"8%",  w:6,  blur:5,  dur:"0.10s", del:"0.05s" },
            { left:"22%", w:14, blur:9,  dur:"0.08s", del:"0s"    },
            { left:"36%", w:8,  blur:5,  dur:"0.12s", del:"0.07s" },
            { left:"49%", w:20, blur:12, dur:"0.09s", del:"0.02s" },
            { left:"63%", w:8,  blur:5,  dur:"0.11s", del:"0.06s" },
            { left:"76%", w:14, blur:9,  dur:"0.08s", del:"0.03s" },
            { left:"89%", w:6,  blur:5,  dur:"0.13s", del:"0.09s" },
          ].map((c,i) => (
            <div key={i} style={{
              position: "absolute", top: 0, bottom: 0,
              left: c.left, width: c.w,
              borderRadius: 999,
              background: `linear-gradient(180deg,
                transparent 0%,
                rgba(190,215,255,0.2) 8%,
                rgba(220,235,255,0.75) 30%,
                rgba(255,255,255,0.98) 50%,
                rgba(220,235,255,0.75) 70%,
                rgba(190,215,255,0.2) 92%,
                transparent 100%
              )`,
              boxShadow: `0 0 ${c.blur*2}px ${c.blur}px rgba(170,205,255,0.75)`,
              filter: `blur(${c.blur}px)`,
              animation: `lightningChannel ${c.dur} ease-in-out ${c.del} 14 alternate`,
            }}/>
          ))}
        </div>
      )}

      {/* ══════════════════════════════════════
          STAGE 5 — CAPTAIN AMERICA SHIELD ORBIT
      ══════════════════════════════════════ */}
      {stage === 5 && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9999, pointerEvents: "none", overflow: "hidden",
        }}>
          {/* The shield itself, animating around the screen */}
          <div style={{
            position: "absolute",
            animation: "shieldFly 2.6s cubic-bezier(0.25,0.46,0.45,0.94) forwards",
            zIndex: 2,
          }}>
            <div style={{ animation: "shieldSpin 0.12s linear infinite" }}>
              <img
                src="/images/sheild.png"
                alt="shield"
                style={{
                  width: 140, height: 140,
                  objectFit: "contain",
                  filter: "drop-shadow(0 0 30px rgba(60,130,255,1)) drop-shadow(0 0 60px rgba(220,50,50,0.8))",
                  display: "block",
                }}
              />
            </div>
          </div>
          {/* motion blur trails */}
          {[0, 1, 2].map(i => (
            <div key={i} style={{
              position: "absolute",
              animation: `shieldTrail ${2.6}s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 0.06}s forwards`,
              opacity: 0.3 - i * 0.08,
              zIndex: 1,
            }}>
              <div style={{
                width: 140, height: 140,
                borderRadius: "50%",
                background: `radial-gradient(circle, rgba(60,130,255,${0.5 - i * 0.12}) 0%, rgba(220,50,50,${0.3 - i * 0.07}) 50%, transparent 70%)`,
              }} />
            </div>
          ))}
          {/* whoosh streaks */}
          {[0, 1, 2, 3].map(i => (
            <div key={i} style={{
              position: "absolute",
              top: `${20 + i * 18}%`,
              left: "-10%", right: "-10%",
              height: 2,
              background: `linear-gradient(90deg,transparent,rgba(60,130,255,${0.7 - i * 0.12}),rgba(220,50,50,${0.5 - i * 0.1}),transparent)`,
              transform: `rotate(${-12 + i * 6}deg)`,
              animation: `whooshLine ${0.4 + i * 0.15}s ease-out ${i * 0.18}s infinite`,
            }} />
          ))}
        </div>
      )}

      {/* ══════════════════════════════════════
          HEADER
      ══════════════════════════════════════ */}
      <div style={{
        position: "relative", zIndex: 10, textAlign: "center",
        marginBottom: "clamp(36px,6vw,70px)",
        opacity: headerIn ? 1 : 0,
        transform: headerIn ? "translateY(0)" : "translateY(-30px)",
        transition: "opacity .9s ease, transform .9s ease",
      }}>
        <div style={{
          fontFamily: "'Orbitron',monospace",
          fontSize: "clamp(9px,1.2vw,11px)",
          letterSpacing: "9px", color: "#9070c0",
          textTransform: "uppercase", marginBottom: 14,
        }}>DJCSI · CODESHASTRA XII</div>

        <h1 style={{
          fontFamily: "'Cinzel Decorative','Orbitron',serif",
          fontSize: "clamp(38px,7.5vw,90px)",
          fontWeight: 700, margin: 0, letterSpacing: "6px",
          textTransform: "uppercase",
          background: "linear-gradient(175deg,#ffffff 0%,#c8aaff 50%,#7040c0 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          filter: "drop-shadow(0 0 50px rgba(160,120,255,0.7))",
          animation: headerIn ? "titleGlow 3s ease-in-out infinite alternate" : "none",
        }}>Prizes</h1>

        <div style={{
          width: 140, height: 2, margin: "16px auto 0",
          background: "linear-gradient(90deg,transparent,#a080ff,transparent)",
          animation: headerIn ? "linePulse 2s ease-in-out infinite alternate" : "none",
        }} />
      </div>

      {/* ══════════════════════════════════════
          TROPHIES ROW
      ══════════════════════════════════════ */}
      <div className="prizes-row" style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 1150 }}>

        {/* ── 2ND PLACE — THOR ── */}
        <div
          className="slot-2nd prize-slot"
          onMouseEnter={() => setThorHover(true)}
          onMouseLeave={() => setThorHover(false)}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "default" }}
        >
          <div style={{ position: "relative", flexShrink: 0 }}>
            {/* thor aura glow (hover) */}
            <div style={{
              position: "absolute", inset: "-20px", borderRadius: "50%",
              background: "radial-gradient(circle, rgba(170,195,255,0.25) 0%, transparent 65%)",
              opacity: thorHover && stage >= 4 ? 1 : (stage >= 4 ? 0.4 : 0),
              transition: "opacity 0.4s ease",
              animation: stage >= 4 ? "thorAuraPulse 2.2s ease-in-out infinite" : "none",
              pointerEvents: "none", zIndex: 2,
            }} />
            {/* lightning column bolts — always subtle on settled */}
            {stage >= 4 && [15, 50, 85].map((x, i) => (
              <div key={i} style={{
                position: "absolute", top: 0, bottom: 0, left: `${x}%`,
                width: i === 1 ? 2.5 : 1.5,
                background: "linear-gradient(180deg,transparent,rgba(210,225,255,0.5),rgba(255,255,255,0.8),rgba(210,225,255,0.5),transparent)",
                boxShadow: thorHover ? "0 0 14px rgba(190,210,255,0.9)" : "0 0 6px rgba(190,210,255,0.3)",
                filter: "blur(0.5px)",
                animation: `thorFlash ${1.3 + i * 0.65}s ease-in-out ${i * 0.45}s infinite`,
                pointerEvents: "none", zIndex: 3,
                transition: "box-shadow 0.3s",
              }} />
            ))}
            {/* hover: crackle branches */}
            {thorHover && stage >= 4 && [0, 1, 2].map(i => (
              <div key={i} style={{
                position: "absolute",
                top: `${8 + i * 4}%`, left: `${10 + i * 18}%`, right: `${10 + (2 - i) * 18}%`,
                height: 1, background: `rgba(210,225,255,${0.5 + i * 0.15})`,
                animation: `crackle ${0.3 + i * 0.1}s ease-in-out ${i * 0.08}s infinite`,
                pointerEvents: "none", zIndex: 3,
              }} />
            ))}
            <img
              src="/images/2.svg"
              alt="2nd Place"
              style={{
                display: "block",
                width: "clamp(150px,19vw,240px)",
                height: "clamp(150px,19vw,240px)",
                objectFit: "contain",
                position: "relative", zIndex: 4,
                filter: thorHover
                  ? "drop-shadow(0 0 40px rgba(190,215,255,1)) drop-shadow(0 0 80px rgba(140,160,255,0.6))"
                  : "drop-shadow(0 0 18px rgba(170,195,255,0.65))",
                transform: thorHover ? "translateY(-14px) scale(1.08)" : "translateY(0) scale(1)",
                transition: "filter .4s ease, transform .5s cubic-bezier(.17,.89,.32,1.27)",
                animation: stage >= 4
                  ? "thorTrophyEntry 1s cubic-bezier(.17,.89,.32,1.2) both, trophyFloat 3.8s ease-in-out 1s infinite"
                  : "none",
                opacity: stage >= 4 ? 1 : 0,
              }}
            />
          </div>
          <div style={{
            textAlign: "center", marginTop: 8, position: "relative", zIndex: 5,
            opacity: stage >= 4 ? 1 : 0,
            transform: stage >= 4 ? "translateY(0)" : "translateY(20px)",
            transition: "opacity .6s ease .2s, transform .6s ease .2s",
          }}>
            <div style={{
              fontFamily: "'Cinzel Decorative','Orbitron',serif",
              fontSize: "clamp(14px,1.8vw,20px)", color: "#cde0ff",
              letterSpacing: "2px", marginBottom: 5,
              textShadow: thorHover
                ? "0 0 30px rgba(190,215,255,1), 0 0 60px rgba(160,190,255,0.8)"
                : "0 0 20px rgba(180,205,255,0.6)",
              fontStyle: "italic", transition: "text-shadow .3s",
            }}>2nd Place</div>
            <div style={{
              fontFamily: "'Cinzel Decorative','Orbitron',serif",
              fontSize: "clamp(20px,2.8vw,32px)", fontWeight: 700,
              color: "#ddeaff", letterSpacing: "2px", fontStyle: "italic",
              textShadow: thorHover
                ? "0 0 36px rgba(190,215,255,1), 0 0 70px rgba(150,180,255,0.7)"
                : "0 0 24px rgba(180,205,255,0.5)",
              transform: thorHover ? "scale(1.08)" : "scale(1)",
              display: "inline-block", transition: "transform .35s ease, text-shadow .3s",
            }}>₹30,000</div>
          </div>
        </div>

        {/* ── 1ST PLACE — IRON MAN (center) ── */}
        <div
          className="slot-1st prize-slot"
          onMouseEnter={() => setIronHover(true)}
          onMouseLeave={() => setIronHover(false)}
          style={{
            display: "flex", flexDirection: "column", alignItems: "center", cursor: "default",
            marginBottom: "clamp(22px,4vw,52px)",
          }}
        >
          <div style={{ position: "relative", flexShrink: 0 }}>
            {/* repulsor glow burst when landing */}
            {stage === 2 && (
              <div style={{
                position: "absolute", inset: "-40px", borderRadius: "50%",
                background: "radial-gradient(circle,rgba(255,180,0,0.7) 0%,rgba(255,80,0,0.3) 40%,transparent 70%)",
                animation: "landingBurst 0.9s ease-out forwards",
                pointerEvents: "none", zIndex: 1,
              }} />
            )}
            {/* Shockwave rings on landing */}
            {stage === 2 && [0, 1, 2].map(i => (
              <div key={i} style={{
                position: "absolute", bottom: "-10px", left: "50%",
                transform: "translateX(-50%)",
                width: 24, height: 24, borderRadius: "50%",
                border: `${3 - i}px solid rgba(255,160,0,${0.9 - i * 0.25})`,
                animation: `ironShock 1s ease-out ${i * 0.15}s forwards`,
                pointerEvents: "none", zIndex: 2,
              }} />
            ))}
            {/* Arc reactor idle glow */}
            <div style={{
              position: "absolute", inset: "-10px", borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,140,0,0.22) 0%, transparent 65%)",
              opacity: stage >= 2 ? (ironHover ? 1 : 0.6) : 0,
              transition: "opacity 0.8s ease",
              animation: stage >= 2 ? "arcPulse 2.4s ease-in-out infinite" : "none",
              pointerEvents: "none", zIndex: 2,
            }} />
            {/* hover sparks */}
            {ironHover && stage >= 2 && (
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: "65%",
                pointerEvents: "none", zIndex: 5, overflow: "hidden",
              }}>
                {SPARKS.map(s => (
                  <div key={s.id} style={{
                    position: "absolute", bottom: 0, left: s.left,
                    width: s.size, height: s.size * 3,
                    borderRadius: "50% 50% 30% 30%",
                    background: `linear-gradient(180deg,${s.color},transparent)`,
                    boxShadow: `0 0 7px ${s.color}`,
                    "--drift": s.drift, "--rise": s.rise,
                    animation: `sparkUp ${s.dur} ease-out ${s.delay} infinite`,
                  }} />
                ))}
              </div>
            )}
            {/* repulsor beam line sweep */}
            {stage >= 2 && (
              <div style={{
                position: "absolute", left: "-5%", right: "-5%", height: 2,
                background: "linear-gradient(90deg,transparent,rgba(255,200,80,0.85),transparent)",
                animation: "repulsorSweep 2.4s ease-in-out infinite",
                opacity: ironHover ? 1 : 0.4,
                transition: "opacity 0.3s",
                pointerEvents: "none", zIndex: 4,
              }} />
            )}
            <img
              src="/images/1.svg"
              alt="1st Place"
              style={{
                display: "block",
                width: "clamp(220px,27vw,350px)",
                height: "clamp(220px,27vw,350px)",
                objectFit: "contain",
                position: "relative", zIndex: 4,
                filter: ironHover
                  ? "drop-shadow(0 0 50px rgba(255,180,0,1)) drop-shadow(0 0 100px rgba(255,100,0,0.6))"
                  : "drop-shadow(0 0 22px rgba(255,160,0,0.75))",
                transform: ironHover && stage >= 2 ? "translateY(-20px) scale(1.07)" : "translateY(0) scale(1)",
                transition: "filter .4s ease, transform .5s cubic-bezier(.17,.89,.32,1.27)",
                // THE BIG ONE: rises from way below screen
                animation: stage >= 1
                  ? (stage >= 2
                    ? "ironmanFloat 4.2s ease-in-out infinite"
                    : "ironmanRise 1.5s cubic-bezier(.17,.89,.32,1.1) both")
                  : "none",
                opacity: stage >= 1 ? 1 : 0,
              }}
            />
          </div>
          <div style={{
            textAlign: "center", marginTop: 12, position: "relative", zIndex: 5,
            opacity: stage >= 2 ? 1 : 0,
            transform: stage >= 2 ? "translateY(0)" : "translateY(20px)",
            transition: "opacity .6s ease .2s, transform .6s ease .2s",
          }}>
            <div style={{
              fontFamily: "'Cinzel Decorative','Orbitron',serif",
              fontSize: "clamp(18px,2.6vw,28px)", color: "#FFD700",
              letterSpacing: "4px", marginBottom: 6,
              textShadow: ironHover
                ? "0 0 30px rgba(255,210,0,1), 0 0 70px rgba(255,140,0,0.8)"
                : "0 0 22px rgba(255,200,60,0.75)",
              fontStyle: "italic", transition: "text-shadow .3s",
            }}>1st Place</div>
            <div style={{
              fontFamily: "'Cinzel Decorative','Orbitron',serif",
              fontSize: "clamp(28px,4vw,48px)", fontWeight: 700,
              color: "#FFD700", letterSpacing: "2px", fontStyle: "italic",
              textShadow: ironHover
                ? "0 0 40px rgba(255,210,0,1), 0 0 80px rgba(255,140,0,0.7)"
                : "0 0 28px rgba(255,190,0,0.65)",
              transform: ironHover ? "scale(1.09)" : "scale(1)",
              display: "inline-block", transition: "transform .35s ease, text-shadow .3s",
            }}>₹50,000</div>
          </div>
        </div>

        {/* ── 3RD PLACE — CAPTAIN AMERICA ── */}
        <div
          className="slot-3rd prize-slot"
          onMouseEnter={() => setCapHover(true)}
          onMouseLeave={() => setCapHover(false)}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "default" }}
        >
          <div style={{ position: "relative", flexShrink: 0 }}>
            {/* vibranium shimmer glow */}
            <div style={{
              position: "absolute", inset: "-18px", borderRadius: "50%",
              background: "radial-gradient(circle, rgba(60,130,255,0.22) 0%, rgba(200,50,50,0.08) 50%, transparent 70%)",
              opacity: stage >= 6 ? (capHover ? 1 : 0.45) : 0,
              transition: "opacity 0.5s ease",
              animation: stage >= 6 ? "vibraPulse 3s ease-in-out infinite" : "none",
              pointerEvents: "none", zIndex: 2,
            }} />
            {/* star burst rays on hover */}
            {capHover && stage >= 6 && Array.from({ length: 8 }, (_, i) => (
              <div key={i} style={{
                position: "absolute", top: "42%", left: "50%",
                width: 85, height: 2, marginTop: -1,
                transformOrigin: "left center",
                transform: `rotate(${i * 45}deg)`,
                background: "linear-gradient(90deg,rgba(60,150,255,0.7),transparent)",
                boxShadow: "0 0 8px rgba(60,140,255,0.5)",
                animation: `rayPop 1.6s ease-out ${i * 0.07}s infinite`,
                pointerEvents: "none", zIndex: 3,
              }} />
            ))}
            {/* impact ring when cap lands */}
            {stage === 6 && (
              <div style={{
                position: "absolute", inset: "-30px", borderRadius: "50%",
                border: "3px solid rgba(60,130,255,0.8)",
                animation: "capImpact 0.8s ease-out forwards",
                pointerEvents: "none", zIndex: 2,
              }} />
            )}
            <img
              src="/images/3.svg"
              alt="3rd Place"
              style={{
                display: "block",
                width: "clamp(150px,19vw,240px)",
                height: "clamp(150px,19vw,240px)",
                objectFit: "contain",
                position: "relative", zIndex: 4,
                filter: capHover
                  ? "drop-shadow(0 0 40px rgba(60,140,255,0.9)) drop-shadow(0 0 80px rgba(200,50,50,0.5))"
                  : "drop-shadow(0 0 18px rgba(200,100,30,0.65))",
                transform: capHover && stage >= 6 ? "translateY(-14px) scale(1.09)" : "translateY(0) scale(1)",
                transition: "filter .4s ease, transform .5s cubic-bezier(.17,.89,.32,1.27)",
                animation: stage >= 6
                  ? "capTrophyEntry 0.9s cubic-bezier(.17,.89,.32,1.2) both, trophyFloat 3.5s ease-in-out 0.9s infinite"
                  : "none",
                opacity: stage >= 6 ? 1 : 0,
              }}
            />
          </div>
          <div style={{
            textAlign: "center", marginTop: 8, position: "relative", zIndex: 5,
            opacity: stage >= 6 ? 1 : 0,
            transform: stage >= 6 ? "translateY(0)" : "translateY(20px)",
            transition: "opacity .6s ease .2s, transform .6s ease .2s",
          }}>
            <div style={{
              fontFamily: "'Cinzel Decorative','Orbitron',serif",
              fontSize: "clamp(14px,1.8vw,20px)", color: "#CD7F32",
              letterSpacing: "2px", marginBottom: 5,
              textShadow: capHover
                ? "0 0 28px rgba(205,127,50,1), 0 0 60px rgba(60,120,255,0.6)"
                : "0 0 18px rgba(200,100,30,0.6)",
              fontStyle: "italic", transition: "text-shadow .3s",
            }}>3rd Place</div>
            <div style={{
              fontFamily: "'Cinzel Decorative','Orbitron',serif",
              fontSize: "clamp(20px,2.8vw,32px)", fontWeight: 700,
              color: "#CD7F32", letterSpacing: "2px", fontStyle: "italic",
              textShadow: capHover
                ? "0 0 35px rgba(205,127,50,1), 0 0 70px rgba(60,120,255,0.5)"
                : "0 0 22px rgba(200,100,30,0.55)",
              transform: capHover ? "scale(1.08)" : "scale(1)",
              display: "inline-block", transition: "transform .35s ease, text-shadow .3s",
            }}>₹15,000</div>
          </div>
        </div>
      </div>



      {/* ═══════════════════════════════════════════════════════
          ALL KEYFRAMES
      ═══════════════════════════════════════════════════════ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Orbitron:wght@400;700;900&display=swap');

        /* Stars */
        @keyframes starTwinkle {
          from { opacity:.05; transform:scale(.7); }
          to   { opacity:.98; transform:scale(1.3); }
        }

        /* Header */
        @keyframes titleGlow {
          from { filter:drop-shadow(0 0 30px rgba(160,120,255,0.5)); }
          to   { filter:drop-shadow(0 0 70px rgba(180,130,255,0.9)); }
        }
        @keyframes linePulse {
          from { opacity:.5; width:100px; }
          to   { opacity:1;  width:180px; }
        }

        /* ── IRON MAN ── */
        /* trophy rises from well below the screen */
        @keyframes ironmanRise {
          0%   { transform:translateY(160vh) scale(0.7) rotate(-4deg); opacity:0; filter:drop-shadow(0 0 0px transparent); }
          15%  { opacity:1; }
          70%  { transform:translateY(-18px) scale(1.06) rotate(1deg); filter:drop-shadow(0 0 50px rgba(255,200,0,0.9)); }
          85%  { transform:translateY(8px) scale(0.99) rotate(-0.5deg); }
          100% { transform:translateY(0) scale(1) rotate(0deg); filter:drop-shadow(0 0 22px rgba(255,160,0,0.75)); }
        }
        @keyframes ironmanFloat {
          0%,100% { transform:translateY(0) rotateY(0deg); }
          50%     { transform:translateY(-13px) rotateY(-4deg); }
        }
        @keyframes landingBurst {
          0%   { opacity:1; transform:scale(0.4); }
          50%  { opacity:.7; }
          100% { opacity:0; transform:scale(2.8); }
        }
        @keyframes ironShock {
          0%   { width:24px; height:24px; opacity:1; border-width:3px; }
          100% { width:320px; height:320px; opacity:0; border-width:1px; transform:translateX(-50%); }
        }
        @keyframes arcPulse {
          0%,100% { opacity:.45; transform:scale(0.97); }
          50%     { opacity:.95; transform:scale(1.03); }
        }
        @keyframes sparkUp {
          0%   { transform:translate(0,0) scaleY(1); opacity:1; }
          55%  { transform:translate(var(--drift),calc(-1*var(--rise))) scaleY(.5); opacity:.8; }
          100% { transform:translate(calc(var(--drift)*1.6),calc(-1.5*var(--rise))) scaleY(0); opacity:0; }
        }
        @keyframes repulsorSweep {
          0%   { top:5%; opacity:0; }
          8%   { opacity:1; }
          92%  { opacity:1; }
          100% { top:95%; opacity:0; }
        }

        /* ── THOR ── */
        @keyframes stormCloudRoll {
          0%   { opacity:0; transform:translateX(-80px) scale(0.6); }
          35%  { opacity:1; }
          75%  { opacity:.9; transform:translateX(0) scale(1); }
          100% { opacity:0; transform:translateX(30px) scale(1.1); }
        }
        @keyframes skyBlast {
          0%   { opacity:0; }
          8%   { opacity:1; }
          35%  { opacity:.7; }
          78%  { opacity:.2; }
          100% { opacity:0; }
        }
        /* CSS lightning channels — blurred strips that flicker rapidly */
        @keyframes lightningChannel {
          from { opacity:0.05; transform:scaleX(0.7); }
          to   { opacity:1;   transform:scaleX(1.15); }
        }
        @keyframes groundGlow {
          0%   { opacity:0; transform:translateX(-50%) scale(0.2); }
          18%  { opacity:1; transform:translateX(-50%) scale(1); }
          65%  { opacity:.8; }
          100% { opacity:0; transform:translateX(-50%) scale(2.5); }
        }
        @keyframes groundCrackle {
          from { opacity:0.08; transform:scaleX(0.1); }
          to   { opacity:1;   transform:scaleX(1); }
        }
        @keyframes shockRing {
          0%   { width:10px; height:10px; opacity:1; border-width:3px; }
          100% { width:560px; height:560px; opacity:0; border-width:0.5px; transform:translate(-50%,50%); }
        }
        @keyframes thorTrophyEntry {
          0%   { transform:translateY(-120vh) scale(0.6) rotate(8deg); opacity:0; filter:drop-shadow(0 0 0px transparent); }
          60%  { transform:translateY(10px) scale(1.05) rotate(-2deg); filter:drop-shadow(0 0 40px rgba(190,215,255,0.9)); }
          80%  { transform:translateY(-6px) scale(0.98); }
          100% { transform:translateY(0) scale(1) rotate(0deg); filter:drop-shadow(0 0 18px rgba(170,195,255,0.65)); }
        }
        @keyframes thorFlash {
          0%,68%,100% { opacity:0; }
          70%          { opacity:1; }
          72%          { opacity:.04; }
          74%          { opacity:.9; }
          76%          { opacity:0; }
        }
        @keyframes crackle {
          0%,100% { opacity:0; transform:scaleX(.1); }
          50%     { opacity:1; transform:scaleX(1); }
        }
        @keyframes thorAuraPulse {
          0%,100% { opacity:.35; transform:scale(0.96); }
          50%     { opacity:.85; transform:scale(1.04); }
        }

        /* ── CAP SHIELD ── */
        @keyframes shieldFly {
          0%   { top:50%; left:-15%; }
          15%  { top:15%; left:30%; }
          30%  { top:8%;  left:72%; }
          45%  { top:30%; left:88%; }
          58%  { top:65%; left:68%; }
          70%  { top:78%; left:25%; }
          82%  { top:55%; left:5%;  }
          92%  { top:35%; left:42%; }
          100% { top:35%; left:48%; opacity:0; }
        }
        @keyframes shieldTrail {
          0%   { top:50%; left:-15%; }
          15%  { top:15%; left:30%; }
          30%  { top:8%;  left:72%; }
          45%  { top:30%; left:88%; }
          58%  { top:65%; left:68%; }
          70%  { top:78%; left:25%; }
          82%  { top:55%; left:5%;  }
          92%  { top:35%; left:42%; }
          100% { top:35%; left:48%; opacity:0; }
        }
        @keyframes shieldSpin {
          from { transform:rotate(0deg); }
          to   { transform:rotate(360deg); }
        }
        @keyframes whooshLine {
          0%   { opacity:0; clip-path:inset(0 100% 0 0); }
          30%  { opacity:1; }
          70%  { opacity:.7; clip-path:inset(0 0 0 0); }
          100% { opacity:0; clip-path:inset(0 0 0 100%); }
        }
        @keyframes capTrophyEntry {
          0%   { transform:translateX(100vw) rotate(540deg) scale(0.3); opacity:0; }
          55%  { transform:translateX(-10px) rotate(-15deg) scale(1.07); opacity:1; filter:drop-shadow(0 0 40px rgba(60,145,255,0.95)); }
          75%  { transform:translateX(6px) rotate(5deg) scale(0.97); }
          100% { transform:translateX(0) rotate(0deg) scale(1); filter:drop-shadow(0 0 18px rgba(200,100,30,0.65)); }
        }
        @keyframes capImpact {
          0%   { transform:scale(0.3); opacity:.9; }
          100% { transform:scale(4); opacity:0; }
        }
        @keyframes vibraPulse {
          0%,100% { opacity:.3; }
          50%     { opacity:.8; }
        }
        @keyframes rayPop {
          0%   { opacity:0; transform:rotate(var(--angle,0deg)) scaleX(0); }
          25%  { opacity:1; transform:rotate(var(--angle,0deg)) scaleX(1); }
          70%  { opacity:.6; }
          100% { opacity:0; transform:rotate(var(--angle,0deg)) scaleX(1.15); }
        }

        /* ── IDLE FLOAT (shared) ── */
        @keyframes trophyFloat {
          0%,100% { transform:translateY(0) rotateY(0deg);  }
          50%     { transform:translateY(-11px) rotateY(-3deg); }
        }

        /* ── LAYOUT ── */
        @media (min-width: 901px) {
          .prizes-row {
            display:flex;
            flex-direction:row;
            align-items:flex-end;
            justify-content:center;
            gap: clamp(24px,4.5vw,72px);
          }
        }
        @media (min-width:641px) and (max-width:900px) {
          .prizes-row { display:flex; flex-direction:column; align-items:center; gap:32px; }
          .slot-2nd { order:2; } .slot-1st { order:1; } .slot-3rd { order:3; }
        }
        @media (max-width:640px) {
          .prizes-row { display:flex; flex-direction:column; align-items:center; gap:24px; }
          .slot-2nd { order:2; } .slot-1st { order:1; } .slot-3rd { order:3; }
          .prize-slot img { max-width:clamp(200px,68vw,300px) !important; max-height:clamp(200px,68vw,300px) !important; }
        }
      `}</style>
    </section>
  );
}