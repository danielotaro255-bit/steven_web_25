// ── Avatar SVG illustrations ──────────────────────────────────
// male / female / rainbow (LGBTQ+)

export type AvatarType = "male" | "female" | "rainbow";

export const AVATAR_OPTIONS: { type: AvatarType; label: string; emoji: string; bg: string; border: string }[] = [
  { type: "male",    label: "ຊາຍ",      emoji: "👦", bg: "linear-gradient(135deg,#3b82f6,#1d4ed8)", border: "#3b82f6" },
  { type: "female",  label: "ຍິງ",      emoji: "👧", bg: "linear-gradient(135deg,#ec4899,#be185d)", border: "#ec4899" },
  { type: "rainbow", label: "LGBTQ+",   emoji: "🏳️‍🌈", bg: "linear-gradient(135deg,#f97316,#ec4899,#a855f7,#06b6d4)", border: "#a855f7" },
];

export function getAvatarStyle(type: AvatarType): { bg: string; border: string } {
  const found = AVATAR_OPTIONS.find(a => a.type === type);
  return { bg: found?.bg ?? "linear-gradient(135deg,#3b82f6,#1d4ed8)", border: found?.border ?? "#3b82f6" };
}

interface AvatarProps { type: AvatarType; size?: number; username?: string }

export default function AvatarIcon({ type, size = 32, username }: AvatarProps) {
  const style = getAvatarStyle(type);
  const initial = username?.charAt(0).toUpperCase() ?? "?";

  if (type === "male") {
    return (
      <div style={{ width: size, height: size, borderRadius: "50%", flexShrink: 0, background: style.bg, border: `2px solid ${style.border}55`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        <svg width={size * 0.65} height={size * 0.65} viewBox="0 0 40 40" fill="none">
          {/* Head */}
          <circle cx="20" cy="14" r="8" fill="#fde68a" />
          {/* Hair */}
          <ellipse cx="20" cy="8" rx="8" ry="4" fill="#1e40af" />
          <rect x="12" y="8" width="3" height="5" rx="1" fill="#1e40af" />
          {/* Body */}
          <path d="M8 38 Q8 26 20 26 Q32 26 32 38" fill="#3b82f6" />
          {/* Collar */}
          <path d="M17 26 L20 30 L23 26" fill="#fff" opacity="0.8" />
        </svg>
        {username && <div style={{ position: "absolute", bottom: 0, right: 0, width: size * 0.35, height: size * 0.35, borderRadius: "50%", background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.17, fontWeight: 700, color: "#fff" }}>{initial}</div>}
      </div>
    );
  }

  if (type === "female") {
    return (
      <div style={{ width: size, height: size, borderRadius: "50%", flexShrink: 0, background: style.bg, border: `2px solid ${style.border}55`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        <svg width={size * 0.65} height={size * 0.65} viewBox="0 0 40 40" fill="none">
          {/* Hair back */}
          <ellipse cx="20" cy="14" rx="10" ry="11" fill="#7c3aed" />
          {/* Head */}
          <circle cx="20" cy="14" r="8" fill="#fde68a" />
          {/* Hair top */}
          <ellipse cx="20" cy="7" rx="8" ry="3.5" fill="#7c3aed" />
          {/* Hair sides */}
          <ellipse cx="12" cy="16" rx="2.5" ry="5" fill="#7c3aed" />
          <ellipse cx="28" cy="16" rx="2.5" ry="5" fill="#7c3aed" />
          {/* Body */}
          <path d="M7 38 Q7 25 20 25 Q33 25 33 38" fill="#ec4899" />
          {/* Neckline detail */}
          <path d="M16 25 Q20 28 24 25" stroke="#fff" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
        {username && <div style={{ position: "absolute", bottom: 0, right: 0, width: size * 0.35, height: size * 0.35, borderRadius: "50%", background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.17, fontWeight: 700, color: "#fff" }}>{initial}</div>}
      </div>
    );
  }

  // rainbow / LGBTQ+
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", flexShrink: 0, background: "linear-gradient(135deg,#f97316,#ec4899,#a855f7,#06b6d4)", border: `2px solid rgba(168,85,247,0.6)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
      <svg width={size * 0.65} height={size * 0.65} viewBox="0 0 40 40" fill="none">
        {/* Rainbow arc */}
        <path d="M6 28 Q6 10 20 10 Q34 10 34 28" stroke="#ef4444" strokeWidth="2.5" fill="none" />
        <path d="M9 28 Q9 13 20 13 Q31 13 31 28" stroke="#f97316" strokeWidth="2.5" fill="none" />
        <path d="M12 28 Q12 16 20 16 Q28 16 28 28" stroke="#facc15" strokeWidth="2.5" fill="none" />
        <path d="M15 28 Q15 19 20 19 Q25 19 25 28" stroke="#4ade80" strokeWidth="2.5" fill="none" />
        <path d="M18 28 Q18 22 20 22 Q22 22 22 28" stroke="#60a5fa" strokeWidth="2.5" fill="none" />
        {/* Star */}
        <circle cx="20" cy="7" r="2.5" fill="#fff" opacity="0.9" />
        {/* Head */}
        <circle cx="20" cy="7" r="1.5" fill="#fde68a" />
      </svg>
      {username && <div style={{ position: "absolute", bottom: 0, right: 0, width: size * 0.35, height: size * 0.35, borderRadius: "50%", background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.17, fontWeight: 700, color: "#fff" }}>{initial}</div>}
    </div>
  );
}