"use client";
import { useState, useEffect } from "react";

const HERO_IMAGE_URL = "https://ogmdfdwccgicmlbqzlrr.supabase.co/storage/v1/object/public/steven%20photo/Uvph%20(1).gif";

export default function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(t);
  }, []);

  const showImg = HERO_IMAGE_URL && !imgFailed;

  return (
    <>
      <style>{`
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes badgePop {
          from { opacity: 0; transform: scale(0.8) translateY(10px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50%       { background-position: 100% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes btnGlow {
          0%, 100% { box-shadow: 0 0 12px rgba(232,121,160,0.4); }
          50%       { box-shadow: 0 0 28px rgba(232,121,160,0.8), 0 0 48px rgba(168,85,247,0.3); }
        }
        @keyframes noteFloat1 {
          0%   { transform: translateY(0)   rotate(0deg);   opacity: 0.6; }
          100% { transform: translateY(-80px) rotate(20deg); opacity: 0; }
        }
        @keyframes noteFloat2 {
          0%   { transform: translateY(0)   rotate(0deg);   opacity: 0.5; }
          100% { transform: translateY(-60px) rotate(-15deg); opacity: 0; }
        }
      `}</style>

      <section style={{
        position: "relative",
        height: "52vh",
        minHeight: 380,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>

        {/* ── Background layer ── */}
        {showImg ? (
          <img
            src={HERO_IMAGE_URL}
            alt="Hero background"
            loading="eager"
            decoding="async"
            onError={() => setImgFailed(true)}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
          />
        ) : (
          // Animated gradient fallback
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(135deg, #0f081e 0%, #1e0d3e 30%, #2d1060 60%, #0f081e 100%)",
            backgroundSize: "300% 300%",
            animation: "gradientShift 8s ease infinite",
          }} />
        )}

        {/* Dark overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: showImg
            ? "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(15,8,30,0.85) 100%)"
            : "transparent",
        }} />

        {/* Glow blobs */}
        <div style={{ position: "absolute", top: "10%", left: "15%", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)", filter: "blur(60px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "20%", right: "12%", width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle, rgba(232,121,160,0.25) 0%, transparent 70%)", filter: "blur(60px)", pointerEvents: "none" }} />

        {/* Floating music notes */}
        {[
          { symbol: "♪", left: "12%", bottom: "30%", delay: "0s", size: 22, anim: "noteFloat1" },
          { symbol: "♫", left: "20%", bottom: "45%", delay: "1.2s", size: 18, anim: "noteFloat2" },
          { symbol: "♩", right: "15%", bottom: "35%", delay: "0.6s", size: 20, anim: "noteFloat1" },
          { symbol: "♬", right: "24%", bottom: "50%", delay: "2s", size: 16, anim: "noteFloat2" },
          { symbol: "♪", left: "40%", bottom: "20%", delay: "1.5s", size: 14, anim: "noteFloat1" },
        ].map((n, i) => (
          <div key={i} style={{
            position: "absolute",
            left: n.left, right: n.right, bottom: n.bottom,
            fontSize: n.size, color: "rgba(232,121,160,0.7)",
            animation: `${n.anim} ${2.5 + i * 0.4}s ease-in infinite`,
            animationDelay: n.delay,
            pointerEvents: "none",
            userSelect: "none",
          }}>{n.symbol}</div>
        ))}

        {/* ── Content ── */}
        <div style={{
          position: "relative", zIndex: 2,
          display: "flex", flexDirection: "column",
          alignItems: "center", textAlign: "center",
          padding: "0 24px", maxWidth: 700,
        }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 18px", borderRadius: 99,
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(232,121,160,0.4)",
            color: "rgba(255,255,255,0.7)",
            fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase",
            marginBottom: 20,
            opacity: loaded ? 1 : 0,
            animation: loaded ? "badgePop 0.5s ease 0.1s both" : "none",
          }}>
            <span style={{ color: "#e879a0" }}>🎵</span>
            Discover · Listen · Explore
            <span style={{ color: "#e879a0" }}>🎵</span>
          </div>

          {/* Title */}
          <h1 style={{
            fontFamily: "Georgia, serif",
            fontWeight: 900,
            fontSize: "clamp(34px, 6vw, 62px)",
            lineHeight: 1.08,
            margin: "0 0 14px",
            opacity: loaded ? 1 : 0,
            animation: loaded ? "heroFadeUp 0.6s ease 0.2s both" : "none",
          }}>
            <span style={{ color: "#fff" }}>Gem</span>{" "}
            <span style={{
              background: "linear-gradient(90deg, #fb923c 0%, #ec4899 50%, #a855f7 100%)",
              backgroundSize: "200% 200%",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              animation: "gradientShift 4s ease infinite",
            }}>Melody</span>
          </h1>

          {/* Subtitle */}
          <p style={{
            color: "rgba(255,255,255,0.55)",
            fontSize: "clamp(13px, 1.8vw, 15px)",
            lineHeight: 1.7, maxWidth: 500,
            margin: "0 0 28px",
            opacity: loaded ? 1 : 0,
            animation: loaded ? "heroFadeUp 0.6s ease 0.35s both" : "none",
          }}>
            ທຸກໂຕລະຄອນ ມີເພງທີ່ມ່ວນໆເປັນຂອງໂຕເອງ — ມາຮູ້ຈັກກັບ Crystal Gems, ຟັງ playlist ຂອງໂຕລະຄອນທີ່ເຈົ້າຮັກນຳກັນ,
            ແລະ ຄົ້ນຫາ episode ທີ່ເຮັດໃຫ້ພວກເຈົ້າ ອິນແລະມ່ວນໄປກັບ steven universe!
          </p>

          {/* CTAs */}
          <div style={{
            display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center",
            opacity: loaded ? 1 : 0,
            animation: loaded ? "heroFadeUp 0.6s ease 0.5s both" : "none",
          }}>
            <a href="#characters" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "11px 26px", borderRadius: 99, border: "none",
              background: "linear-gradient(135deg, #e879a0, #7c3aed)",
              color: "#fff", fontWeight: 700, fontSize: 14,
              textDecoration: "none", cursor: "pointer", fontFamily: "inherit",
              animation: "btnGlow 3s ease-in-out infinite",
              transition: "transform 0.2s, opacity 0.2s",
            }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            >
              🎵 Listen to Characters
            </a>
            <a href="#episodes" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "11px 26px", borderRadius: 99,
              border: "1px solid rgba(255,255,255,0.25)",
              color: "rgba(255,255,255,0.8)", fontWeight: 600, fontSize: 14,
              textDecoration: "none", cursor: "pointer", fontFamily: "inherit",
              transition: "border-color 0.2s, color 0.2s, transform 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.5)"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.transform = "scale(1.05)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)"; e.currentTarget.style.color = "rgba(255,255,255,0.8)"; e.currentTarget.style.transform = "scale(1)"; }}
            >
              ▶ Watch Episodes
            </a>
          </div>
        </div>
      </section>
    </>
  );
}