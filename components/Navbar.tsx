"use client";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Characters", href: "#characters" },
  { label: "Gem Powers", href: "#powers" },
  { label: "Fusions", href: "#fusions" },
  { label: "Episodes", href: "#episodes" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Entry animation
    const t = setTimeout(() => setVisible(true), 100);
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => { clearTimeout(t); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <>
      <style>{`
        @keyframes navSlideDown {
          from { opacity: 0; transform: translateY(-100%); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .nav-link {
          position: relative;
          color: rgba(255,255,255,0.6);
          font-size: 14px;
          text-decoration: none;
          font-family: inherit;
          transition: color 0.2s;
          padding-bottom: 2px;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0; right: 100%;
          height: 2px;
          background: linear-gradient(90deg, #e879a0, #a855f7);
          transition: right 0.3s ease;
          border-radius: 99px;
        }
        .nav-link:hover { color: #fff !important; }
        .nav-link:hover::after { right: 0; }
        @keyframes logoPulse {
          0%, 100% { text-shadow: 0 0 8px rgba(232,121,160,0.5); }
          50%       { text-shadow: 0 0 18px rgba(232,121,160,0.9), 0 0 32px rgba(168,85,247,0.4); }
        }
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
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#e879a0,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, animation: "logoPulse 3s ease-in-out infinite" }}>
            🎵
          </div>
          <div>
            <p style={{ margin: 0, fontWeight: 800, fontSize: 14, color: "#fff", letterSpacing: "0.02em", lineHeight: 1.2 }}>
              Gem <span style={{ background: "linear-gradient(90deg,#e879a0,#a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Melody</span>
            </p>
            <p style={{ margin: 0, fontSize: 9, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Steven Universe Music
            </p>
          </div>
        </div>

        {/* Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="nav-link">{link.label}</a>
          ))}
        </div>

        {/* CTA */}
        <a href="#characters" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 20px", borderRadius: 99, border: "none", background: "linear-gradient(135deg,#e879a0,#7c3aed)", color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "inherit", textDecoration: "none", transition: "opacity 0.2s" }}
          onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
        >
          🎵 Start Listening
        </a>
      </nav>
    </>
  );
}