"use client";
import { useState } from "react";

/* ─── deterministic spark positions ─── */
const SPARKS = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left:  `${8 + (i * 4.4) % 84}%`,
  color: i % 3 === 0 ? "#ff2200" : i % 3 === 1 ? "#ff7700" : "#ffcc00",
  size:  2 + (i % 3),
  dur:   `${0.55 + (i % 5) * 0.16}s`,
  delay: `${(i * 0.13) % 1.2}s`,
  drift: `${-16 + (i % 7) * 5}px`,
  rise:  `${55 + (i % 4) * 28}px`,
}));

const BOLTS = [16, 48, 80];

const RAYS = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  angle: i * 45,
  cx: Math.cos((i * 45 * Math.PI) / 180),
  cy: Math.sin((i * 45 * Math.PI) / 180),
}));

/* ── Iron Man: red/orange sparks + repulsor ── */
function IronManHover({ on }) {
  if (!on) return null;
  return (
    <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:5, overflow:"hidden" }}>
      <div style={{
        position:"absolute", bottom:0, left:0, right:0, height:"50%",
        background:"radial-gradient(ellipse at 50% 110%,rgba(255,100,0,0.30) 0%,transparent 65%)",
      }}/>
      {SPARKS.map(s=>(
        <div key={s.id} style={{
          position:"absolute", bottom:0, left:s.left,
          width:s.size, height:s.size*2.8,
          borderRadius:"50% 50% 30% 30%",
          background:`linear-gradient(180deg,${s.color},transparent)`,
          boxShadow:`0 0 5px ${s.color}`,
          "--drift":s.drift, "--rise":s.rise,
          animation:`sparkUp ${s.dur} ease-out ${s.delay} infinite`,
        }}/>
      ))}
      <div style={{
        position:"absolute", left:0, right:0, height:2,
        background:"linear-gradient(90deg,transparent,rgba(255,200,80,0.9),transparent)",
        animation:"repulsorSweep 2.2s ease-in-out infinite",
      }}/>
    </div>
  );
}

/* ── Thor: silver lightning bolts ── */
function ThorHover({ on }) {
  return (
    <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:5, overflow:"hidden" }}>
      <div style={{
        position:"absolute", top:0, left:0, right:0, height:"50%",
        background:`radial-gradient(ellipse at 50% 0%,rgba(200,210,255,${on?0.12:0.03}) 0%,transparent 70%)`,
        transition:"background .5s",
      }}/>
      {BOLTS.map((x,i)=>(
        <div key={i} style={{
          position:"absolute", top:0, bottom:0, left:`${x}%`,
          width:i===1?2.5:1.5,
          background:`linear-gradient(180deg,transparent,rgba(210,220,255,${on?0.95:0.15}),rgba(255,255,255,${on?1:0.2}),rgba(210,220,255,${on?0.95:0.15}),transparent)`,
          boxShadow:on?"0 0 10px rgba(200,215,255,0.8)":"none",
          filter:"blur(0.4px)",
          animation:on?`thorFlash ${1.4+i*0.7}s ease-in-out ${i*0.5}s infinite`:"none",
          transition:"background .3s,box-shadow .3s",
        }}/>
      ))}
      {on&&[0,1,2].map(i=>(
        <div key={i} style={{
          position:"absolute",
          top:`${5+i*3.5}%`,
          left:`${8+i*20}%`, right:`${8+(2-i)*20}%`,
          height:1,
          background:`rgba(210,225,255,${0.5+i*0.15})`,
          animation:`crackle ${0.35+i*0.12}s ease-in-out ${i*0.09}s infinite`,
        }}/>
      ))}
    </div>
  );
}

