"use client";
import { useState } from "react";

const SOCIALS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/daniel.seada/",
    color: "#1877f2",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@danielotaro255soyvienvong",
    color: "#ff0000",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/daniel_slothshy/",
    color: "#e1306c",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@dnslothshy",
    color: "#ff0050",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
      </svg>
    ),
  },
  {
    name: "Gmail",
    href: "danielotaro255@gmail.com",
    color: "#ea4335",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
      </svg>
    ),
  },
];

function SocialBtn({ social }: { social: typeof SOCIALS[0] }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={social.href}
      target={social.href.startsWith("mailto") ? undefined : "_blank"}
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 42, height: 42, borderRadius: "50%",
        display: "flex", alignItems: "center", justifyContent: "center",
        background: hovered ? social.color : "rgba(255,255,255,0.07)",
        border: `1px solid ${hovered ? social.color : "rgba(255,255,255,0.12)"}`,
        color: hovered ? "#fff" : "rgba(255,255,255,0.55)",
        transform: hovered ? "scale(1.15) translateY(-3px)" : "scale(1)",
        boxShadow: hovered ? `0 6px 20px ${social.color}55` : "none",
        transition: "all 0.25s ease",
        textDecoration: "none",
        flexShrink: 0,
      }}
      title={social.name}
    >
      {social.icon}
    </a>
  );
}

export default function Footer() {
  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          50%       { transform: scale(1.2); }
        }
        @keyframes noteSpin {
          from { transform: rotate(0deg) translateX(4px); }
          to   { transform: rotate(360deg) translateX(4px); }
        }
      `}</style>

      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.07)",
        marginTop: 40,
        background: "linear-gradient(180deg, transparent 0%, rgba(10,4,22,0.95) 100%)",
      }}>
        {/* Main footer row */}
        <div style={{
          maxWidth: 1200, margin: "0 auto",
          padding: "48px 40px 40px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: 32, flexWrap: "wrap",
        }}>

          {/* LEFT — message */}
          <div style={{ maxWidth: 420, animation: "fadeInUp 0.6s ease 0.1s both" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#e879a0,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🎵</div>
              <p style={{ margin: 0, fontWeight: 800, fontSize: 18, color: "#fff", fontFamily: "inherit" }}>
                Gem <span style={{ background: "linear-gradient(90deg,#e879a0,#a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Melody</span>
              </p>
            </div>
            <p style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 700, color: "#fff", lineHeight: 1.4, fontFamily: "inherit" }}>
              Hope you enjoy the music &
            </p>
            <p style={{ margin: "0 0 16px", fontSize: 20, fontWeight: 700, lineHeight: 1.4, fontFamily: "inherit",
              background: "linear-gradient(90deg,#fb923c,#ec4899,#a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              have fun with the character you like!
            </p>
            <p style={{ margin: 0, fontSize: 13, color: "rgba(255,255,255,0.38)", lineHeight: 1.65, fontFamily: "inherit" }}>
              ທຸກໂຕລະຄອນ ມີເພງທີ່ມ່ວນໆເປັນຂອງໂຕເອງ — ມາຮູ້ຈັກກັບ Crystal Gems, ຟັງ playlist ຂອງໂຕລະຄອນທີ່ເຈົ້າຮັກນຳກັນ,
            ແລະ ຄົ້ນຫາ episode ທີ່ເຮັດໃຫ້ພວກເຈົ້າ ອິນແລະມ່ວນໄປກັບ steven universe!{" "}
              <span style={{ animation: "heartbeat 1.5s ease-in-out infinite", display: "inline-block" }}>💜</span>
            </p>
          </div>

          {/* RIGHT — socials */}
          <div style={{ animation: "fadeInUp 0.6s ease 0.3s both" }}>
            <p style={{ margin: "0 0 16px", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", fontFamily: "inherit" }}>
              Here's my social ✦
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {SOCIALS.map((s) => <SocialBtn key={s.name} social={s} />)}
            </div>
            <p style={{ margin: "14px 0 0", fontSize: 12, color: "rgba(255,255,255,0.2)", fontFamily: "inherit" }}>
              Follow for more Gem content 🌊
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.05)",
          padding: "16px 40px",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", fontFamily: "inherit" }}>
            Made with
          </span>
          <span style={{ fontSize: 13, animation: "heartbeat 1.5s ease-in-out infinite", display: "inline-block" }}>💜</span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", fontFamily: "inherit" }}>
            for Steven Universe fans · Gem Melody © 2025
          </span>
        </div>
      </footer>
    </>
  );
}