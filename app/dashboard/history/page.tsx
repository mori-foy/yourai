"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  CATEGORIES, CATEGORY_COLORS, SEED_HISTORY,
  loadConsultations, type Consultation,
} from "@/lib/yourai";

const FILTER_TABS = ["すべて", ...CATEGORIES];
type Verdict = "all" | "satisfied" | "reconsider";

export default function HistoryPage() {
  const [history, setHistory] = useState<Consultation[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [activeCategory, setActiveCategory] = useState("すべて");
  const [activeVerdict, setActiveVerdict] = useState<Verdict>("all");
  const [openId, setOpenId] = useState<number | null>(null);

  useEffect(() => {
    // 実際の相談を先頭に、デモ用シードを後ろに並べる
    setHistory([...loadConsultations(), ...SEED_HISTORY]);
    setLoaded(true);
  }, []);

  const filtered = history.filter(h => {
    const catOk = activeCategory === "すべて" || h.category === activeCategory;
    const verdictOk = activeVerdict === "all" || (activeVerdict === "satisfied" ? h.satisfied : !h.satisfied);
    return catOk && verdictOk;
  });

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay },
  });

  return (
    <div className="history-page">
      <motion.div {...fadeUp(0)} style={{ marginBottom: "36px" }}>
        <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
          letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "12px" }}>
          振り返り
        </p>
        <h1 style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "clamp(32px,4vw,56px)",
          fontWeight: 300, color: "var(--cream)", lineHeight: 1.2 }}>
          相談の<em style={{ fontStyle: "italic", color: "var(--gold)" }}>記録</em>
        </h1>
      </motion.div>

      {/* Filters */}
      <motion.div {...fadeUp(0.1)} style={{ marginBottom: "28px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {FILTER_TABS.map(c => (
            <button key={c} onClick={() => setActiveCategory(c)}
              style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                letterSpacing: "0.1em", textTransform: "uppercase", padding: "5px 12px",
                cursor: "pointer", transition: "all 0.2s",
                background: activeCategory === c ? "var(--gold)" : "transparent",
                color: activeCategory === c ? "var(--black)" : "var(--muted)",
                border: activeCategory === c ? "1px solid var(--gold)" : "1px solid var(--dim)" }}>
              {c}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
            letterSpacing: "0.15em", color: "var(--muted)", textTransform: "uppercase" }}>絞り込み:</span>
          {([["all", "すべて"], ["satisfied", "納得した"], ["reconsider", "再検討中"]] as [Verdict, string][]).map(([v, label]) => (
            <button key={v} onClick={() => setActiveVerdict(v)}
              style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                letterSpacing: "0.1em", textTransform: "uppercase", padding: "5px 12px",
                cursor: "pointer", transition: "all 0.2s",
                background: activeVerdict === v ? "rgba(200,169,110,0.15)" : "transparent",
                color: activeVerdict === v ? "var(--gold)" : "var(--muted)",
                border: activeVerdict === v ? "1px solid var(--gold-dim)" : "1px solid var(--dim)" }}>
              {label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div {...fadeUp(0.15)} style={{ marginBottom: "28px" }}>
        <div className="history-stats">
          {[
            { label: "総相談数", value: history.length },
            { label: "納得した", value: history.filter(h => h.satisfied).length },
            { label: "再検討中", value: history.filter(h => !h.satisfied).length },
          ].map(stat => (
            <div key={stat.label} style={{ background: "var(--off-black)", padding: "18px 20px" }}>
              <div style={{ fontFamily: "var(--font-space),monospace", fontSize: "32px",
                fontWeight: 400, color: "var(--cream)", lineHeight: 1 }}>{stat.value}</div>
              <div style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                letterSpacing: "0.15em", color: "var(--muted)", textTransform: "uppercase", marginTop: "6px" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--dim)" }}>
        {filtered.map((item, i) => (
          <motion.div key={item.id} {...fadeUp(0.2 + Math.min(i, 8) * 0.03)}>
            <div style={{ background: "var(--off-black)" }}>
              <button onClick={() => setOpenId(openId === item.id ? null : item.id)}
                aria-expanded={openId === item.id}
                style={{ width: "100%", background: "none", border: "none", cursor: "pointer",
                  padding: "16px 20px", display: "flex", alignItems: "center", gap: "12px",
                  textAlign: "left", transition: "background 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.02)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", flexShrink: 0,
                  background: CATEGORY_COLORS[item.category] || "var(--muted)" }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "14px",
                    color: "var(--cream)", marginBottom: "4px",
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.title}</p>
                  <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                    color: "var(--muted)", letterSpacing: "0.1em" }}>{item.date} · {item.category}</p>
                </div>
                <div className="history-badges">
                  <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                    letterSpacing: "0.1em", textTransform: "uppercase",
                    color: item.satisfied ? "var(--gold)" : "var(--muted)",
                    border: `1px solid ${item.satisfied ? "var(--gold-dim)" : "var(--dim)"}`,
                    padding: "3px 10px", whiteSpace: "nowrap" }}>
                    {item.satisfied ? "納得" : "再検討"}
                  </span>
                  {openId === item.id ? <ChevronUp size={14} color="var(--muted)" /> : <ChevronDown size={14} color="var(--muted)" />}
                </div>
              </button>

              <AnimatePresence>
                {openId === item.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}
                    style={{ overflow: "hidden" }}>
                    <div style={{ padding: "0 20px 20px", borderTop: "1px solid var(--dim)" }}>
                      <div style={{ paddingTop: "18px", display: "flex", flexDirection: "column", gap: "14px" }}>
                        <div>
                          <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                            letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase",
                            marginBottom: "8px" }}>相談内容</p>
                          <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "14px",
                            lineHeight: 1.9, color: "var(--silver)" }}>{item.question}</p>
                        </div>
                        <div>
                          <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                            letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase",
                            marginBottom: "8px" }}>AIの回答</p>
                          <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "14px",
                            lineHeight: 1.9, color: "var(--silver)" }}>{item.answer}</p>
                        </div>
                        {item.philosophy && (
                          <div style={{ borderLeft: "2px solid var(--gold)", padding: "12px 16px",
                            background: "rgba(200,169,110,0.04)" }}>
                            <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                              letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase",
                              marginBottom: "8px" }}>あなたの哲学に基づくと:</p>
                            <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "14px",
                              lineHeight: 1.9, color: "var(--silver)" }}>{item.philosophy}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>

      {loaded && filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <p style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "22px", color: "var(--muted)",
            marginBottom: "20px" }}>
            該当する記録がありません。
          </p>
          <Link href="/dashboard/consult" style={{ fontFamily: "var(--font-space),monospace",
            fontSize: "10px", letterSpacing: "0.15em", color: "var(--gold)", textTransform: "uppercase",
            textDecoration: "none", border: "1px solid var(--gold-dim)", padding: "10px 24px" }}>
            AIに相談する →
          </Link>
        </div>
      )}

      <style>{`
        .history-page { padding: 48px 56px; max-width: 900px; margin: 0 auto; }
        .history-stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 1px; background: var(--dim); }
        .history-badges { display: flex; gap: 8px; align-items: center; flex-shrink: 0; }
        @media (max-width: 768px) {
          .history-page { padding: 24px 20px; }
          .history-badges { gap: 6px; }
        }
      `}</style>
    </div>
  );
}
