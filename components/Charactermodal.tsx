"use client";
import { useEffect, useState } from "react";
import { Character, Song } from "@/types/character";
import CommentSection from "@/components/CommentSection";

/* ── inline image helpers ── */
function ModalHero({ url, emoji, color, name, gemType }: { url: string; emoji: string; color: string; name: string; gemType: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", display: "flex", alignItems: "center", justifyContent: "center",
      background: (!url || failed) ? `radial-gradient(circle at center, ${color}1a 0%, #060310 70%)` : "#060310" }}>
      {url && !failed ? (
        <img src={url} alt={name} onError={() => setFailed(true)}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", display: "block" }} />
      ) : (
        <div style={{ width: 120, height: 120, borderRadius: 22, background: color + "22", border: `2px solid ${color}44`,
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 58, boxShadow: `0 0 50px ${color}30` }}>
          {emoji}
        </div>
      )}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "48px 18px 18px",
        background: "linear-gradient(to top, rgba(0,0,0,0.9), transparent)", pointerEvents: "none" }}>
        <p style={{ margin: 0, fontWeight: 700, fontSize: 15, color: "#fff", fontFamily: "inherit" }}>{name}</p>
        <p style={{ margin: "2px 0 0", fontSize: 12, color: color, fontFamily: "inherit" }}>{gemType}</p>
      </div>
    </div>
  );
}

function ThumbIcon({ url, emoji, color }: { url: string; emoji: string; color: string }) {
  const [failed, setFailed] = useState(false);
  if (url && !failed) {
    return <img src={url} alt="" onError={() => setFailed(true)} style={{ width: 48, height: 48, borderRadius: 12, objectFit: "cover", objectPosition: "top center", display: "block", flexShrink: 0 }} />;
  }
  return <div style={{ width: 48, height: 48, borderRadius: 12, flexShrink: 0, background: color + "22", border: `1px solid ${color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{emoji}</div>;
}

/* ── YouTube embed popup ── */
function YouTubePopup({ song, onClose }: { song: Song | null; onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  if (!song) return null;

  const getEmbed = (url: string) => {
    try {
      const u = new URL(url);
      const v = u.searchParams.get("v") || (u.hostname === "youtu.be" ? u.pathname.slice(1) : null);
      return v ? `https://www.youtube.com/embed/${v}?autoplay=1&rel=0` : url;
    } catch { return url; }
  };

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 400, background: "rgba(0,0,0,0.92)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", animation: "fadeIn 0.15s ease" }} />
      <div style={{ position: "fixed", inset: 0, zIndex: 401, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, pointerEvents: "none" }}>
        <div onClick={(e) => e.stopPropagation()} style={{
          pointerEvents: "all", width: "100%", maxWidth: 760, borderRadius: 20, overflow: "hidden",
          background: "linear-gradient(160deg, #1a0a2e, #0f081e)", border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "0 40px 100px rgba(0,0,0,0.9)", animation: "slideUp 0.2s ease",
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(239,68,68,0.2)", border: "1px solid rgba(239,68,68,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>▶</div>
              <div>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: "inherit" }}>{song.title}</p>
                <p style={{ margin: "1px 0 0", fontSize: 11, color: "rgba(255,255,255,0.35)", fontFamily: "inherit" }}>YouTube · Now Playing</p>
              </div>
            </div>
            <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: "50%", border: "none", background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
          </div>
          <div style={{ position: "relative", paddingBottom: "56.25%", background: "#000" }}>
            <iframe src={getEmbed(song.youtube_url)} title={song.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }} />
          </div>
          <div style={{ padding: "10px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,0.25)", fontFamily: "inherit" }}>ESC ຫຼື backdrop ເພື່ອປິດ</p>
            <a href={song.youtube_url} target="_blank" rel="noopener noreferrer"
              style={{ fontSize: 12, fontWeight: 600, color: "#f87171", textDecoration: "none", fontFamily: "inherit" }}>▶ Open in YouTube</a>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── Main Modal ── */
