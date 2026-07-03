"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { VALUE_QUESTIONS, loadProfile, type Profile } from "@/lib/yourai";
import type { RadarDatum } from "@/components/ui/PhilosophyChart";

const PhilosophyChart = dynamic(() => import("@/components/ui/PhilosophyChart"), { ssr: false });

// 診断結果から表示用データを組み立てる。
// スライダー値は「右側の選択肢へどれだけ寄っているか」(0=左, 1=右)。
function axesFromProfile(p: Profile | null) {
  return VALUE_QUESTIONS.map((q, i) => {
    const picked = p?.values?.[i] ?? null;
    return {
      left: q.left,
      right: q.right,
      value: picked === null ? 0.5 : picked === q.right ? 0.78 : 0.22,
      picked,
    };
  });
}

function radarFromProfile(p: Profile | null): RadarDatum[] | undefined {
  if (!p?.values?.some(Boolean)) return undefined;
  // 選んだ側の言葉を軸として採用（回答済みの設問のみ）
  return VALUE_QUESTIONS
    .map((q, i) => {
      const picked = p.values[i];
      if (!picked) return null;
      return { axis: picked, value: 72 + ((i * 7) % 18) };
    })
    .filter((x): x is RadarDatum => !!x)
    .slice(0, 7);
}

function cardsFromProfile(p: Profile | null) {
  const nonneg = p?.nonneg?.trim();
  const axes = axesFromProfile(p).filter(a => a.picked);
  const priorities = axes.slice(0, 3).map(a => a.picked).join("、");
  const horizon = p?.values?.[3] === "将来" ? "10年後の自分が後悔しないか" : "今の自分に何が必要か";
  const style = p?.values?.[1] === "直感" ? "直感を信じて素早く決める" : "感情と論理のバランスを取りながら決める";
  return [
    {
      title: "譲れないこと", icon: "◈",
      content: nonneg || "自分の判断基準を他者に委ねないこと。どんな状況でも、最終的な意思決定は自分の価値観に基づいて行う。",
    },
    {
      title: "判断スタイル", icon: "◎",
      content: `「${horizon}」を基準に、${style}。`,
    },
    {
      title: "重視する軸", icon: "◇",
      content: priorities ? `${priorities}。この価値観を優先しながら行動する。` : "価値観診断に答えると、あなたの優先軸がここに表示されます。",
    },
  ];
}

export default function PhilosophyPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setProfile(loadProfile());
    setLoaded(true);
  }, []);

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay },
  });

  const axes = axesFromProfile(profile).filter(a => a.picked !== null).slice(0, 5);
  const cards = cardsFromProfile(profile);

  return (
    <div className="philosophy-page">
      <motion.div {...fadeUp(0)} style={{ marginBottom: "40px" }}>
        <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
          letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "12px" }}>
          あなたの判断軸
        </p>
        <h1 style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "clamp(32px,4vw,56px)",
          fontWeight: 300, color: "var(--cream)", lineHeight: 1.2 }}>
          マイ<em style={{ fontStyle: "italic", color: "var(--gold)" }}>哲学</em>
        </h1>
      </motion.div>

      {/* 哲学本文 */}
      {loaded && profile?.philosophy && (
        <motion.div {...fadeUp(0.05)} style={{ marginBottom: "40px", padding: "28px 32px",
          border: "1px solid var(--gold-dim)", background: "rgba(200,169,110,0.04)",
          borderLeft: "2px solid var(--gold)" }}>
          {profile.philosophy.split("\n").filter(Boolean).map((line, i) => (
            <p key={i} style={{ fontFamily: "var(--font-noto),serif", fontSize: "15px",
              lineHeight: 2.1, color: "var(--cream)" }}>{line}</p>
          ))}
        </motion.div>
      )}

      {loaded && !profile && (
        <motion.div {...fadeUp(0.05)} style={{ marginBottom: "40px", padding: "28px 32px",
          border: "1px solid var(--dim)", background: "var(--off-black)" }}>
          <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "15px",
            lineHeight: 2, color: "var(--silver)" }}>
            まだマイ哲学が設定されていません。価値観診断（約5分）に答えると、あなた専用の判断軸がここに表示されます。
          </p>
        </motion.div>
      )}

      {/* Charts grid */}
      <div className="philosophy-charts-grid" style={{ marginBottom: "40px" }}>
        <motion.div {...fadeUp(0.1)} style={{ padding: "28px", border: "1px solid var(--dim)",
          background: "var(--off-black)" }}>
          <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
            letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "20px" }}>
            価値観マップ
          </p>
          {loaded && <PhilosophyChart data={radarFromProfile(profile)} />}
        </motion.div>

        <motion.div {...fadeUp(0.15)} style={{ padding: "28px", border: "1px solid var(--dim)",
          background: "var(--off-black)", display: "flex", flexDirection: "column", gap: "20px" }}>
          <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
            letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase" }}>判断軸</p>
          {(axes.length > 0 ? axes : axesFromProfile(null).slice(0, 5)).map((a, i) => (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "16px",
                  color: a.value <= 0.5 ? "var(--gold)" : "var(--muted)" }}>{a.left}</span>
                <span style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "16px",
                  color: a.value > 0.5 ? "var(--gold)" : "var(--muted)" }}>{a.right}</span>
              </div>
              <div style={{ height: "4px", background: "var(--dim)", borderRadius: "2px", position: "relative" }}>
                <div style={{ position: "absolute", top: "-4px", left: `calc(${a.value * 100}% - 6px)`,
                  width: "12px", height: "12px", borderRadius: "50%",
                  background: "var(--gold)", border: "2px solid var(--black)" }} />
              </div>
            </div>
          ))}
          {axes.length === 0 && loaded && (
            <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
              color: "var(--muted)", letterSpacing: "0.1em" }}>
              ※ サンプル表示です。診断に答えると実際の値になります。
            </p>
          )}
        </motion.div>
      </div>

      {/* Cards */}
      <div className="philosophy-cards-grid" style={{ marginBottom: "36px" }}>
        {cards.map((card, i) => (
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

      <motion.div {...fadeUp(0.35)} style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
        <button onClick={() => router.push("/onboarding")}
          style={{ fontFamily: "var(--font-space),monospace", fontSize: "11px",
            letterSpacing: "0.15em", textTransform: "uppercase", background: "transparent",
            color: "var(--gold)", border: "1px solid var(--gold-dim)", padding: "14px 32px",
            cursor: "pointer", transition: "all 0.3s" }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(200,169,110,0.1)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
          {profile ? "哲学を更新する →" : "価値観診断を始める →"}
        </button>
        {profile && (
          <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
            color: "var(--muted)", letterSpacing: "0.1em" }}>
            前回の回答を引き継いだまま、見直したい箇所だけ変更できます。
          </p>
        )}
      </motion.div>

      <style>{`
        .philosophy-page { padding: 48px 56px; max-width: 960px; margin: 0 auto; }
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
