"use client";
import { useEffect, useState } from "react";
import { Fusion } from "@/types/character";
import CommentSection from "@/components/CommentSection";

const TYPE_COLOR: Record<string, string> = {
  "Permanent":"#4ade80","Situational":"#a78bfa","Unstable":"#f87171","Hypothetical":"#fb923c",
};
const FUSION_EMOJI: Record<string, string> = {
  "Garnet":"💎","Opal":"⭐","Sugilite":"🗻","Sardonyx":"🌸","Alexandrite":"🌊",
  "Stevonnie":"🌀","Smoky Quartz":"🌈","Rainbow Quartz 2.0":"🌺","Sunstone":"⚡",
  "Obsidian":"🏔️","Malachite":"🌿","Fluorite":"🐛","Rhodonite":"🌹","Rutile Twins":"🪩",
  "Turquoise":"💧","Mega Pearl":"🤍","Bluebird Azurite":"🐦","Topaz":"🟡","Steg":"🎸",
};

function FusionHero({ url, name, color }: { url:string; name:string; color:string }) {
  const [failed, setFailed] = useState(false);
  const emoji = FUSION_EMOJI[name] ?? "💎";
  if (url && !failed) return (
    <>
      <img src={url} alt={name} onError={()=>setFailed(true)}
        style={{ position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"top center" }} />
      <div style={{ position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,0.85) 0%,transparent 55%)" }} />
    </>
  );
  return (
    <div style={{ width:130,height:130,borderRadius:"50%",background:color+"22",border:`2px solid ${color}55`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:66,boxShadow:`0 0 60px ${color}35` }}>
      {emoji}
    </div>
  );
}

export default function FusionModal({ fusion, onClose }: { fusion:Fusion|null; onClose:()=>void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = fusion ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [fusion]);

  if (!fusion) return null;
  const typeColor = TYPE_COLOR[fusion.fusion_type] ?? "#a78bfa";
  const fallback  = FUSION_EMOJI[fusion.name] ?? "💎";

  return (
    <>
      <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes slideUp{from{opacity:0;transform:translateY(28px) scale(0.96)}to{opacity:1;transform:none}}`}</style>
      <div onClick={onClose} style={{ position:"fixed",inset:0,zIndex:200,background:"rgba(0,0,0,0.88)",backdropFilter:"blur(10px)",WebkitBackdropFilter:"blur(10px)",animation:"fadeIn 0.2s ease" }} />
      <div style={{ position:"fixed",inset:0,zIndex:201,display:"flex",alignItems:"center",justifyContent:"center",padding:20,pointerEvents:"none" }}>
        <div onClick={e=>e.stopPropagation()} style={{
          pointerEvents:"all",display:"flex",width:"100%",maxWidth:1000,maxHeight:"90vh",
          borderRadius:20,overflow:"hidden",
          boxShadow:"0 40px 100px rgba(0,0,0,0.85),0 0 0 1px rgba(255,255,255,0.1)",
          animation:"slideUp 0.25s ease",
          fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",
        }}>

          {/* LEFT — image */}
          <div style={{ flex:"0 0 32%",position:"relative",minHeight:560,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:!fusion.image_url?`radial-gradient(circle at center,${fusion.fusion_color}22 0%,#060310 70%)`:"#060310",overflow:"hidden" }}>
            <button onClick={onClose} style={{ position:"absolute",top:14,left:14,zIndex:10,width:32,height:32,borderRadius:"50%",border:"none",background:"rgba(0,0,0,0.65)",color:"rgba(255,255,255,0.85)",fontSize:16,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}>✕</button>
            <FusionHero url={fusion.image_url} name={fusion.name} color={fusion.fusion_color} />
            <div style={{ position:"absolute",bottom:12,left:0,right:0,zIndex:1,display:"flex",gap:4,flexWrap:"wrap",justifyContent:"center",padding:"0 10px" }}>
              {(fusion.members||[]).map((m,i)=>(
                <span key={i} style={{ fontSize:9,fontWeight:600,padding:"2px 8px",borderRadius:99,background:"rgba(0,0,0,0.6)",color:"rgba(255,255,255,0.75)",border:"1px solid rgba(255,255,255,0.2)" }}>{m}</span>
              ))}
            </div>
          </div>

          {/* RIGHT — info + comments */}
          <div style={{ flex:"0 0 68%",background:"linear-gradient(160deg,#1a0a2e,#0f081e)",borderLeft:"1px solid rgba(255,255,255,0.07)",display:"flex",flexDirection:"column",overflow:"hidden" }}>

            {/* Info */}
            <div style={{ padding:"22px 24px 16px",borderBottom:"1px solid rgba(255,255,255,0.08)",flexShrink:0 }}>
              <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12 }}>
                <div style={{ width:42,height:42,borderRadius:12,background:fusion.fusion_color+"22",border:`1px solid ${fusion.fusion_color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20 }}>{fallback}</div>
                <span style={{ fontSize:10,fontWeight:700,padding:"4px 12px",borderRadius:99,background:typeColor+"1e",color:typeColor,border:`1px solid ${typeColor}3a`,letterSpacing:"0.06em" }}>{fusion.fusion_type}</span>
              </div>
              <h2 style={{ fontWeight:900,fontSize:"clamp(16px,2vw,22px)",color:"#fff",margin:"0 0 3px" }}>{fusion.name}</h2>
              <p style={{ fontSize:12,color:fusion.fusion_color,fontWeight:600,margin:"0 0 8px" }}>{fusion.combination}</p>
              <p style={{ fontSize:12,color:"rgba(255,255,255,0.45)",lineHeight:1.65,margin:"0 0 10px" }}>
                {(fusion.description||"").slice(0,150)}{(fusion.description||"").length>150?"...":""}
              </p>
              <div style={{ display:"flex",flexWrap:"wrap",gap:5 }}>
                {(fusion.abilities||[]).slice(0,4).map((a,i)=>(
                  <span key={i} style={{ fontSize:10,padding:"3px 9px",borderRadius:99,background:fusion.fusion_color+"18",color:fusion.fusion_color,border:`1px solid ${fusion.fusion_color}33` }}>{a}</span>
                ))}
              </div>
            </div>

            {/* Comments */}
            <div style={{ flex:1,display:"flex",flexDirection:"column",overflow:"hidden" }}>
              <CommentSection
                table="fusion_comments"
                foreignKey="fusion_id"
                recordId={fusion.id}
                accentColor={fusion.fusion_color}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}