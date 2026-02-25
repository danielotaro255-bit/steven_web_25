"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import LoginModal from "@/components/LoginModal";

const NAV_LINKS = [
  { label: "Characters", href: "#characters" },
  { label: "Gem Powers", href: "#powers" },
  { label: "Fusions",    href: "#fusions" },
  { label: "Episodes",   href: "#episodes" },
];

function Avatar({ username, size = 28 }: { username: string; size?: number }) {
  const colors = ["#e879a0","#7c3aed","#38bdf8","#4ade80","#fb923c","#f472b6"];
  const col = colors[username.charCodeAt(0) % colors.length];
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: col, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.42, fontWeight: 700, color: "#fff", cursor: "default" }}>
      {username.charAt(0).toUpperCase()}
    </div>
  );
}

export default function Navbar() {
  const { user, signOut, loading } = useAuth();
  const [scrolled,    setScrolled]    = useState(false);
  const [visible,     setVisible]     = useState(false);
  const [showLogin,   setShowLogin]   = useState(false);
  const [showDropdown,setShowDropdown]= useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => { clearTimeout(t); window.removeEventListener("scroll", onScroll); };
  }, []);

  // close dropdown on outside click
  useEffect(() => {
    if (!showDropdown) return;
    const h = () => setShowDropdown(false);
    window.addEventListener("click", h);
    return () => window.removeEventListener("click", h);
  }, [showDropdown]);

  const username = user?.user_metadata?.username || user?.email?.split("@")[0] || "Gem Fan";

  return (
    <>
      <style>{`
        @keyframes navSlideDown { from{opacity:0;transform:translateY(-100%)} to{opacity:1;transform:none} }
        @keyframes dropdownFade { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:none} }
        @keyframes logoPulse { 0%,100%{box-shadow:0 0 8px rgba(232,121,160,0.4)} 50%{box-shadow:0 0 18px rgba(232,121,160,0.9)} }
        .nav-link { position:relative; color:rgba(255,255,255,0.6); font-size:14px; text-decoration:none; font-family:inherit; transition:color 0.2s; padding-bottom:2px; }
        .nav-link::after { content:''; position:absolute; bottom:-2px; left:0; right:100%; height:2px; background:linear-gradient(90deg,#e879a0,#a855f7); transition:right 0.3s ease; border-radius:99px; }
        .nav-link:hover { color:#fff !important; }
        .nav-link:hover::after { right:0; }
      `}</style>

      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 40px", height: 62,
        background: scrolled ? "rgba(10,4,22,0.97)" : "rgba(15,8,30,0.85)",
        backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
        borderBottom: `1px solid ${scrolled ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.06)"}`,
        transition: "background 0.3s, border-color 0.3s",
        animation: visible ? "navSlideDown 0.5s ease forwards" : "none",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#e879a0,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, animation: "logoPulse 3s ease-in-out infinite" }}>🎵</div>
          <div>
            <p style={{ margin: 0, fontWeight: 800, fontSize: 14, color: "#fff", letterSpacing: "0.02em", lineHeight: 1.2 }}>
              Gem <span style={{ background: "linear-gradient(90deg,#e879a0,#a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Melody</span>
            </p>
            <p style={{ margin: 0, fontSize: 9, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Steven Universe Music</p>
          </div>
        </div>

        {/* Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {NAV_LINKS.map(link => <a key={link.label} href={link.href} className="nav-link">{link.label}</a>)}
        </div>

        {/* Right side — user or login */}
        {loading ? (
          <div style={{ width: 28, height: 28, borderRadius: "50%", border: "2px solid #e879a0", borderTopColor: "transparent", animation: "spin 0.7s linear infinite" }} />
        ) : user ? (
          /* ── Logged in: avatar + dropdown ── */
          <div style={{ position: "relative" }} onClick={e => { e.stopPropagation(); setShowDropdown(d => !d); }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", padding: "4px 12px 4px 4px", borderRadius: 99, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.05)", transition: "border-color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
            >
              <Avatar username={username} size={26} />
              <span style={{ fontSize: 12, fontWeight: 600, color: "#fff", maxWidth: 100, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{username}</span>
              <span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginLeft: 2 }}>▾</span>
            </div>

            {showDropdown && (
              <div style={{
                position: "absolute", top: "calc(100% + 10px)", right: 0,
                minWidth: 180, borderRadius: 12,
                background: "linear-gradient(160deg,#1a0a2e,#0f081e)",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 20px 50px rgba(0,0,0,0.8)",
                animation: "dropdownFade 0.2s ease",
                overflow: "hidden", zIndex: 200,
              }}>
                <div style={{ padding: "14px 16px 10px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                  <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: "#fff" }}>{username}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 11, color: "rgba(255,255,255,0.3)", overflow: "hidden", textOverflow: "ellipsis" }}>{user.email}</p>
                </div>
                <button onClick={signOut} style={{
                  width: "100%", padding: "11px 16px", border: "none",
                  background: "transparent", color: "#f87171",
                  fontSize: 13, fontWeight: 600, cursor: "pointer",
                  textAlign: "left", fontFamily: "inherit",
                  display: "flex", alignItems: "center", gap: 8,
                  transition: "background 0.15s",
                }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(239,68,68,0.1)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                >
                  🚪 Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          /* ── Not logged in ── */
          <button onClick={() => setShowLogin(true)} style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            padding: "8px 20px", borderRadius: 99, border: "none",
            background: "linear-gradient(135deg,#e879a0,#7c3aed)",
            color: "#fff", fontWeight: 600, fontSize: 13,
            cursor: "pointer", fontFamily: "inherit",
            transition: "opacity 0.2s",
          }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
          >
            🔑 Login
          </button>
        )}
      </nav>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <LoginModal open={showLogin} onClose={() => setShowLogin(false)} />
    </>
  );
}