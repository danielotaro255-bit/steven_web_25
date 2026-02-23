"use client";
import { useEffect, useState } from "react";
import { Ability } from "@/types/character";

function AbilityHero({ url, emoji, color }: { url: string; emoji: string; color: string }) {
  const [failed, setFailed] = useState(false);
  if (url && !failed) {
    return <img src={url} alt="" onError={() => setFailed(true)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />;
  }
  return (
    <div style={{ width: 120, height: 120, borderRadius: 28, background: color + "22", border: `2px solid ${color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, boxShadow: `0 0 60px ${color}30` }}>
      {emoji}
    </div>
  );
}

export default function AbilityModal({ ability, onClose }: { ability: Ability | null; onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  useEffect(() => {
    document.body.style.overflow = ability ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [ability]);

  if (!ability) return null;

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.88)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", animation: "fadeIn 0.2s ease" }} />
      <div style={{ position: "fixed", inset: 0, zIndex: 201, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, pointerEvents: "none" }}>
        <div onClick={(e) => e.stopPropagation()} style={{
          pointerEvents: "all", display: "flex", width: "100%", maxWidth: 820, borderRadius: 20, overflow: "hidden",
          boxShadow: "0 40px 100px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.1)",
          animation: "slideUp 0.25s ease", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}>
          {/* LEFT */}
          <div style={{
            flex: "0 0 40%", position: "relative", minHeight: 380,
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            background: !ability.image_url ? `radial-gradient(circle at center, ${ability.characterColor}22 0%, #060310 70%)` : "#060310",
            borderRight: "1px solid rgba(255,255,255,0.07)", overflow: "hidden",
          }}>
            <button onClick={onClose} style={{ position: "absolute", top: 14, left: 14, zIndex: 10, width: 32, height: 32, borderRadius: "50%", border: "none", background: "rgba(0,0,0,0.65)", color: "rgba(255,255,255,0.85)", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
            <AbilityHero url={ability.image_url || ""} emoji={ability.emoji} color={ability.characterColor} />
            {ability.image_url && <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)" }} />}
            <div style={{ position: "relative", zIndex: 1, marginTop: "auto", padding: "0 16px 16px", width: "100%", textAlign: "center" }}>
              <span style={{ fontSize: 12, fontWeight: 700, padding: "5px 14px", borderRadius: 99, background: ability.characterColor + "22", color: ability.characterColor, border: `1px solid ${ability.characterColor}44`, fontFamily: "inherit" }}>{ability.character}</span>
            </div>
          </div>

          {/* RIGHT */}
          <div style={{ flex: "0 0 60%", background: "linear-gradient(160deg, #1a0a2e, #0f081e)", padding: "36px 32px", display: "flex", flexDirection: "column", overflowY: "auto" }}>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#e879a0", margin: "0 0 12px", fontFamily: "inherit" }}>✦ Gem Ability</p>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, flexShrink: 0, background: ability.characterColor + "22", border: `1px solid ${ability.characterColor}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{ability.emoji}</div>
              <h2 style={{ fontWeight: 900, fontSize: "clamp(22px,3vw,30px)", color: "#fff", margin: 0, lineHeight: 1.2, fontFamily: "inherit" }}>{ability.name}</h2>
            </div>
            <p style={{ fontSize: 13, color: ability.characterColor, fontWeight: 600, margin: "0 0 20px", fontFamily: "inherit" }}>{ability.character}</p>
            <div style={{ height: 1, background: "linear-gradient(90deg,rgba(255,255,255,0.1),transparent)", marginBottom: 20 }} />
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.82, margin: "0 0 28px", fontFamily: "inherit" }}>{ability.description}</p>
            <div style={{ display: "flex", gap: 10, marginTop: "auto" }}>
              {[{ label: "Type", value: "Gem Power" }, { label: "User", value: ability.character }].map((item) => (
                <div key={item.label} style={{ padding: "10px 16px", borderRadius: 12, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", flex: 1 }}>
                  <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", margin: "0 0 4px", fontFamily: "inherit" }}>{item.label}</p>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "#fff", margin: 0, fontFamily: "inherit" }}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes slideUp{from{opacity:0;transform:translateY(28px) scale(0.96)}to{opacity:1;transform:none}}`}</style>
    </>
  );
}