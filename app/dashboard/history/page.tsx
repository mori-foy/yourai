"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

const HISTORY = [
  {
    id: 1, date: "2026/05/24", category: "キャリア", title: "転職のタイミングについて", satisfied: true,
    question: "現在の会社に3年いますが、成長が止まった気がします。転職すべきか、もう少し残るべきか迷っています。",
    answer: "キャリアの意思決定は、長期的な方向性と短期的な実利のバランスが重要です。3年という経験を持つあなたなら、次のステージへの準備が整っている可能性が高いです。",
    philosophy: "あなたは「後悔のない選択を積み重ねること」を大切にしています。10年後の自分が今日の決断を誇れるかどうかが核心的な基準になるはずです。",
    followed: true,
  },
  {
    id: 2, date: "2026/05/22", category: "人間関係", title: "上司との距離感の取り方", satisfied: true,
    question: "直属の上司とウマが合わず、ストレスが溜まっています。どう対処すればいいか分からない状態です。",
    answer: "人間関係の問題は、相手を変えようとすることより、自分がどうあるべきかに集中する方が解決に近づきます。相手の行動の背景にある動機を理解しようとすることから始めてみてください。",
    philosophy: "あなたは論理と感情のバランスを大切にします。感情的な反応を一度置いて、客観的な視点で状況を見ることがあなたの判断スタイルに合っています。",
    followed: true,
  },
  {
    id: 3, date: "2026/05/20", category: "お金", title: "副業を始めるべきかどうか", satisfied: false,
    question: "会社員をしながら副業を始めることを考えています。リスクと機会のバランスをどう考えるべきですか？",
    answer: "お金の判断は感情に左右されがちですが、リスクを具体的な数字で捉えることが重要です。副業の場合、最初の3ヶ月は収入ゼロを想定してプランを立てると現実的です。",
    philosophy: "あなたは安定と挑戦のバランスを重んじる方です。リスクを数値化し、許容できる範囲内での挑戦を選ぶことが、あなたの哲学と整合しています。",
    followed: false,
  },
  {
    id: 4, date: "2026/05/17", category: "ライフスタイル", title: "朝型生活への移行について", satisfied: true,
    question: "朝5時起きの習慣をつけたいと思っています。3ヶ月試しましたが続きません。どうすればいいでしょうか？",
    answer: "習慣形成には「意志力」より「環境設計」が効果的です。就寝時間を固定し、起床時のご褒美を設定する小さな変化から始めることをお勧めします。",
    philosophy: "あなたは「継続」よりも「変化」を選ぶ傾向がありますが、習慣は継続によって生まれます。この矛盾を解決するには、小さな成功体験を積み重ねるアプローチが合っています。",
    followed: true,
  },
  {
    id: 5, date: "2026/05/14", category: "キャリア", title: "スキルアップの優先順位", satisfied: true,
    question: "プログラミングとビジネス思考、どちらを優先して学ぶべきでしょうか。時間が限られています。",
    answer: "どちらを学ぶかよりも、「何のために学ぶか」を明確にすることが先決です。目指すキャリアの方向性によって、優先すべきスキルは変わります。",
    philosophy: "あなたは「将来」への意識が高い方です。3〜5年後のビジョンから逆算して、今何を学ぶべきかを決めることがあなたの判断スタイルと一致しています。",
    followed: true,
  },
];

const CATEGORIES = ["すべて", "キャリア", "人間関係", "お金", "健康", "ライフスタイル", "その他"];
const CATEGORY_COLORS: Record<string, string> = {
  キャリア: "#4a7c59",
  人間関係: "#5a4a7c",
  お金: "#7c6a4a",
  健康: "#4a6a7c",
  ライフスタイル: "#6a7c4a",
  その他: "#5a5a5a",
};

type Filter = "all" | "followed" | "not-followed";

