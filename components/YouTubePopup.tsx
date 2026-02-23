"use client";
import { useEffect } from "react";
import { Song } from "@/types/character";

interface Props {
  song: Song | null;
  onClose: () => void;
}

export default function YouTubePopup({ song, onClose }: Props) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  if (!song) return null;

  // Convert YouTube watch URL → embed URL
  const getEmbedUrl = (url: string) => {
    try {
      const u = new URL(url);
      let videoId = u.searchParams.get("v");
      if (!videoId && u.hostname === "youtu.be") videoId = u.pathname.slice(1);
      if (!videoId) return url;
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    } catch {
      return url;
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{
        position: "fixed", inset: 0, zIndex: 400,
        background: "rgba(0,0,0,0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        animation: "fadeIn 0.15s ease",
      }} />

      {/* Popup */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 401,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 20, pointerEvents: "none",
      }}>
        <div onClick={(e) => e.stopPropagation()} style={{
          pointerEvents: "all",
          width: "100%", maxWidth: 760,
          borderRadius: 20, overflow: "hidden",
          background: "linear-gradient(160deg, #1a0a2e 0%, #0f081e 100%)",
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "0 40px 100px rgba(0,0,0,0.9)",
          animation: "slideUp 0.2s ease",
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}>
          {/* Header */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "16px 20px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: "rgba(239,68,68,0.2)",
                border: "1px solid rgba(239,68,68,0.4)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16,
              }}>▶</div>
              <div>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: "inherit" }}>
                  {song.title}
                </p>
                <p style={{ margin: "2px 0 0", fontSize: 11, color: "rgba(255,255,255,0.35)", fontFamily: "inherit" }}>
                  YouTube · Now Playing
                </p>
              </div>
            </div>
            <button onClick={onClose} style={{
              width: 30, height: 30, borderRadius: "50%",
              border: "none", background: "rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.7)", fontSize: 16, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "inherit",
            }}>✕</button>
          </div>

          {/* YouTube iframe */}
          <div style={{ position: "relative", paddingBottom: "56.25%", background: "#000" }}>
            <iframe
              src={getEmbedUrl(song.youtube_url)}
              title={song.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: "absolute", top: 0, left: 0,
                width: "100%", height: "100%", border: "none",
              }}
            />
          </div>

          {/* Footer */}
          <div style={{
            padding: "12px 20px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.3)", fontFamily: "inherit" }}>
              ກົດ ESC ຫຼື ກົດ backdrop ເພື່ອປິດ
            </p>
            <a
              href={song.youtube_url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: 12, fontWeight: 600, color: "#f87171",
                textDecoration: "none", fontFamily: "inherit",
                display: "flex", alignItems: "center", gap: 4,
              }}
            >
              ▶ Open in YouTube
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes slideUp { from{opacity:0;transform:translateY(20px) scale(0.97)} to{opacity:1;transform:none} }
      `}</style>
    </>
  );
}