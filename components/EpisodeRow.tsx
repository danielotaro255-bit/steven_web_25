"use client";
import { useState } from "react";
import { Episode } from "@/types/character";

const TAG_ICONS: Record<string, string> = {
  "Arc Starter":"🚀","Lore":"📖","Key Episode":"🔑","Finale":"🏆","Character":"💫",
  "Arc Finale":"🔥","Movie":"🎬","Series":"🌟",
};

function EpisodeThumb({ url, tag, tagColor }: { url: string; tag: string; tagColor: string }) {
  const [failed, setFailed] = useState(false);
  const icon = TAG_ICONS[tag] ?? "📺";
  if (url && !failed) {
    return <img src={url} alt="" onError={() => setFailed(true)} style={{ width: 52, height: 52, borderRadius: 10, objectFit: "cover", display: "block", flexShrink: 0 }} />;
  }
  return (
    <div style={{ width: 52, height: 52, borderRadius: 10, flexShrink: 0, background: tagColor + "20", border: `1px solid ${tagColor}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>
      {icon}
    </div>
  );
}

export default function EpisodeRow({ episode, onClick }: { episode: Episode; onClick: (e: Episode) => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div onClick={() => onClick(episode)} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", alignItems: "center", gap: 16, padding: "12px 18px", borderRadius: 14, cursor: "pointer",
        background: hovered ? "linear-gradient(145deg, #251245, #1e0d3e)" : "linear-gradient(145deg, #1e0d3e, #190b32)",
        border: `1px solid ${hovered ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.08)"}`,
        transform: hovered ? "scale(1.01)" : "scale(1)",
        transition: "transform 0.2s ease, border-color 0.2s ease, background 0.2s ease",
        fontFamily: "inherit",
      }}>
      <EpisodeThumb url={episode.image_url} tag={episode.tag} tagColor={episode.tag_color} />
      <span style={{ flexShrink: 0, fontSize: 13, fontWeight: 700, color: "#a78bfa", fontFamily: "monospace", whiteSpace: "nowrap", minWidth: 52 }}>
        {episode.season}E{episode.episode}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontWeight: 700, fontSize: 14, color: "#fff", margin: "0 0 4px", fontFamily: "inherit" }}>{episode.title}</p>
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.42)", lineHeight: 1.55, margin: 0, fontFamily: "inherit", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{episode.description}</p>
      </div>
      <span style={{ flexShrink: 0, fontSize: 11, fontWeight: 600, padding: "4px 12px", borderRadius: 99, background: episode.tag_color + "22", color: episode.tag_color, border: `1px solid ${episode.tag_color}44`, whiteSpace: "nowrap", fontFamily: "inherit" }}>{episode.tag}</span>
      <span style={{ fontSize: 14, color: hovered ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.2)", flexShrink: 0, fontFamily: "inherit" }}>›</span>
    </div>
  );
}