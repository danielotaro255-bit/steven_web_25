"use client";
import { useState } from "react";
import { Ability } from "@/types/character";

function AbilityIcon({ url, emoji, color }: { url: string; emoji: string; color: string }) {
  const [failed, setFailed] = useState(false);
  if (url && !failed) {
    return <img src={url} alt="" onError={() => setFailed(true)} style={{ width: 56, height: 56, borderRadius: 12, objectFit: "cover", display: "block" }} />;
  }
  return (
    <div style={{ width: 56, height: 56, borderRadius: 12, background: color + "22", border: `1px solid ${color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>
      {emoji}
    </div>
  );
}

export default function AbilityCard({ ability, onClick }: { ability: Ability; onClick: (a: Ability) => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article onClick={() => onClick(ability)} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 16, padding: 20, cursor: "pointer", position: "relative",
        background: "linear-gradient(145deg, #1e0d3e, #1a0b35)",
        border: `1px solid ${hovered ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.09)"}`,
        boxShadow: hovered ? "0 8px 32px rgba(0,0,0,0.55)" : "0 4px 20px rgba(0,0,0,0.4)",
        transform: hovered ? "scale(1.02)" : "scale(1)",
        transition: "transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
        fontFamily: "inherit",
      }}>
      <div style={{ marginBottom: 14 }}>
        <AbilityIcon url={ability.image_url || ""} emoji={ability.emoji} color={ability.characterColor} />
      </div>
      <p style={{ fontWeight: 700, fontSize: 16, color: "#fff", margin: "0 0 6px", fontFamily: "inherit" }}>{ability.name}</p>
      <p style={{ fontSize: 13, fontWeight: 600, color: ability.characterColor, margin: "0 0 12px", fontFamily: "inherit" }}>{ability.character}</p>
      <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.65, margin: 0, fontFamily: "inherit" }}>{ability.description}</p>
      {hovered && <span style={{ position: "absolute", bottom: 16, right: 16, fontSize: 11, fontWeight: 600, color: ability.characterColor, fontFamily: "inherit" }}>View ›</span>}
    </article>
  );
}