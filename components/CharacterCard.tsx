"use client";
import { useState } from "react";
import { Character } from "@/types/character";

function GemImage({ url, emoji, alt, color }: { url: string; emoji: string; alt: string; color: string }) {
  const [failed, setFailed] = useState(false);
  if (url && !failed) {
    return (
      <img
        src={url} alt={alt}
        onError={() => setFailed(true)}
        style={{ width: 60, height: 60, borderRadius: 14, objectFit: "cover", objectPosition: "top center", display: "block" }}
      />
    );
  }
  return (
    <div style={{
      width: 60, height: 60, borderRadius: 14, flexShrink: 0,
      background: color + "22", border: `1px solid ${color}44`,
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28,
    }}>
      {emoji}
    </div>
  );
}

export default function CharacterCard({ character, onClick }: { character: Character; onClick: (c: Character) => void }) {
  const [liked, setLiked] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onClick={() => onClick(character)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative", borderRadius: 16, padding: 20, cursor: "pointer", userSelect: "none",
        background: "linear-gradient(145deg, #1e0d3e, #1a0b35)",
        border: `1px solid ${hovered ? character.gem_color + "55" : "rgba(255,255,255,0.09)"}`,
        boxShadow: hovered ? `0 8px 32px rgba(0,0,0,0.55), 0 0 24px ${character.gem_color}25` : "0 4px 20px rgba(0,0,0,0.45)",
        transform: hovered ? "scale(1.03)" : "scale(1)",
        transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
        fontFamily: "inherit",
      }}
    >
      <button onClick={(e) => { e.stopPropagation(); setLiked(!liked); }} style={{
        position: "absolute", top: 14, right: 14, width: 28, height: 28, borderRadius: "50%",
        border: "none", background: "rgba(255,255,255,0.1)",
        color: liked ? "#e879a0" : "rgba(255,255,255,0.38)",
        fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "inherit",
      }}>{liked ? "♥" : "♡"}</button>

      <div style={{ marginBottom: 14 }}>
        <GemImage url={character.image_url} emoji={character.gem_emoji || "💎"} alt={character.name} color={character.gem_color} />
      </div>

      <p style={{ fontWeight: 700, fontSize: 15, color: "#fff", margin: "0 0 4px", paddingRight: 30, lineHeight: 1.3, fontFamily: "inherit" }}>
        {character.name}
      </p>
      <p style={{ fontSize: 12, color: "rgba(255,255,255,0.38)", margin: "0 0 14px", fontFamily: "inherit" }}>
        {character.gem_type}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {(character.abilities || []).slice(0, 3).map((a, i) => (
          <span key={i} style={{
            fontSize: 11, padding: "4px 10px", borderRadius: 99,
            background: "rgba(255,255,255,0.09)", color: "rgba(255,255,255,0.55)",
            border: "1px solid rgba(255,255,255,0.1)", fontFamily: "inherit", whiteSpace: "nowrap",
          }}>{a}</span>
        ))}
      </div>
      {hovered && <span style={{ position: "absolute", bottom: 14, right: 14, fontSize: 11, fontWeight: 600, color: character.gem_color, fontFamily: "inherit" }}>View ›</span>}
    </article>
  );
}