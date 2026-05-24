"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";

const RADAR_DATA = [
  { axis: "安定", value: 70 },
  { axis: "論理", value: 80 },
  { axis: "個人", value: 60 },
  { axis: "将来", value: 75 },
  { axis: "自己満足", value: 65 },
  { axis: "丁寧さ", value: 55 },
  { axis: "自由", value: 70 },
];

const PHILOSOPHY_CARDS = [
  {
    title: "譲れないこと",
    content: "自分の判断基準を他者に委ねないこと。どんな状況でも、最終的な意思決定は自分の価値観に基づいて行う。",
    icon: "◈",
  },
  {
    title: "判断スタイル",
    content: "感情と論理のバランスを意識しながら、「10年後の自分が後悔しないか」を基準に決断する。",
    icon: "◎",
  },
  {
    title: "重視する軸",
    content: "論理 > 直感、将来 > 今、自己満足 > 評価。この順序で優先度を設定しながら行動する。",
    icon: "◇",
  },
];

const VALUE_AXES = [
  { left: "安定", right: "挑戦", value: 0.7 },
  { left: "論理", right: "直感", value: 0.8 },
  { left: "個人", right: "集団", value: 0.6 },
  { left: "今", right: "将来", value: 0.25 },
  { left: "評価", right: "自己満足", value: 0.35 },
];

export default function PhilosophyPage() {
  const router = useRouter();

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay },
  });

  return (
    <div style={{ padding: "48px 56px", maxWidth: "960px" }}>
      <motion.div {...fadeUp(0)} style={{ marginBottom: "48px" }}>
        <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
          letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "12px" }}>
          My Philosophy
        </p>
        <h1 style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "clamp(36px,4vw,56px)",
          fontWeight: 300, color: "var(--cream)", lineHeight: 1.2 }}>
          マイ<em style={{ fontStyle: "italic", color: "var(--gold)" }}>哲学</em>
        </h1>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", marginBottom: "48px" }}>
        {/* Radar chart */}
        <motion.div {...fadeUp(0.1)} style={{ padding: "32px", border: "1px solid var(--dim)",
          background: "var(--off-black)" }}>
          <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
            letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "24px" }}>
            価値観マップ
          </p>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={RADAR_DATA}>
              <PolarGrid stroke="var(--dim)" />
              <PolarAngleAxis dataKey="axis" tick={{ fill: "var(--muted)", fontSize: 11,
                fontFamily: "var(--font-space)", letterSpacing: "0.1em" }} />
              <Radar dataKey="value" stroke="var(--gold)" fill="rgba(200,169,110,0.15)"
                strokeWidth={1.5} dot={{ fill: "var(--gold)", r: 3 }} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Axis map */}
        <motion.div {...fadeUp(0.15)} style={{ padding: "32px", border: "1px solid var(--dim)",
          background: "var(--off-black)", display: "flex", flexDirection: "column", gap: "24px" }}>
          <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
            letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase" }}>
            判断軸
          </p>
          {VALUE_AXES.map((a, i) => (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "16px",
                  color: a.value <= 0.5 ? "var(--cream)" : "var(--muted)" }}>{a.left}</span>
                <span style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "16px",
                  color: a.value > 0.5 ? "var(--cream)" : "var(--muted)" }}>{a.right}</span>
              </div>
              <div style={{ height: "4px", background: "var(--dim)", borderRadius: "2px", position: "relative" }}>
                <div style={{ position: "absolute", left: 0, top: 0, bottom: 0,
                  width: `${a.value * 100}%`, background: "var(--gold)", borderRadius: "2px" }} />
                <div style={{ position: "absolute", top: "-4px",
                  left: `calc(${a.value * 100}% - 6px)`,
                  width: "12px", height: "12px", borderRadius: "50%",
                  background: "var(--gold)", border: "2px solid var(--black)" }} />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Philosophy cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1px",
        background: "var(--dim)", marginBottom: "40px" }}>
        {PHILOSOPHY_CARDS.map((card, i) => (
          <motion.div key={card.title} {...fadeUp(0.2 + i * 0.05)}
            style={{ background: "var(--off-black)", padding: "32px 28px" }}>
            <div style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "32px",
              color: "rgba(200,169,110,0.3)", marginBottom: "16px" }}>
              {card.icon}
            </div>
            <h3 style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "20px",
              fontWeight: 400, color: "var(--cream)", marginBottom: "12px" }}>
              {card.title}
            </h3>
            <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "13px",
              lineHeight: 1.9, color: "var(--silver)" }}>
              {card.content}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Update button */}
      <motion.div {...fadeUp(0.35)} style={{ display: "flex", gap: "16px" }}>
        <button onClick={() => router.push("/onboarding")}
          style={{ fontFamily: "var(--font-space),monospace", fontSize: "11px",
            letterSpacing: "0.15em", textTransform: "uppercase", background: "transparent",
            color: "var(--gold)", border: "1px solid var(--gold-dim)", padding: "14px 32px",
            cursor: "none", transition: "all 0.3s" }}
          onMouseEnter={e => { e.currentTarget.style.background="rgba(200,169,110,0.1)"; }}
          onMouseLeave={e => { e.currentTarget.style.background="transparent"; }}>
          哲学を更新する →
        </button>
      </motion.div>
    </div>
  );
}
