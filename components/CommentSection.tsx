"use client";
import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";
import LoginModal from "@/components/LoginModal";
import AvatarIcon, { AvatarType } from "@/components/AvatarIcon";

export interface SectionComment {
  id: number;
  user_id: string;
  username: string;
  avatar_type: AvatarType;
  content: string;
  created_at: string;
}

interface Props {
  table: "character_comments" | "episode_comments" | "fusion_comments";
  foreignKey: "character_id" | "episode_id" | "fusion_id";
  recordId: number;
  accentColor?: string;
}

function timeAgo(d: string) {
  const m = Math.floor((Date.now() - new Date(d).getTime()) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export default function CommentSection({ table, foreignKey, recordId, accentColor = "#e879a0" }: Props) {
  const { user } = useAuth();
  const [comments,    setComments]    = useState<SectionComment[]>([]);
  const [text,        setText]        = useState("");
  const [loading,     setLoading]     = useState(false);
  const [submitting,  setSubmitting]  = useState(false);
  const [showLogin,   setShowLogin]   = useState(false);
  const [deletingId,  setDeletingId]  = useState<number | null>(null);

  const fetchComments = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from(table).select("*")
      .eq(foreignKey, recordId)
      .order("created_at", { ascending: false });
    setComments((data ?? []) as SectionComment[]);
    setLoading(false);
  }, [table, foreignKey, recordId]);

  useEffect(() => { fetchComments(); }, [fetchComments]);

  // realtime
  useEffect(() => {
    const ch = supabase.channel(`${table}-${recordId}`)
      .on("postgres_changes", {
        event: "INSERT", schema: "public", table,
        filter: `${foreignKey}=eq.${recordId}`,
      }, p => setComments(prev => [p.new as SectionComment, ...prev]))
      .on("postgres_changes", {
        event: "DELETE", schema: "public", table,
        filter: `${foreignKey}=eq.${recordId}`,
      }, p => setComments(prev => prev.filter(c => c.id !== (p.old as SectionComment).id)))
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [table, foreignKey, recordId]);

  const handleSubmit = async () => {
    if (!user || !text.trim()) return;
    setSubmitting(true);
    const username    = user.user_metadata?.username    || user.email?.split("@")[0] || "Gem Fan";
    const avatar_type = (user.user_metadata?.avatar_type as AvatarType) || "male";
    await supabase.from(table).insert({
      [foreignKey]: recordId,
      user_id: user.id,
      username, avatar_type,
      content: text.trim(),
    });
    setText("");
    setSubmitting(false);
  };

  const handleDelete = async (id: number) => {
    if (!user) return;
    setDeletingId(id);

    const { error } = await supabase
      .from(table)
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) {
      console.error("Delete failed:", error.message);
      setDeletingId(null);
      return;
    }

    // ລົບ local state ທັນທີ (fallback ຖ້າ realtime ຊ້າ)
    setComments(prev => prev.filter(c => c.id !== id));
    setDeletingId(null);
  };

  const username = user?.user_metadata?.username || user?.email?.split("@")[0] || "";
  const userAvatar: AvatarType = (user?.user_metadata?.avatar_type as AvatarType) || "male";

  return (
    <>
      <style>{`
        @keyframes cmtSlide { from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none} }
        @keyframes spin { to{transform:rotate(360deg)} }
        .cmt-ta:focus { border-color:${accentColor}88 !important; outline:none; }
      `}</style>

      {/* Header */}
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 24px",borderBottom:"1px solid rgba(255,255,255,0.06)",flexShrink:0 }}>
        <span style={{ fontWeight:700,fontSize:13,color:"#fff",display:"flex",alignItems:"center",gap:7,fontFamily:"inherit" }}>
          💬 Comments
          <span style={{ fontSize:11,padding:"1px 8px",borderRadius:99,background:"rgba(255,255,255,0.08)",color:"rgba(255,255,255,0.4)" }}>
            {comments.length}
          </span>
        </span>
        {!user ? (
          <button onClick={()=>setShowLogin(true)} style={{ padding:"5px 14px",borderRadius:99,border:`1px solid ${accentColor}55`,background:accentColor+"18",color:accentColor,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit",transition:"opacity 0.2s" }}
            onMouseEnter={e=>(e.currentTarget.style.opacity="0.8")}
            onMouseLeave={e=>(e.currentTarget.style.opacity="1")}
          >
            🔑 Login to comment
          </button>
        ) : (
          <div style={{ display:"flex",alignItems:"center",gap:6 }}>
            <AvatarIcon type={userAvatar} size={20} username={username} />
            <span style={{ fontSize:11,color:"rgba(255,255,255,0.35)",fontFamily:"inherit" }}>{username}</span>
          </div>
        )}
      </div>

      {/* Input */}
      {user && (
        <div style={{ padding:"10px 24px",borderBottom:"1px solid rgba(255,255,255,0.05)",display:"flex",gap:8,alignItems:"flex-end",flexShrink:0 }}>
          <AvatarIcon type={userAvatar} size={28} username={username} />
          <textarea className="cmt-ta" value={text} onChange={e=>setText(e.target.value)}
            onKeyDown={e=>{ if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();handleSubmit();} }}
            placeholder="ຂຽນ comment... (Enter ສົ່ງ)"
            rows={2}
            style={{ flex:1,padding:"8px 12px",borderRadius:10,resize:"none",border:"1px solid rgba(255,255,255,0.1)",background:"rgba(255,255,255,0.05)",color:"#fff",fontSize:12,fontFamily:"inherit" }}
          />
          <button onClick={handleSubmit} disabled={submitting||!text.trim()} style={{
            padding:"8px 16px",borderRadius:10,border:"none",flexShrink:0,
            background:text.trim()?`linear-gradient(135deg,${accentColor},#7c3aed)`:"rgba(255,255,255,0.06)",
            color:text.trim()?"#fff":"rgba(255,255,255,0.2)",
            fontWeight:700,fontSize:12,cursor:text.trim()?"pointer":"not-allowed",
            fontFamily:"inherit",display:"flex",alignItems:"center",gap:5,
          }}>
            {submitting
              ? <span style={{ width:11,height:11,borderRadius:"50%",border:"2px solid rgba(255,255,255,0.3)",borderTopColor:"#fff",animation:"spin 0.6s linear infinite",display:"inline-block" }} />
              : "Send"}
          </button>
        </div>
      )}

      {/* List */}
      <div style={{ flex:1,overflowY:"auto",padding:"10px 24px 16px" }}>
        {loading && (
          <div style={{ display:"flex",justifyContent:"center",padding:20 }}>
            <div style={{ width:16,height:16,borderRadius:"50%",border:`2px solid ${accentColor}`,borderTopColor:"transparent",animation:"spin 0.7s linear infinite" }} />
          </div>
        )}

        {!loading && comments.length===0 && (
          <div style={{ textAlign:"center",padding:"24px 0" }}>
            <div style={{ fontSize:28,marginBottom:6 }}>💬</div>
            <p style={{ fontSize:12,color:"rgba(255,255,255,0.2)",margin:0,fontFamily:"inherit" }}>ຍັງບໍ່ມີ comment — ເປັນຄົນທຳອິດ!</p>
          </div>
        )}

        {comments.map((c,i) => (
          <div key={c.id} style={{
            display:"flex",gap:8,marginBottom:12,
            opacity:deletingId===c.id?0.3:1,transition:"opacity 0.2s",
            animation:i===0?"cmtSlide 0.25s ease":"none",
          }}>
            <AvatarIcon type={c.avatar_type||"male"} size={28} username={c.username} />
            <div style={{ flex:1,minWidth:0 }}>
              <div style={{ display:"flex",alignItems:"center",gap:6,marginBottom:4 }}>
                <span style={{ fontSize:12,fontWeight:700,color:"#fff",fontFamily:"inherit" }}>{c.username}</span>
                <span style={{ fontSize:10,color:"rgba(255,255,255,0.22)",fontFamily:"inherit" }}>{timeAgo(c.created_at)}</span>
                {user?.id===c.user_id && (
                  <button onClick={()=>handleDelete(c.id)} style={{ marginLeft:"auto",background:"none",border:"none",color:"rgba(239,68,68,0.35)",fontSize:12,cursor:"pointer",padding:0,transition:"color 0.2s" }}
                    onMouseEnter={e=>(e.currentTarget.style.color="#f87171")}
                    onMouseLeave={e=>(e.currentTarget.style.color="rgba(239,68,68,0.35)")}
                    title="ລົບ comment"
                  >🗑</button>
                )}
              </div>
              <div style={{ padding:"7px 11px",borderRadius:10,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.07)" }}>
                <p style={{ margin:0,fontSize:12,color:"rgba(255,255,255,0.78)",lineHeight:1.65,fontFamily:"inherit",wordBreak:"break-word" }}>{c.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <LoginModal open={showLogin} onClose={()=>setShowLogin(false)} />
    </>
  );
}