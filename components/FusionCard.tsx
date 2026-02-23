"use client";
import { useState } from "react";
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

function FusionThumb({ url, name, color }: { url: string; name: string; color: string }) {
  const [failed, setFailed] = useState(false);
  const emoji = FUSION_EMOJI[name] ?? "💎";
  if (url && !failed) {
    return <img src={url} alt={name} onError={() => setFailed(true)} style={{ width: 60, height: 60, borderRadius: 14, objectFit: "cover", objectPosition: "top center", display: "block" }} />;
  }
  return (
    <div style={{ width: 60, height: 60, borderRadius: 14, background: color + "22", border: `1px solid ${color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>
      {emoji}
    </div>
  );
}

export default function FusionCard({ fusion, onClick }: { fusion: Fusion; onClick: (f: Fusion) => void }) {
  const [hovered, setHovered] = useState(false);
  const typeColor = TYPE_COLOR[fusion.fusion_type] ?? "#a78bfa";

  return (
    <article
      onClick={() => onClick(fusion)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative", borderRadius: 16, padding: 20, cursor: "pointer", userSelect: "none",
        background: "linear-gradient(145deg, #1e0d3e, #1a0b35)",
        border: `1px solid ${hovered ? fusion.fusion_color + "55" : "rgba(255,255,255,0.09)"}`,
        boxShadow: hovered ? `0 8px 32px rgba(0,0,0,0.55), 0 0 24px ${fusion.fusion_color}20` : "0 4px 20px rgba(0,0,0,0.45)",
        transform: hovered ? "scale(1.03)" : "scale(1)",
        transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
        fontFamily: "inherit",
      }}
    >
      <div style={{ position: "absolute", top: 14, right: 14, fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 99, background: typeColor + "1c", color: typeColor, border: `1px solid ${typeColor}44`, fontFamily: "inherit" }}>
        {fusion.fusion_type}
      </div>

      <div style={{ marginBottom: 14 }}>
        <FusionThumb url={fusion.image_url} name={fusion.name} color={fusion.fusion_color} />
      </div>

      <p style={{ fontWeight: 700, fontSize: 15, color: "#fff", margin: "0 0 4px", paddingRight: 90, lineHeight: 1.3, fontFamily: "inherit" }}>{fusion.name}</p>
      <p style={{ fontSize: 12, color: fusion.fusion_color, fontWeight: 600, margin: "0 0 12px", fontFamily: "inherit" }}>{fusion.combination}</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 10 }}>
        {(fusion.members || []).slice(0, 4).map((m, i) => (
          <span key={i} style={{ fontSize: 10, padding: "3px 9px", borderRadius: 99, background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.1)", fontFamily: "inherit", whiteSpace: "nowrap" }}>{m}</span>
        ))}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
        {(fusion.abilities || []).slice(0, 3).map((a, i) => (
          <span key={i} style={{ fontSize: 10, padding: "3px 9px", borderRadius: 99, background: fusion.fusion_color + "18", color: fusion.fusion_color, border: `1px solid ${fusion.fusion_color}33`, fontFamily: "inherit", whiteSpace: "nowrap" }}>{a}</span>
        ))}
      </div>

      {hovered && <span style={{ position: "absolute", bottom: 14, right: 14, fontSize: 11, fontWeight: 600, color: fusion.fusion_color, fontFamily: "inherit" }}>View ›</span>}
    </article>
  );
}