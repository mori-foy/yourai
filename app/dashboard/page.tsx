"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { MessageSquare, ChevronRight } from "lucide-react";

const PHILOSOPHY_SUMMARY = [
  "安定と挑戦のバランスを重んじ、論理的な判断を好む。",
  "意思決定の際は「今の自分に何が必要か」を軸に考える。",
  "後悔のない選択を積み重ねることを何より大切にしている。",
];

const TODAY_QUESTION = "「10年後の自分が誇れる選択」とはどんなものか？今日の決断に当てはめてみてください。";

const RECENT_CONSULTATIONS = [
  { id: 1, date: "2026/05/24", category: "キャリア", title: "転職のタイミングについて", satisfied: true },
  { id: 2, date: "2026/05/22", category: "人間関係", title: "上司との距離感の取り方", satisfied: true },
  { id: 3, date: "2026/05/20", category: "お金", title: "副業を始めるべきかどうか", satisfied: false },
];

const CATEGORY_COLORS: Record<string, string> = {
  キャリア: "#4a7c59",
  人間関係: "#5a4a7c",
  お金: "#7c6a4a",
  健康: "#4a6a7c",
  その他: "#5a5a5a",
};

export default function DashboardHome() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "おはよう" : hour < 18 ? "こんにちは" : "こんばんは";

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay },
  });

  return (
    <div style={{ padding: "48px 56px", maxWidth: "900px" }}>
      {/* Greeting */}
      <motion.div {...fadeUp(0)} style={{ marginBottom: "48px" }}>
        <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
          letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "12px" }}>
          {new Date().toLocaleDateString("ja-JP", { year: "numeric", month: "long", day: "numeric" })}
        </p>
        <h1 style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "clamp(36px,4vw,56px)",
          fontWeight: 300, color: "var(--cream)", lineHeight: 1.2 }}>
          {greeting}、<em style={{ fontStyle: "italic", color: "var(--gold)" }}>田中</em>さん。
        </h1>
      </motion.div>

      {/* Philosophy card */}
      <motion.div {...fadeUp(0.1)} style={{ marginBottom: "32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
            letterSpacing: "0.25em", color: "var(--gold)", textTransform: "uppercase" }}>
            マイ哲学
          </p>
          <Link href="/dashboard/philosophy" style={{ textDecoration: "none",
            fontFamily: "var(--font-space),monospace", fontSize: "10px",
            letterSpacing: "0.15em", color: "var(--muted)", textTransform: "uppercase",
            display: "flex", alignItems: "center", gap: "4px" }}>
            詳細を見る <ChevronRight size={12} />
          </Link>
        </div>
        <div style={{ padding: "32px", border: "1px solid var(--dim)", background: "var(--off-black)",
          borderLeft: "2px solid var(--gold)" }}>
          {PHILOSOPHY_SUMMARY.map((line, i) => (
            <p key={i} style={{ fontFamily: "var(--font-noto),serif", fontSize: "15px",
              lineHeight: 2, color: "var(--light)", marginBottom: i < 2 ? "8px" : 0 }}>
              {line}
            </p>
          ))}
        </div>
      </motion.div>

      {/* Today's question */}
      <motion.div {...fadeUp(0.2)} style={{ marginBottom: "40px" }}>
        <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
          letterSpacing: "0.25em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "16px" }}>
          今日の問い
        </p>
        <div style={{ padding: "32px", background: "linear-gradient(135deg,rgba(200,169,110,0.08),rgba(200,169,110,0.02))",
          border: "1px solid var(--gold-dim)" }}>
          <p style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "22px",
            fontStyle: "italic", color: "var(--cream)", lineHeight: 1.7 }}>
            {TODAY_QUESTION}
          </p>
          <div style={{ marginTop: "24px" }}>
            <Link href="/dashboard/consult" style={{ textDecoration: "none",
              fontFamily: "var(--font-space),monospace", fontSize: "10px",
              letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase",
              display: "inline-flex", alignItems: "center", gap: "8px" }}>
              <MessageSquare size={12} /> AIに相談する
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Recent consultations */}
      <motion.div {...fadeUp(0.3)}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
            letterSpacing: "0.25em", color: "var(--muted)", textTransform: "uppercase" }}>
            最近の相談
          </p>
          <Link href="/dashboard/history" style={{ textDecoration: "none",
            fontFamily: "var(--font-space),monospace", fontSize: "10px",
            letterSpacing: "0.15em", color: "var(--muted)", textTransform: "uppercase",
            display: "flex", alignItems: "center", gap: "4px" }}>
            すべて見る <ChevronRight size={12} />
          </Link>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--dim)" }}>
          {RECENT_CONSULTATIONS.map((c) => (
            <Link key={c.id} href="/dashboard/history" style={{ textDecoration: "none" }}>
              <div style={{ background: "var(--off-black)", padding: "20px 24px", display: "flex",
                alignItems: "center", gap: "16px", transition: "background 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
                onMouseLeave={e => (e.currentTarget.style.background = "var(--off-black)")}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", flexShrink: 0,
                  background: CATEGORY_COLORS[c.category] || "var(--muted)" }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "14px",
                    color: "var(--cream)", marginBottom: "4px" }}>{c.title}</p>
                  <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                    color: "var(--muted)", letterSpacing: "0.1em" }}>{c.date} · {c.category}</p>
                </div>
                <div style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  color: c.satisfied ? "var(--gold)" : "var(--muted)",
                  border: `1px solid ${c.satisfied ? "var(--gold-dim)" : "var(--dim)"}`,
                  padding: "4px 10px" }}>
                  {c.satisfied ? "納得" : "再検討"}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
