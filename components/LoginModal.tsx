"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import AvatarIcon, { AvatarType, AVATAR_OPTIONS } from "@/components/AvatarIcon";

interface Props { open: boolean; onClose: () => void; }
type Tab = "login" | "register";

// สร้าง fake email จาก username สำหรับ Supabase Auth (user ไม่เห็น)
function toFakeEmail(username: string) {
  return `${username.trim().toLowerCase().replace(/\s+/g, "_")}@gemmelody.app`;
}

export default function LoginModal({ open, onClose }: Props) {
  const [tab,        setTab]        = useState<Tab>("login");
  const [username,   setUsername]   = useState("");
  const [password,   setPassword]   = useState("");
  const [avatarType, setAvatarType] = useState<AvatarType>("male");
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState<string | null>(null);
  const [success,    setSuccess]    = useState<string | null>(null);

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    setError(null); setSuccess(null);
    setUsername(""); setPassword(""); setAvatarType("male");
  }, [tab, open]);

  if (!open) return null;

  // ── LOGIN: ชื่อ + password → สร้าง fake email แล้ว signIn
  const handleLogin = async () => {
    if (!username.trim() || !password) {
      setError("ກະລຸນາໃສ່ຊື່ ແລະ password"); return;
    }
    setLoading(true); setError(null);
    const fakeEmail = toFakeEmail(username);
    const { error } = await supabase.auth.signInWithPassword({ email: fakeEmail, password });
    setLoading(false);
    if (error) {
      setError("ຊື່ ຫຼື password ບໍ່ຖືກຕ້ອງ");
      return;
    }
    onClose();
  };

  // ── REGISTER: ชื่อ + password + avatar → signUp (ไม่ต้องยืนยัน email)
  const handleRegister = async () => {
    if (!username.trim() || !password) {
      setError("ກະລຸນາໃສ່ຊື່ ແລະ password"); return;
    }
    if (username.trim().length < 3) {
      setError("ຊື່ຕ້ອງ 3 ຕົວຂຶ້ນໄປ"); return;
    }
    if (password.length < 6) {
      setError("Password ຕ້ອງ 6 ຕົວຂຶ້ນໄປ"); return;
    }
    setLoading(true); setError(null);

    const fakeEmail = toFakeEmail(username);

    const { error } = await supabase.auth.signUp({
      email: fakeEmail,
      password,
      options: {
        data: { username: username.trim(), avatar_type: avatarType },
        // ไม่ส่ง emailRedirectTo → Supabase จะไม่รอ confirm
      },
    });

    if (error) {
      setLoading(false);
      if (error.message.includes("already registered") || error.message.includes("already been registered")) {
        setError("ຊື່ນີ້ຖືກໃຊ້ແລ້ວ — ລອງຊື່ອື່ນ ຫຼື login");
      } else {
        setError(error.message);
      }
      return;
    }

    // Auto-login ทันทีหลัง register (ไม่ต้องรอ email)
    await supabase.auth.signInWithPassword({ email: fakeEmail, password });
    setLoading(false);
    setSuccess("ສ້າງ account ສຳເລັດ! 🎉");
    setTimeout(() => onClose(), 800);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "12px 14px", borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.06)",
    color: "#fff", fontSize: 14, fontFamily: "inherit",
    outline: "none", boxSizing: "border-box", transition: "border-color 0.2s",
  };

  return (
    <>
      <style>{`
        @keyframes fadeIn       { from{opacity:0}to{opacity:1} }
        @keyframes slideUp      { from{opacity:0;transform:translateY(24px) scale(0.97)}to{opacity:1;transform:none} }
        @keyframes spin         { to{transform:rotate(360deg)} }
        @keyframes avatarBounce { 0%,100%{transform:scale(1)} 50%{transform:scale(1.1)} }
        .li-input:focus { border-color:#e879a0 !important; outline:none; }
        .av-btn { transition: all 0.22s !important; }
        .av-btn:hover { transform: scale(1.06) translateY(-2px) !important; }
      `}</style>

      {/* Backdrop */}
      <div onClick={onClose} style={{ position:"fixed",inset:0,zIndex:500,background:"rgba(0,0,0,0.92)",backdropFilter:"blur(16px)",WebkitBackdropFilter:"blur(16px)",animation:"fadeIn 0.2s ease" }} />

      {/* Modal */}
      <div style={{ position:"fixed",inset:0,zIndex:501,display:"flex",alignItems:"center",justifyContent:"center",padding:20,pointerEvents:"none" }}>
        <div onClick={e=>e.stopPropagation()} style={{
          pointerEvents:"all", width:"100%", maxWidth:420, borderRadius:24, overflow:"hidden",
          background:"linear-gradient(160deg,#1a0a2e 0%,#0f081e 100%)",
          border:"1px solid rgba(255,255,255,0.1)",
          boxShadow:"0 40px 80px rgba(0,0,0,0.95), 0 0 0 1px rgba(255,255,255,0.04)",
          animation:"slideUp 0.25s ease",
          fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",
        }}>

          {/* ── Header ── */}
          <div style={{ padding:"26px 28px 0",display:"flex",alignItems:"flex-start",justifyContent:"space-between" }}>
            <div style={{ display:"flex",alignItems:"center",gap:14 }}>
              {tab === "register" ? (
                <div style={{ animation:"avatarBounce 2s ease-in-out infinite" }}>
                  <AvatarIcon type={avatarType} size={54} username={username || "G"} />
                </div>
              ) : (
                <div style={{ width:54,height:54,borderRadius:"50%",background:"linear-gradient(135deg,#e879a0,#7c3aed)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24 }}>🔑</div>
              )}
              <div>
                <h2 style={{ margin:0,fontWeight:900,fontSize:20,color:"#fff",lineHeight:1.2 }}>
                  {tab==="login" ? "ຍິນດີຕ້ອນຮັບ!" : "ສ້າງ account ໃໝ່"}
                </h2>
                <p style={{ margin:"5px 0 0",fontSize:12,color:"rgba(255,255,255,0.32)" }}>
                  {tab==="login"
                    ? "ພິມຊື່ + password ແລ້ວ login ເລີຍ"
                    : "ໃສ່ຊື່ + password + avatar ແລ້ວຈົບ ✨"}
                </p>
              </div>
            </div>
            <button onClick={onClose} style={{ width:30,height:30,borderRadius:"50%",border:"none",background:"rgba(255,255,255,0.08)",color:"rgba(255,255,255,0.55)",fontSize:16,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:2 }}>✕</button>
          </div>

          {/* ── Tabs ── */}
          <div style={{ display:"flex",margin:"18px 28px 0",gap:4,padding:4,borderRadius:12,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.07)" }}>
            {(["login","register"] as Tab[]).map(t=>(
              <button key={t} onClick={()=>setTab(t)} style={{
                flex:1,padding:"9px 0",borderRadius:9,border:"none",
                background:tab===t?"linear-gradient(135deg,#e879a0,#7c3aed)":"transparent",
                color:tab===t?"#fff":"rgba(255,255,255,0.38)",
                fontWeight:tab===t?700:500,fontSize:13,cursor:"pointer",fontFamily:"inherit",transition:"all 0.22s",
              }}>
                {t==="login" ? "🔑 Login" : "✨ Register"}
              </button>
            ))}
          </div>

          {/* ── Form ── */}
          <div style={{ padding:"20px 28px 28px",display:"flex",flexDirection:"column",gap:14 }}>

            {/* AVATAR PICKER — register เท่านั้น */}
            {tab==="register" && (
              <div>
                <p style={{ margin:"0 0 10px",fontSize:11,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(255,255,255,0.3)" }}>
                  ເລືອກ Avatar ຂອງເຈົ້າ
                </p>
                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8 }}>
                  {AVATAR_OPTIONS.map(opt => {
                    const selected = avatarType === opt.type;
                    return (
                      <button key={opt.type} className="av-btn" onClick={()=>setAvatarType(opt.type)} style={{
                        padding:"14px 6px 12px",borderRadius:14,
                        border:`2px solid ${selected ? opt.border : "rgba(255,255,255,0.09)"}`,
                        background:selected ? opt.border+"18" : "rgba(255,255,255,0.03)",
                        cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:8,
                        transform:selected?"scale(1.05)":"scale(1)",
                        boxShadow:selected ? `0 0 20px ${opt.border}44,0 4px 20px rgba(0,0,0,0.4)` : "none",
                      }}>
                        <AvatarIcon type={opt.type} size={46} username="G" />
                        <span style={{ fontSize:11,fontWeight:selected?700:400,color:selected?"#fff":"rgba(255,255,255,0.35)",fontFamily:"inherit",lineHeight:1 }}>
                          {opt.label}
                        </span>
                        <div style={{ width:22,height:3,borderRadius:99,background:selected?opt.border:"rgba(255,255,255,0.07)",transition:"background 0.22s" }} />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── ຊື່ (Username) ── */}
            <div>
              <label style={{ display:"block",fontSize:11,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(255,255,255,0.38)",marginBottom:7 }}>
                {tab==="login" ? "ຊື່ຂອງເຈົ້າ" : "ຕັ້ງຊື່"}
              </label>
              <input
                className="li-input"
                type="text"
                placeholder={tab==="login" ? "ພິມຊື່ທີ່ສ້າງໄວ້..." : "ຊື່ທີ່ຈະສະແດງ..."}
                value={username}
                onChange={e=>setUsername(e.target.value)}
                autoComplete="username"
                style={inputStyle}
              />
            </div>

            {/* ── Password ── */}
            <div>
              <label style={{ display:"block",fontSize:11,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(255,255,255,0.38)",marginBottom:7 }}>
                Password
              </label>
              <input
                className="li-input"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e=>setPassword(e.target.value)}
                onKeyDown={e=>{ if(e.key==="Enter") tab==="login"?handleLogin():handleRegister(); }}
                autoComplete={tab==="login"?"current-password":"new-password"}
                style={inputStyle}
              />
              {tab==="register" && (
                <p style={{ margin:"6px 0 0",fontSize:11,color:"rgba(255,255,255,0.22)" }}>
                  ຢ່າງໜ້ອຍ 6 ຕົວອັກສອນ
                </p>
              )}
            </div>

            {/* Error / Success */}
            {error && (
              <div style={{ padding:"10px 14px",borderRadius:10,background:"rgba(239,68,68,0.12)",border:"1px solid rgba(239,68,68,0.28)",color:"#fca5a5",fontSize:13,display:"flex",alignItems:"center",gap:8 }}>
                ⚠️ {error}
              </div>
            )}
            {success && (
              <div style={{ padding:"10px 14px",borderRadius:10,background:"rgba(74,222,128,0.12)",border:"1px solid rgba(74,222,128,0.28)",color:"#86efac",fontSize:13,display:"flex",alignItems:"center",gap:8 }}>
                ✅ {success}
              </div>
            )}

            {/* Submit */}
            <button
              onClick={tab==="login" ? handleLogin : handleRegister}
              disabled={loading}
              style={{
                padding:"13px",borderRadius:12,border:"none",
                background:loading?"rgba(255,255,255,0.07)":"linear-gradient(135deg,#e879a0,#7c3aed)",
                color:"#fff",fontWeight:700,fontSize:14,
                cursor:loading?"not-allowed":"pointer",
                fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:8,
                transition:"opacity 0.2s, transform 0.15s",marginTop:2,
              }}
              onMouseEnter={e=>{ if(!loading) e.currentTarget.style.opacity="0.88"; }}
              onMouseLeave={e=>{ e.currentTarget.style.opacity="1"; }}
            >
              {loading ? (
                <>
                  <span style={{ width:14,height:14,borderRadius:"50%",border:"2px solid rgba(255,255,255,0.3)",borderTopColor:"#fff",animation:"spin 0.6s linear infinite",display:"inline-block" }} />
                  ກຳລັງໂຫຼດ...
                </>
              ) : tab==="login" ? (
                "🔑 Login"
              ) : (
                <span style={{ display:"flex",alignItems:"center",gap:8 }}>
                  <AvatarIcon type={avatarType} size={20} username={username||"G"} />
                  ສ້າງ Account
                </span>
              )}
            </button>

            <p style={{ margin:0,textAlign:"center",fontSize:12,color:"rgba(255,255,255,0.22)" }}>
              {tab==="login" ? "ຍັງບໍ່ມີ account? " : "ມີ account ແລ້ວ? "}
              <button onClick={()=>setTab(tab==="login"?"register":"login")} style={{ background:"none",border:"none",color:"#e879a0",cursor:"pointer",fontSize:12,fontFamily:"inherit",fontWeight:700 }}>
                {tab==="login"?"Register ຕອນນີ້":"Login"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}