export default function CharacterModal({ character, onClose }: { character: Character | null; onClose: () => void }) {
  const [activeSong, setActiveSong] = useState<Song | null>(null);
  const [activeTab, setActiveTab] = useState<"info"|"comments">("info");

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape" && !activeSong) onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose, activeSong]);

  useEffect(() => {
    document.body.style.overflow = character ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [character]);

  useEffect(() => { setActiveTab("info"); }, [character?.id]);

  if (!character) return null;

  const affColor: Record<string, string> = { "Crystal Gems": "#e879a0", "Homeworld": "#facc15", "Independent": "#38bdf8", "Other": "#a78bfa" };
  const ac = affColor[character.affiliation] ?? "#a78bfa";
  const songs: Song[] = Array.isArray(character.songs_must_listen) ? character.songs_must_listen : [];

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
          <div style={{ flex: "0 0 40%", position: "relative", minHeight: 520, overflow: "hidden" }}>
            <button onClick={onClose} style={{ position: "absolute", top: 14, left: 14, zIndex: 10, width: 32, height: 32, borderRadius: "50%", border: "none", background: "rgba(0,0,0,0.65)", color: "rgba(255,255,255,0.85)", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
            <ModalHero url={character.image_url} emoji={character.gem_emoji || "💎"} color={character.gem_color} name={character.name} gemType={character.gem_type} />
          </div>

          {/* RIGHT */}
          <div style={{ flex: "0 0 60%", background: "linear-gradient(160deg, #1a0a2e, #0f081e)", borderLeft: "1px solid rgba(255,255,255,0.07)", display: "flex", flexDirection: "column", overflow: "hidden" }}>

          {/* Tab row */}
          <div style={{ display:'flex', gap:4, padding:'14px 24px 0', flexShrink:0 }}>
            {([['info','📋 Info'],['comments','💬 Comments']] as const).map(([t,lbl])=>(
              <button key={t} onClick={()=>setActiveTab(t)} style={{
                padding:'7px 18px', borderRadius:99, border:'none',
                background: activeTab===t ? 'linear-gradient(135deg,#e879a0,#7c3aed)' : 'rgba(255,255,255,0.06)',
                color: activeTab===t ? '#fff' : 'rgba(255,255,255,0.4)',
                fontWeight: activeTab===t ? 700 : 500, fontSize:12,
                cursor:'pointer', fontFamily:'inherit', transition:'all 0.2s',
              }}>{lbl}</button>
            ))}
          </div>

          {activeTab === "info" && (
          <div style={{ flex:1, overflowY: "auto", padding: "20px 28px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
              <ThumbIcon url={character.image_url} emoji={character.gem_emoji || "💎"} color={character.gem_color} />
              <span style={{ fontSize: 11, fontWeight: 700, padding: "5px 14px", borderRadius: 99, background: ac + "1e", color: ac, border: `1px solid ${ac}3a`, letterSpacing: "0.05em" }}>{character.affiliation}</span>
            </div>
            <h2 style={{ fontWeight: 900, fontSize: "clamp(20px,2.5vw,26px)", color: "#fff", margin: "0 0 4px", lineHeight: 1.2, fontFamily: "inherit" }}>{character.name}</h2>
            <p style={{ fontSize: 13, color: character.gem_color, fontWeight: 600, margin: "0 0 16px", fontFamily: "inherit" }}>{character.gem_type}</p>
            <div style={{ height: 1, background: "linear-gradient(90deg,rgba(255,255,255,0.1),transparent)", marginBottom: 16 }} />
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.58)", lineHeight: 1.75, margin: "0 0 20px", fontFamily: "inherit" }}>{character.description}</p>

            <div style={{ marginBottom: 18 }}>
              <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", margin: "0 0 8px", fontFamily: "inherit" }}>Weapon</p>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 14px", borderRadius: 10, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
                <span>⚔️</span>
                <span style={{ fontSize: 13, color: "#fff", fontWeight: 600, fontFamily: "inherit" }}>{character.weapon}</span>
              </div>
            </div>

            {character.abilities?.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", margin: "0 0 8px", fontFamily: "inherit" }}>Abilities</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {character.abilities.map((a, i) => (
                    <span key={i} style={{ fontSize: 12, fontWeight: 600, padding: "5px 12px", borderRadius: 99, background: character.gem_color + "18", color: character.gem_color, border: `1px solid ${character.gem_color}33`, fontFamily: "inherit" }}>{a}</span>
                  ))}
                </div>
              </div>
            )}

            {songs.length > 0 && (
              <div>
                <div style={{ height: 1, background: "linear-gradient(90deg,rgba(255,255,255,0.08),transparent)", margin: "0 0 16px" }} />
                <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", margin: "0 0 10px", fontFamily: "inherit" }}>🎵 Songs You Must Listen</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {songs.map((song, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", borderRadius: 12, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)", gap: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, minWidth: 0 }}>
                        <div style={{ width: 28, height: 28, borderRadius: 8, flexShrink: 0, background: "rgba(239,68,68,0.2)", border: "1px solid rgba(239,68,68,0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>🎵</div>
                        <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "#fff", fontFamily: "inherit", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{song.title}</p>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); setActiveSong(song); }}
                        style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 6, padding: "6px 14px", borderRadius: 99, border: "none", background: "linear-gradient(135deg,#ef4444,#dc2626)", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
                      >▶ Listen Now</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          )}

          {/* Comments tab */}
          {activeTab === "comments" && (
            <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
              <CommentSection
                table="character_comments"
                foreignKey="character_id"
                recordId={character.id}
                accentColor={character.gem_color}
              />
            </div>
          )}

          </div>
        </div>
      </div>

      <YouTubePopup song={activeSong} onClose={() => setActiveSong(null)} />
      <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes slideUp{from{opacity:0;transform:translateY(28px) scale(0.96)}to{opacity:1;transform:none}}`}</style>
    </>
  );
}