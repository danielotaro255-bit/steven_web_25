"use client";
import { useEffect, useState } from "react";
import { Fusion } from "@/types/character";

const TYPE_COLOR: Record<string, string> = {
  "Permanent": "#4ade80", "Situational": "#a78bfa",
  "Unstable": "#f87171", "Hypothetical": "#fb923c",
};
const FUSION_EMOJI: Record<string, string> = {
  "Garnet":"💎","Opal":"⭐","Sugilite":"🗻","Sardonyx":"🌸","Alexandrite":"🌊",
  "Stevonnie":"🌀","Smoky Quartz":"🌈","Rainbow Quartz 2.0":"🌺","Sunstone":"⚡",
  "Obsidian":"🏔️","Malachite":"🌿","Fluorite":"🐛","Rhodonite":"🌹","Rutile Twins":"🪩",
  "Turquoise":"💧","Mega Pearl":"🤍","Bluebird Azurite":"🐦","Topaz":"🟡","Steg":"🎸",
};

function FusionHero({ url, name, color }: { url: string; name: string; color: string }) {
  const [failed, setFailed] = useState(false);
  const emoji = FUSION_EMOJI[name] ?? "💎";
  if (url && !failed) {
    return (
      <>
        <img src={url} alt={name} onError={() => setFailed(true)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 55%)" }} />
      </>
    );
  }
  return (
    <div style={{ width: 130, height: 130, borderRadius: "50%", background: color + "22", border: `2px solid ${color}55`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 66, boxShadow: `0 0 60px ${color}35` }}>
      {emoji}
    </div>
  );
}

export default function FusionModal({ fusion, onClose }: { fusion: Fusion | null; onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  useEffect(() => {
    document.body.style.overflow = fusion ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [fusion]);

  if (!fusion) return null;
  const typeColor = TYPE_COLOR[fusion.fusion_type] ?? "#a78bfa";
  const fallbackEmoji = FUSION_EMOJI[fusion.name] ?? "💎";

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.88)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", animation: "fadeIn 0.2s ease" }} />
      <div style={{ position: "fixed", inset: 0, zIndex: 201, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, pointerEvents: "none" }}>
        <div onClick={(e) => e.stopPropagation()} style={{
          pointerEvents: "all", display: "flex", width: "100%", maxWidth: 940, maxHeight: "90vh",
          borderRadius: 20, overflow: "hidden",
          boxShadow: "0 40px 100px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.1)",
          animation: "slideUp 0.25s ease", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}>
          {/* LEFT */}
          <div style={{
            flex: "0 0 40%", position: "relative", minHeight: 520,
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            background: !fusion.image_url ? `radial-gradient(circle at center, ${fusion.fusion_color}22 0%, #060310 70%)` : "#060310",
            borderRight: "1px solid rgba(255,255,255,0.07)", overflow: "hidden",
          }}>
            <button onClick={onClose} style={{ position: "absolute", top: 14, left: 14, zIndex: 10, width: 32, height: 32, borderRadius: "50%", border: "none", background: "rgba(0,0,0,0.65)", color: "rgba(255,255,255,0.85)", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
            <FusionHero url={fusion.image_url} name={fusion.name} color={fusion.fusion_color} />
            <div style={{ position: "absolute", bottom: 16, left: 0, right: 0, padding: "0 16px", zIndex: 1, display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
              {(fusion.members || []).map((m, i) => (
                <span key={i} style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 99, background: "rgba(0,0,0,0.55)", color: "rgba(255,255,255,0.75)", border: "1px solid rgba(255,255,255,0.2)", fontFamily: "inherit" }}>{m}</span>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div style={{ flex: "0 0 60%", background: "linear-gradient(160deg, #1a0a2e, #0f081e)", borderLeft: "1px solid rgba(255,255,255,0.07)", overflowY: "auto", padding: "28px 28px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, flexShrink: 0, background: fusion.fusion_color + "22", border: `1px solid ${fusion.fusion_color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{fallbackEmoji}</div>
              <span style={{ fontSize: 11, fontWeight: 700, padding: "5px 14px", borderRadius: 99, background: typeColor + "1e", color: typeColor, border: `1px solid ${typeColor}3a`, letterSpacing: "0.06em", fontFamily: "inherit" }}>{fusion.fusion_type} Fusion</span>
            </div>

            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#e879a0", margin: "0 0 8px", fontFamily: "inherit" }}>✦ Fusion</p>
            <h2 style={{ fontWeight: 900, fontSize: "clamp(22px,3vw,30px)", color: "#fff", margin: "0 0 4px", lineHeight: 1.2, fontFamily: "inherit" }}>{fusion.name}</h2>
            <p style={{ fontSize: 13, color: fusion.fusion_color, fontWeight: 600, margin: "0 0 18px", fontFamily: "inherit" }}>{fusion.combination}</p>
            <div style={{ height: 1, background: "linear-gradient(90deg,rgba(255,255,255,0.1),transparent)", marginBottom: 18 }} />
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.58)", lineHeight: 1.78, margin: "0 0 22px", fontFamily: "inherit" }}>{fusion.description}</p>

            {fusion.members?.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", margin: "0 0 10px", fontFamily: "inherit" }}>Made up of</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {fusion.members.map((m, i) => (
                    <div key={i} style={{ padding: "8px 16px", borderRadius: 10, background: fusion.fusion_color + "18", border: `1px solid ${fusion.fusion_color}33`, display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: fusion.fusion_color }} />
                      <span style={{ fontSize: 13, fontWeight: 600, color: "#fff", fontFamily: "inherit" }}>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {fusion.abilities?.length > 0 && (
              <div style={{ marginBottom: 22 }}>
                <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", margin: "0 0 10px", fontFamily: "inherit" }}>Abilities</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                  {fusion.abilities.map((a, i) => (
                    <span key={i} style={{ fontSize: 12, fontWeight: 600, padding: "5px 12px", borderRadius: 99, background: fusion.fusion_color + "18", color: fusion.fusion_color, border: `1px solid ${fusion.fusion_color}33`, fontFamily: "inherit" }}>{a}</span>
                  ))}
                </div>
              </div>
            )}

            <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 10, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", background: fusion.fusion_color, boxShadow: `0 0 10px ${fusion.fusion_color}88` }} />
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", fontFamily: "monospace" }}>{fusion.fusion_color}</span>
              <span style={{ marginLeft: "auto", fontSize: 11, color: typeColor, fontWeight: 600, fontFamily: "inherit" }}>{fusion.fusion_type}</span>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes slideUp{from{opacity:0;transform:translateY(28px) scale(0.96)}to{opacity:1;transform:none}}`}</style>
    </>
  );
}