"use client";
import { useEffect, useState, useCallback, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { Character, Fusion, Episode, Ability } from "@/types/character";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import CharacterCard from "@/components/CharacterCard";
import CharacterModal from "@/components/Charactermodal";
import AbilityCard from "@/components/AbilityCard";
import AbilityModal from "@/components/AbilityModal";
import FusionCard from "@/components/FusionCard";
import FusionModal from "@/components/FusionModal";
import EpisodeRow from "@/components/EpisodeRow";
import EpisodeModal from "@/components/EpisodeModal";

const ABILITIES: Ability[] = [
  { emoji: "🛡️", name: "Bubble Shield", character: "Steven Universe", characterColor: "#e879a0", description: "Generates a pink protective bubble capable of blocking almost any attack. Size scales with emotional state.", image_url: "" },
  { emoji: "👁️", name: "Future Vision", character: "Garnet / Sapphire", characterColor: "#a78bfa", description: "Ability to see all possible futures simultaneously. More accurate for Sapphire, filtered through emotion for Garnet.", image_url: "" },
  { emoji: "🌊", name: "Hydrokinesis", character: "Lapis Lazuli", characterColor: "#38bdf8", description: "Full control over all water, including the Earth's oceans. Can form constructs, wings, and a mirror prison.", image_url: "" },
  { emoji: "💎", name: "Holograms", character: "Pearl", characterColor: "#bae6fd", description: "Projects detailed holograms from her gem, including interactive combat simulations and historical records.", image_url: "" },
  { emoji: "🦎", name: "Shapeshifting", character: "Amethyst / Steven", characterColor: "#c084fc", description: "Full body transformation into any shape, creature, or person. Can hold alternate forms for extended periods.", image_url: "" },
  { emoji: "🧲", name: "Ferrokinesis", character: "Peridot", characterColor: "#4ade80", description: "Telekinetic control over metal objects. Developed after losing her limb enhancers — a true emergent power.", image_url: "" },
];

/* ── Scroll-triggered fade-in hook ── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

/* ── Animated Section Header ── */
function SectionHeader({ tag, title, subtitle, icon }: { tag: string; title: string; subtitle: string; icon?: string }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} style={{
      marginBottom: 40,
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(28px)",
      transition: "opacity 0.6s ease, transform 0.6s ease",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        {icon && <span style={{ fontSize: 20 }}>{icon}</span>}
        <p style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#e879a0", margin: 0, fontFamily: "inherit" }}>
          <span>✦</span> {tag}
        </p>
      </div>
      <h2 style={{ fontWeight: 900, fontSize: "clamp(24px, 4vw, 38px)", color: "#fff", margin: "0 0 10px", lineHeight: 1.2, fontFamily: "inherit" }}>
        {title}
      </h2>
      <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", maxWidth: 500, lineHeight: 1.7, margin: 0, fontFamily: "inherit" }}>
        {subtitle}
      </p>
      <div style={{ marginTop: 16, height: 2, width: 48, borderRadius: 99, background: "linear-gradient(90deg,#e879a0,#7c3aed)", opacity: visible ? 1 : 0, transition: "opacity 0.6s ease 0.3s" }} />
    </div>
  );
}

/* ── Animated Section Wrapper ── */
function AnimSection({ children, id, delay = 0 }: { children: React.ReactNode; id: string; delay?: number }) {
  const { ref, visible } = useReveal();
  return (
    <section id={id} ref={ref} style={{
      marginBottom: 96,
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(40px)",
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
    }}>
      {children}
    </section>
  );
}

function Spinner({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, padding: "48px 0" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <div style={{ width: 22, height: 22, borderRadius: "50%", border: "2.5px solid #e879a0", borderTopColor: "transparent", animation: "spin 0.75s linear infinite" }} />
      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, fontFamily: "inherit" }}>{label}</span>
    </div>
  );
}