export default function HistoryPage() {
  const [activeCategory, setActiveCategory] = useState("すべて");
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [openId, setOpenId] = useState<number | null>(null);

  const filtered = HISTORY.filter(h => {
    const catOk = activeCategory === "すべて" || h.category === activeCategory;
    const filterOk = activeFilter === "all" || (activeFilter === "followed" ? h.followed : !h.followed);
    return catOk && filterOk;
  });

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay },
  });

  return (
    <div style={{ padding: "48px 56px", maxWidth: "900px" }}>
      <motion.div {...fadeUp(0)} style={{ marginBottom: "40px" }}>
        <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
          letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "12px" }}>
          Consultation History
        </p>
        <h1 style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "clamp(36px,4vw,56px)",
          fontWeight: 300, color: "var(--cream)", lineHeight: 1.2 }}>
          相談の<em style={{ fontStyle: "italic", color: "var(--gold)" }}>記録</em>
        </h1>
      </motion.div>

      {/* Filters */}
      <motion.div {...fadeUp(0.1)} style={{ marginBottom: "32px", display: "flex",
        flexDirection: "column", gap: "16px" }}>
        {/* Category filter */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setActiveCategory(c)}
              style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                letterSpacing: "0.1em", textTransform: "uppercase", padding: "6px 14px",
                cursor: "none", transition: "all 0.2s",
                background: activeCategory === c ? "var(--gold)" : "transparent",
                color: activeCategory === c ? "var(--black)" : "var(--muted)",
                border: activeCategory === c ? "1px solid var(--gold)" : "1px solid var(--dim)" }}>
              {c}
            </button>
          ))}
        </div>

        {/* AI follow filter */}
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
            letterSpacing: "0.15em", color: "var(--muted)", textTransform: "uppercase" }}>
            フィルター:
          </span>
          {([["all", "すべて"], ["followed", "AIに従った"], ["not-followed", "従わなかった"]] as [Filter, string][]).map(([v, label]) => (
            <button key={v} onClick={() => setActiveFilter(v)}
              style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                letterSpacing: "0.1em", textTransform: "uppercase", padding: "5px 14px",
                cursor: "none", transition: "all 0.2s",
                background: activeFilter === v ? "rgba(200,169,110,0.15)" : "transparent",
                color: activeFilter === v ? "var(--gold)" : "var(--muted)",
                border: activeFilter === v ? "1px solid var(--gold-dim)" : "1px solid var(--dim)" }}>
              {label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div {...fadeUp(0.15)} style={{ display: "flex", gap: "1px", background: "var(--dim)",
        marginBottom: "32px" }}>
        {[
          { label: "総相談数", value: HISTORY.length },
          { label: "納得した", value: HISTORY.filter(h => h.satisfied).length },
          { label: "AIに従った", value: HISTORY.filter(h => h.followed).length },
          { label: "従わなかった", value: HISTORY.filter(h => !h.followed).length },
        ].map(stat => (
          <div key={stat.label} style={{ flex: 1, background: "var(--off-black)", padding: "20px 24px" }}>
            <div style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "36px",
              fontWeight: 300, color: "var(--cream)", lineHeight: 1 }}>
              {stat.value}
            </div>
            <div style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
              letterSpacing: "0.15em", color: "var(--muted)", textTransform: "uppercase", marginTop: "6px" }}>
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--dim)" }}>
        {filtered.map((item, i) => (
          <motion.div key={item.id} {...fadeUp(0.2 + i * 0.03)}>
            {/* Row */}
            <div style={{ background: "var(--off-black)" }}>
              <button onClick={() => setOpenId(openId === item.id ? null : item.id)}
                style={{ width: "100%", background: "none", border: "none", cursor: "none",
                  padding: "20px 24px", display: "flex", alignItems: "center", gap: "16px",
                  textAlign: "left", transition: "background 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.02)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", flexShrink: 0,
                  background: CATEGORY_COLORS[item.category] || "var(--muted)" }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "15px",
                    color: "var(--cream)", marginBottom: "4px" }}>{item.title}</p>
                  <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                    color: "var(--muted)", letterSpacing: "0.1em" }}>
                    {item.date} · {item.category}
                  </p>
                </div>
                <div style={{ display: "flex", gap: "10px", alignItems: "center", flexShrink: 0 }}>
                  <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                    letterSpacing: "0.1em", textTransform: "uppercase",
                    color: item.satisfied ? "var(--gold)" : "var(--muted)",
                    border: `1px solid ${item.satisfied ? "var(--gold-dim)" : "var(--dim)"}`,
                    padding: "3px 10px" }}>
                    {item.satisfied ? "納得" : "再検討"}
                  </span>
                  <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                    letterSpacing: "0.1em", textTransform: "uppercase",
                    color: item.followed ? "var(--light)" : "var(--muted)",
                    border: `1px solid ${item.followed ? "var(--dim)" : "var(--dim)"}`,
                    padding: "3px 10px", background: item.followed ? "transparent" : "transparent" }}>
                    {item.followed ? "AIに従った" : "従わなかった"}
                  </span>
                  {openId === item.id
                    ? <ChevronUp size={14} color="var(--muted)" />
                    : <ChevronDown size={14} color="var(--muted)" />}
                </div>
              </button>

              {/* Detail */}
              <AnimatePresence>
                {openId === item.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}
                    style={{ overflow: "hidden" }}>
                    <div style={{ padding: "0 24px 24px", borderTop: "1px solid var(--dim)" }}>
                      <div style={{ paddingTop: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
                        {/* Question */}
                        <div>
                          <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                            letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase",
                            marginBottom: "8px" }}>相談内容</p>
                          <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "14px",
                            lineHeight: 1.9, color: "var(--silver)" }}>{item.question}</p>
                        </div>

                        {/* Answer */}
                        <div>
                          <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                            letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase",
                            marginBottom: "8px" }}>AIの回答</p>
                          <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "14px",
                            lineHeight: 1.9, color: "var(--silver)" }}>{item.answer}</p>
                        </div>

                        {/* Philosophy */}
                        <div style={{ borderLeft: "2px solid var(--gold)", padding: "12px 16px",
                          background: "rgba(200,169,110,0.04)" }}>
                          <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                            letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase",
                            marginBottom: "8px" }}>あなたの哲学に基づくと:</p>
                          <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "14px",
                            lineHeight: 1.9, color: "var(--silver)" }}>{item.philosophy}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "80px 0" }}>
          <p style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "22px",
            color: "var(--muted)" }}>該当する記録がありません。</p>
        </div>
      )}
    </div>
  );
}
