"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";

const PhilosophyChart = dynamic(() => import("@/components/ui/PhilosophyChart"), { ssr: false });

const PHILOSOPHY_CARDS = [
  { title: "譲れないこと", content: "自分の判断基準を他者に委ねないこと。どんな状況でも、最終的な意思決定は自分の価値観に基づいて行う。", icon: "◈" },
  { title: "判断スタイル", content: "感情と論理のバランスを意識しながら、「10年後の自分が後悔しないか」を基準に決断する。", icon: "◎" },
  { title: "重視する軸", content: "論理 > 直感、将来 > 今、自己満足 > 評価。この順序で優先度を設定しながら行動する。", icon: "◇" },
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
    <div className="philosophy-page">
      <motion.div {...fadeUp(0)} style={{ marginBottom: "40px" }}>
        <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
          letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "12px" }}>
          My Philosophy
        </p>
        <h1 style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "clamp(32px,4vw,56px)",
          fontWeight: 300, color: "var(--cream)", lineHeight: 1.2 }}>
          マイ<em style={{ fontStyle: "italic", color: "var(--gold)" }}>哲学</em>
        </h1>
      </motion.div>

      {/* Charts grid */}
      <div className="philosophy-charts-grid" style={{ marginBottom: "40px" }}>
        <motion.div {...fadeUp(0.1)} style={{ padding: "28px", border: "1px solid var(--dim)",
          background: "var(--off-black)" }}>
          <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
            letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "20px" }}>
            価値観マップ
          </p>
          <PhilosophyChart />
        </motion.div>

        <motion.div {...fadeUp(0.15)} style={{ padding: "28px", border: "1px solid var(--dim)",
          background: "var(--off-black)", display: "flex", flexDirection: "column", gap: "20px" }}>
          <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
            letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase" }}>判断軸</p>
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
                <div style={{ position: "absolute", top: "-4px", left: `calc(${a.value * 100}% - 6px)`,
                  width: "12px", height: "12px", borderRadius: "50%",
                  background: "var(--gold)", border: "2px solid var(--black)" }} />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Cards */}
      <div className="philosophy-cards-grid" style={{ marginBottom: "36px" }}>
        {PHILOSOPHY_CARDS.map((card, i) => (
          <motion.div key={card.title} {...fadeUp(0.2 + i * 0.05)}
            style={{ background: "var(--off-black)", padding: "28px 24px", border: "1px solid var(--dim)" }}>
            <div style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "32px",
              color: "rgba(200,169,110,0.3)", marginBottom: "14px" }}>{card.icon}</div>
            <h3 style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "20px",
              fontWeight: 400, color: "var(--cream)", marginBottom: "10px" }}>{card.title}</h3>
            <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "13px",
              lineHeight: 1.9, color: "var(--silver)" }}>{card.content}</p>
          </motion.div>
        ))}
      </div>

      <motion.div {...fadeUp(0.35)}>
        <button onClick={() => router.push("/onboarding")}
          style={{ fontFamily: "var(--font-space),monospace", fontSize: "11px",
            letterSpacing: "0.15em", textTransform: "uppercase", background: "transparent",
            color: "var(--gold)", border: "1px solid var(--gold-dim)", padding: "14px 32px",
            cursor: "none", transition: "all 0.3s" }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(200,169,110,0.1)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
          哲学を更新する →
        </button>
      </motion.div>

      <style>{`
        .philosophy-page { padding: 48px 56px; max-width: 960px; }
        .philosophy-charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
        .philosophy-cards-grid {
          display: grid; grid-template-columns: repeat(3,1fr);
          gap: 1px; background: var(--dim);
        }
        @media (max-width: 768px) {
          .philosophy-page { padding: 24px 20px; }
          .philosophy-charts-grid { grid-template-columns: 1fr; gap: 16px; }
          .philosophy-cards-grid {
            display: flex; overflow-x: auto;
            scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch;
            background: none; gap: 12px; padding-bottom: 16px;
            margin: 0 -20px; padding-left: 20px; padding-right: 20px;
          }
          .philosophy-cards-grid::-webkit-scrollbar { display: none; }
          .philosophy-cards-grid > div {
            min-width: 78vw !important; flex-shrink: 0;
            scroll-snap-align: start; border: 1px solid var(--dim) !important;
          }
        }
      `}</style>
    </div>
  );
}