function ErrBlock({ msg, retry }: { msg: string; retry: () => void }) {
  return (
    <div style={{ padding: "14px 18px", borderRadius: 12, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.28)", color: "#fca5a5", fontSize: 13, display: "flex", alignItems: "center", gap: 12, fontFamily: "inherit" }}>
      ⚠️ {msg}
      <button onClick={retry} style={{ marginLeft: "auto", padding: "4px 14px", borderRadius: 8, border: "1px solid rgba(239,68,68,0.35)", background: "transparent", color: "#fca5a5", fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>Retry</button>
    </div>
  );
}

export default function Page() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [fusions,    setFusions]    = useState<Fusion[]>([]);
  const [episodes,   setEpisodes]   = useState<Episode[]>([]);
  const [lcChars, setLcChars] = useState(true);
  const [lcFus,   setLcFus]   = useState(true);
  const [lcEps,   setLcEps]   = useState(true);
  const [errChars, setErrChars] = useState<string | null>(null);
  const [errFus,   setErrFus]   = useState<string | null>(null);
  const [errEps,   setErrEps]   = useState<string | null>(null);

  const [selChar,    setSelChar]    = useState<Character | null>(null);
  const [selAbility, setSelAbility] = useState<Ability | null>(null);
  const [selFusion,  setSelFusion]  = useState<Fusion | null>(null);
  const [selEpisode, setSelEpisode] = useState<Episode | null>(null);

  const fetchChars = useCallback(async () => {
    setLcChars(true); setErrChars(null);
    const { data, error } = await supabase.from("characters").select("*").order("created_at", { ascending: true });
    if (error) setErrChars(error.message); else setCharacters(data ?? []);
    setLcChars(false);
  }, []);

  const fetchFus = useCallback(async () => {
    setLcFus(true); setErrFus(null);
    const { data, error } = await supabase.from("fusions").select("*").order("sort_order", { ascending: true });
    if (error) setErrFus(error.message); else setFusions(data ?? []);
    setLcFus(false);
  }, []);

  const fetchEps = useCallback(async () => {
    setLcEps(true); setErrEps(null);
    const { data, error } = await supabase.from("episodes").select("*").order("sort_order", { ascending: true });
    if (error) setErrEps(error.message); else setEpisodes(data ?? []);
    setLcEps(false);
  }, []);

  useEffect(() => { fetchChars(); fetchFus(); fetchEps(); }, [fetchChars, fetchFus, fetchEps]);

  /* Realtime subscriptions */
  useEffect(() => {
    const ch = supabase.channel("rt-chars")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "characters" }, (p) => setCharacters(prev => [...prev, p.new as Character]))
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "characters" }, (p) => {
        setCharacters(prev => prev.map(c => c.id === (p.new as Character).id ? p.new as Character : c));
        setSelChar(cur => cur?.id === (p.new as Character).id ? p.new as Character : cur);
      })
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "characters" }, (p) => {
        setCharacters(prev => prev.filter(c => c.id !== (p.old as Character).id));
        setSelChar(cur => cur?.id === (p.old as Character).id ? null : cur);
      }).subscribe();
    return () => { supabase.removeChannel(ch); };
  }, []);

  useEffect(() => {
    const ch = supabase.channel("rt-fus")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "fusions" }, (p) => setFusions(prev => [...prev, p.new as Fusion].sort((a, b) => a.sort_order - b.sort_order)))
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "fusions" }, (p) => setFusions(prev => prev.map(f => f.id === (p.new as Fusion).id ? p.new as Fusion : f)))
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "fusions" }, (p) => setFusions(prev => prev.filter(f => f.id !== (p.old as Fusion).id)))
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, []);

  useEffect(() => {
    const ch = supabase.channel("rt-eps")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "episodes" }, (p) => setEpisodes(prev => [...prev, p.new as Episode].sort((a, b) => a.sort_order - b.sort_order)))
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "episodes" }, (p) => setEpisodes(prev => prev.map(e => e.id === (p.new as Episode).id ? p.new as Episode : e)))
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "episodes" }, (p) => setEpisodes(prev => prev.filter(e => e.id !== (p.old as Episode).id)))
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#0f081e", color: "#fff", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <Navbar />
      <HeroSection />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

        {/* ── Characters ── */}
        <AnimSection id="characters">
          <SectionHeader
            icon="🎵"
            tag="Meet the Cast"
            title="Characters & Their Playlists"
            subtitle="ແຕ່ລະໂຕລະຄອນມີ playlist ຂອງຕົນເອງ — click ທີ່ card ເພື່ອ explore ໂຕລະຄອນ ແລະ ຟັງ songs ທີ່ຕ້ອງໄດ້ຟັງ!"
          />
          {lcChars && <Spinner label="Loading Characters..." />}
          {errChars && !lcChars && <ErrBlock msg={errChars} retry={fetchChars} />}
          {!lcChars && !errChars && characters.length === 0 && <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>ຍັງບໍ່ມີຂໍ້ມູນ</p>}
          {!lcChars && characters.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
              {characters.map(c => <CharacterCard key={c.id} character={c} onClick={setSelChar} />)}
            </div>
          )}
        </AnimSection>

        {/* ── Gem Powers ── */}
        <AnimSection id="powers" delay={100}>
          <SectionHeader
            icon="✨"
            tag="Powers"
            title="Gem Powers & Abilities"
            subtitle="ທຸກ Gem ມີ power ທີ່ unique ຕໍ່ gem type ແລະ emotional state ຂອງຕົນ — ສຳຫຼວດ ability ຂອງ Crystal Gems."
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {ABILITIES.map(a => <AbilityCard key={a.name} ability={a} onClick={setSelAbility} />)}
          </div>
        </AnimSection>

        {/* ── Fusions ── */}
        <AnimSection id="fusions" delay={150}>
          <SectionHeader
            icon="💞"
            tag="Combinations"
            title="Fusion Gallery"
            subtitle="ເມື່ອ Gems dance ຮ່ວມກັນດ້ວຍ harmony, ພວກເຂົາ fuse ເປັນ being ໃໝ່ທີ່ stronger ກວ່າເກົ່າ — explore fusions ທຸກໂຕ."
          />
          {lcFus && <Spinner label="Loading Fusions..." />}
          {errFus && !lcFus && <ErrBlock msg={errFus} retry={fetchFus} />}
          {!lcFus && !errFus && fusions.length === 0 && <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>ຍັງບໍ່ມີຂໍ້ມູນ</p>}
          {!lcFus && fusions.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
              {fusions.map(f => <FusionCard key={f.id} fusion={f} onClick={setSelFusion} />)}
            </div>
          )}
        </AnimSection>

        {/* ── Episodes ── */}
        <AnimSection id="episodes" delay={200}>
          <SectionHeader
            icon="🎬"
            tag="Must-Watch"
            title="Essential Episodes"
            subtitle="Episodes ທີ່ຕ້ອງໄດ້ເບິ່ງ — ຈາກ arc starters ຮອດ series finales ທີ່ will make you cry and sing along."
          />
          {lcEps && <Spinner label="Loading Episodes..." />}
          {errEps && !lcEps && <ErrBlock msg={errEps} retry={fetchEps} />}
          {!lcEps && !errEps && episodes.length === 0 && <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>ຍັງບໍ່ມີຂໍ້ມູນ</p>}
          {!lcEps && episodes.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {episodes.map(e => <EpisodeRow key={e.id} episode={e} onClick={setSelEpisode} />)}
            </div>
          )}
        </AnimSection>

      </div>

      <Footer />

      <CharacterModal character={selChar}    onClose={() => setSelChar(null)} />
      <AbilityModal   ability={selAbility}   onClose={() => setSelAbility(null)} />
      <FusionModal    fusion={selFusion}      onClose={() => setSelFusion(null)} />
      <EpisodeModal   episode={selEpisode}    onClose={() => setSelEpisode(null)} />
    </div>
  );
}