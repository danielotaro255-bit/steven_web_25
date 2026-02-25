"use client";
import { useEffect, useState } from "react";
import { Episode } from "@/types/character";
import CommentSection from "@/components/CommentSection";

const TAG_ICONS: Record<string, string> = {
  "Arc Starter":"🚀","Lore":"📖","Key Episode":"🔑","Finale":"🏆","Character":"💫",
  "Arc Finale":"🔥","Movie":"🎬","Series":"🌟",
};

function EpisodeHero({ url, tag, tagColor }: { url: string; tag: string; tagColor: string }) {
  const [failed, setFailed] = useState(false);
  const icon = TAG_ICONS[tag] ?? "📺";
  if (url && !failed) {
    return (
      <>
        <img src={url} alt="" onError={() => setFailed(true)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)" }} />
      </>
    );
  }
  return (
    <div style={{ width: 110, height: 110, borderRadius: 24, background: tagColor + "20", border: `2px solid ${tagColor}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 58, boxShadow: `0 0 50px ${tagColor}28` }}>
      {icon}
    </div>
  );
}

export default function EpisodeModal({ episode, onClose }: { episode: Episode | null; onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  useEffect(() => {
    document.body.style.overflow = episode ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [episode]);
  const [activeTab, setActiveTab] = useState<"info"|"comments">("info");
  useEffect(() => { setActiveTab("info"); }, [episode?.id]);

  if (!episode) return null;
  const icon = TAG_ICONS[episode.tag] ?? "📺";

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
            flex: "0 0 40%", position: "relative", minHeight: 420,
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16,
            background: !episode.image_url ? `radial-gradient(circle at center, ${episode.tag_color}20 0%, #060310 70%)` : "#060310",
            borderRight: "1px solid rgba(255,255,255,0.07)", overflow: "hidden",
          }}>
            <button onClick={onClose} style={{ position: "absolute", top: 14, left: 14, zIndex: 10, width: 32, height: 32, borderRadius: "50%", border: "none", background: "rgba(0,0,0,0.65)", color: "rgba(255,255,255,0.85)", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
            <EpisodeHero url={episode.image_url} tag={episode.tag} tagColor={episode.tag_color} />
            <div style={{ position: "absolute", bottom: 16, left: 0, right: 0, padding: "0 16px", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 16, fontWeight: 900, color: "#a78bfa", fontFamily: "monospace" }}>{episode.season}E{episode.episode}</span>
              <span style={{ fontSize: 12, fontWeight: 700, padding: "5px 16px", borderRadius: 99, background: episode.tag_color + "33", color: episode.tag_color, border: `1px solid ${episode.tag_color}55`, fontFamily: "inherit" }}>{episode.tag}</span>
            </div>
          </div>

          {/* RIGHT */}
          <div style={{ flex: "0 0 60%", background: "linear-gradient(160deg, #1a0a2e, #0f081e)", display: "flex", flexDirection: "column", overflow: "hidden" }}>

            {/* Tab switcher */}
            <div style={{ display:"flex", gap:4, padding:"14px 24px 0", flexShrink:0 }}>
              {([["info","🎬 Info"],["comments","💬 Comments"]] as const).map(([t,lbl])=>(
                <button key={t} onClick={()=>setActiveTab(t)} style={{
                  padding:"7px 18px", borderRadius:99, border:"none",
                  background: activeTab===t ? "linear-gradient(135deg,#e879a0,#7c3aed)" : "rgba(255,255,255,0.06)",
                  color: activeTab===t ? "#fff" : "rgba(255,255,255,0.4)",
                  fontWeight: activeTab===t ? 700 : 500, fontSize:12,
                  cursor:"pointer", fontFamily:"inherit", transition:"all 0.2s",
                }}>{lbl}</button>
              ))}
            </div>

            {/* Info tab */}
            {activeTab === "info" && (
            <div style={{ flex:1, padding: "20px 32px", display: "flex", flexDirection: "column", overflowY: "auto" }}>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#e879a0", margin: "0 0 12px", fontFamily: "inherit" }}>✦ Must-Watch Episode</p>

            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, flexShrink: 0, background: episode.tag_color + "20", border: `1px solid ${episode.tag_color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{icon}</div>
              <h2 style={{ fontWeight: 900, fontSize: "clamp(18px,2.5vw,26px)", color: "#fff", margin: 0, lineHeight: 1.2, fontFamily: "inherit" }}>{episode.title}</h2>
            </div>

            <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#a78bfa", fontFamily: "monospace" }}>{episode.season} · Episode {episode.episode}</span>
              <span style={{ fontSize: 12, fontWeight: 600, padding: "2px 12px", borderRadius: 99, background: episode.tag_color + "22", color: episode.tag_color, border: `1px solid ${episode.tag_color}44`, fontFamily: "inherit" }}>{episode.tag}</span>
            </div>

            <div style={{ height: 1, background: "linear-gradient(90deg,rgba(255,255,255,0.1),transparent)", marginBottom: 20 }} />
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.62)", lineHeight: 1.82, margin: "0 0 24px", fontFamily: "inherit" }}>{episode.description}</p>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24 }}>
              {[{ label: "Season", value: episode.season }, { label: "Episode", value: `#${episode.episode}` }, { label: "Type", value: episode.tag }].map((item) => (
                <div key={item.label} style={{ padding: "10px 16px", borderRadius: 12, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", flex: 1, minWidth: 80 }}>
                  <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", margin: "0 0 4px", fontFamily: "inherit" }}>{item.label}</p>
                  <p style={{ fontSize: 13, fontWeight: 700, color: "#fff", margin: 0, fontFamily: "inherit" }}>{item.value}</p>
                </div>
              ))}
            </div>

            {/* Watch link */}
            <div style={{ marginTop: "auto" }}>
              <div style={{ height: 1, background: "linear-gradient(90deg,rgba(255,255,255,0.08),transparent)", marginBottom: 16 }} />
              <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", margin: "0 0 10px", fontFamily: "inherit" }}>Watch This Episode</p>
              {episode.episode_url && episode.episode_url.trim() !== "" ? (
                <a href={episode.episode_url} target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 18px", borderRadius: 12, textDecoration: "none", background: "linear-gradient(135deg, #7c3aed, #4c1d95)", border: "1px solid rgba(124,58,237,0.5)", color: "#fff", fontFamily: "inherit" }}>
                  <span style={{ fontSize: 20 }}>▶</span>
                  <div>
                    <p style={{ margin: 0, fontWeight: 700, fontSize: 13, color: "#fff", fontFamily: "inherit" }}>Watch Now</p>
                    <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,0.5)", fontFamily: "inherit", maxWidth: 260, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{episode.episode_url}</p>
                  </div>
                </a>
              ) : (
                <div style={{ padding: "12px 18px", borderRadius: 12, background: "rgba(255,255,255,0.04)", border: "1px dashed rgba(255,255,255,0.15)", display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 18, opacity: 0.4 }}>🔗</span>
                  <p style={{ margin: 0, fontSize: 13, color: "rgba(255,255,255,0.25)", fontFamily: "inherit" }}>ຍັງບໍ່ໄດ້ໃສ່ link ໃນ Supabase</p>
                </div>
              )}
            </div>
          </div>
        )}

          {/* Comments tab */}
          {activeTab === "comments" && (
            <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
              <CommentSection
                table="episode_comments"
                foreignKey="episode_id"
                recordId={episode.id}
                accentColor={episode.tag_color}
              />
            </div>
          )}

          </div>
        </div>
      </div>
      <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes slideUp{from{opacity:0;transform:translateY(28px) scale(0.96)}to{opacity:1;transform:none}}`}</style>
    </>
  );
}