/* ── Cap: blue impact rays + whoosh ── */
function CapHover({ on }) {
  if (!on) return null;
  return (
    <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:5, overflow:"hidden" }}>
      <div style={{
        position:"absolute", top:"42%", left:"50%", transform:"translate(-50%,-50%)",
        width:140, height:140,
        background:"radial-gradient(circle,rgba(40,120,255,0.28) 0%,transparent 70%)",
        borderRadius:"50%",
      }}/>
      {RAYS.map(r=>(
        <div key={r.id} style={{
          position:"absolute", top:"42%", left:"50%",
          width:90, height:2, marginTop:-1,
          transformOrigin:"left center",
          transform:`rotate(${r.angle}deg)`,
          background:"linear-gradient(90deg,rgba(60,150,255,0.90),transparent)",
          boxShadow:"0 0 6px rgba(60,140,255,0.7)",
          animation:`rayPop 1.5s ease-out ${r.id*0.07}s infinite`,
        }}/>
      ))}
      {RAYS.map(r=>(
        <div key={r.id} style={{
          position:"absolute", top:"42%", left:"50%",
          width:6, height:6, borderRadius:"50%",
          marginLeft:-3, marginTop:-3,
          background:"rgba(100,185,255,0.95)",
          boxShadow:"0 0 10px rgba(60,140,255,1)",
          "--rx":`${r.cx*88}px`, "--ry":`${r.cy*88}px`,
          animation:`dotFly 1.5s ease-out ${r.id*0.07}s infinite`,
        }}/>
      ))}
      {[0,1,2].map(i=>(
        <div key={i} style={{
          position:"absolute",
          top:`${25+i*18}%`, left:"-5%", right:"-5%",
          height:1.5,
          background:`linear-gradient(90deg,transparent,rgba(80,160,255,${0.65-i*0.14}),transparent)`,
          transform:`rotate(${-7+i*4}deg)`,
          animation:`whoosh ${0.85+i*0.2}s ease-out ${i*0.22}s infinite`,
        }}/>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────
   ACCENT CONFIG
───────────────────────────────────────*/
const ACCENT = {
  ironman: {
    place:       "#FFD700",
    amount:      "#FFD700",
    glow:        "rgba(255,200,60,0.7)",
    shadowBase:  "drop-shadow(0 0 14px rgba(255,180,0,0.55))",
    shadowHover: "drop-shadow(0 0 36px rgba(255,180,0,0.85)) drop-shadow(0 0 70px rgba(255,100,0,0.45))",
  },
  thor: {
    place:       "#d0d0e8",
    amount:      "#d8d8f0",
    glow:        "rgba(200,210,255,0.65)",
    shadowBase:  "drop-shadow(0 0 14px rgba(180,190,255,0.45))",
    shadowHover: "drop-shadow(0 0 36px rgba(200,215,255,0.80)) drop-shadow(0 0 70px rgba(140,150,220,0.40))",
  },
  cap: {
    place:       "#CD7F32",
    amount:      "#CD7F32",
    glow:        "rgba(200,120,50,0.6)",
    shadowBase:  "drop-shadow(0 0 14px rgba(200,100,30,0.50))",
    shadowHover: "drop-shadow(0 0 36px rgba(205,127,50,0.80)) drop-shadow(0 0 70px rgba(60,120,255,0.30))",
  },
};

/* ─────────────────────────────────────
   TROPHY SLOT
───────────────────────────────────────*/
export default function TrophySlot({ prize, delay, show }) {
  const [hovered, setHovered] = useState(false);
  const cfg = ACCENT[prize.heroKey] || ACCENT.cap;
  const isFirst = prize.rank === "1st";

  const imgSize    = isFirst ? "clamp(200px,26vw,330px)" : "clamp(140px,18vw,230px)";
  const placeSize  = isFirst ? "clamp(18px,2.6vw,26px)"  : "clamp(14px,1.8vw,19px)";
  const amountSize = isFirst ? "clamp(26px,3.8vw,42px)"  : "clamp(19px,2.6vw,30px)";

  return (
    <div
      className={`slot-${prize.rank.replace("st","st").replace("nd","nd").replace("rd","rd")} prize-slot`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        cursor: "default",
        /* 1st place sits higher on desktop via alignItems:flex-end on parent */
        marginBottom: isFirst ? "clamp(20px,3.5vw,48px)" : 0,
        opacity:   show ? 1 : 0,
        transform: show ? "translateY(0) scale(1)" : "translateY(40px) scale(0.94)",
        transition: `opacity .7s ease ${delay}ms, transform .7s cubic-bezier(.17,.89,.32,1.2) ${delay}ms`,
      }}
    >
      {/* Trophy image area — no background, no border */}
      <div style={{ position:"relative", width:imgSize, height:imgSize, flexShrink:0 }}>

        {/* FX layers */}
        <IronManHover on={hovered && prize.heroKey === "ironman"} />
        <ThorHover    on={prize.heroKey === "thor"} />
        <CapHover     on={hovered && prize.heroKey === "cap"} />

        {/* Trophy image */}
        <img
          src={prize.image}
          alt={prize.place}
          style={{
            position: "relative", zIndex: 6,
            width: "100%", height: "100%",
            objectFit: "contain",
            filter: hovered ? cfg.shadowHover : cfg.shadowBase,
            transform: hovered
              ? `translateY(-${isFirst ? 16 : 11}px) scale(${isFirst ? 1.06 : 1.08})`
              : "translateY(0) scale(1)",
            transition: "transform .5s cubic-bezier(.17,.89,.32,1.27), filter .4s ease",
            animation: `trophyBob ${isFirst ? 4 : 3.4}s ease-in-out ${delay * 0.5}ms infinite`,
          }}
        />
      </div>

      {/* Labels */}
      <div style={{ textAlign:"center", marginTop: isFirst ? 10 : 6, position:"relative", zIndex:10 }}>
        <div style={{
          fontFamily: "'Cinzel Decorative','Orbitron',serif",
          fontSize: placeSize,
          color: cfg.place,
          letterSpacing: isFirst ? "3px" : "2px",
          marginBottom: 4,
          textShadow: `0 0 20px ${cfg.glow}`,
          fontStyle: "italic",
          opacity: hovered ? 1 : 0.85,
          transition: "opacity .3s",
        }}>{prize.place}</div>

        <div style={{
          fontFamily: "'Cinzel Decorative','Orbitron',serif",
          fontSize: amountSize,
          fontWeight: 700,
          color: cfg.amount,
          textShadow: `0 0 28px ${cfg.glow}`,
          letterSpacing: "2px",
          fontStyle: "italic",
          transform: hovered ? "scale(1.06)" : "scale(1)",
          transition: "transform .35s ease",
          display: "inline-block",
        }}>{prize.amount}</div>
      </div>

      <style>{`
        @keyframes trophyBob   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }

        /* Iron Man */
        @keyframes sparkUp        { 0%{transform:translate(0,0) scaleY(1);opacity:1} 60%{transform:translate(var(--drift),calc(-1*var(--rise))) scaleY(.5);opacity:.8} 100%{transform:translate(calc(var(--drift)*1.3),calc(-1.3*var(--rise))) scaleY(0);opacity:0} }
        @keyframes repulsorSweep  { 0%{top:0%;opacity:0} 5%{opacity:1} 95%{opacity:1} 100%{top:100%;opacity:0} }

        /* Thor */
        @keyframes thorFlash { 0%,74%,100%{opacity:0} 76%{opacity:1} 78%{opacity:.05} 80%{opacity:.85} 82%{opacity:0} }
        @keyframes crackle   { 0%,100%{opacity:0;transform:scaleX(.15)} 50%{opacity:1;transform:scaleX(1)} }

        /* Cap */
        @keyframes rayPop { 0%{opacity:0;transform:rotate(var(--a,0deg)) scaleX(0)} 25%{opacity:1;transform:rotate(var(--a,0deg)) scaleX(1)} 70%{opacity:.65} 100%{opacity:0;transform:rotate(var(--a,0deg)) scaleX(1.1)} }
        @keyframes dotFly { 0%{transform:translate(0,0);opacity:0} 20%{opacity:1} 60%{transform:translate(var(--rx),var(--ry));opacity:1} 100%{transform:translate(var(--rx),var(--ry));opacity:0} }
        @keyframes whoosh { 0%{opacity:0;clip-path:inset(0 100% 0 0)} 30%{opacity:1} 70%{opacity:.7;clip-path:inset(0 0 0 0)} 100%{opacity:0;clip-path:inset(0 0 0 100%)} }

        /* Mobile/tablet: stack vertically, 1st on top */
        @media (max-width: 900px) {
          .slot-1st { order: 1; margin-bottom: 0 !important; }
          .slot-2nd { order: 2; }
          .slot-3rd { order: 3; }
          .prize-slot { width: clamp(220px, 65vw, 320px); }
          .prize-slot img { max-width: 100%; }
        }
      `}</style>
    </div>
  );
}