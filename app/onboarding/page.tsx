"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const WORRIES = ["キャリア", "人間関係", "お金", "健康", "ライフスタイル", "その他"];
const AGE_GROUPS = ["20代", "30代", "40代", "50代以上"];
const VALUE_QUESTIONS = [
  { left: "安定", right: "挑戦" },
  { left: "論理", right: "直感" },
  { left: "個人", right: "集団" },
  { left: "今", right: "将来" },
  { left: "評価", right: "自己満足" },
  { left: "効率", right: "丁寧さ" },
  { left: "自由", right: "秩序" },
  { left: "行動", right: "思考" },
  { left: "変化", right: "継続" },
  { left: "深さ", right: "広さ" },
];

type StepData = {
  name: string;
  age: string;
  worries: string[];
  values: (string | null)[];
  nonneg: string;
  regret: string;
  philosophy: string;
};

const STEP_LABELS = ["自己紹介", "価値観診断", "深掘り", "哲学サマリー"];

const s = {
  label: { fontFamily: "var(--font-space),monospace", fontSize: "10px", letterSpacing: "0.3em",
    color: "var(--gold)", textTransform: "uppercase" as const, marginBottom: "12px" },
  title: { fontFamily: "var(--font-cormorant),serif", fontSize: "clamp(32px,5vw,56px)",
    fontWeight: 300, color: "var(--cream)", lineHeight: 1.2, marginBottom: "40px" },
  input: { width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid var(--dim)",
    color: "var(--cream)", fontFamily: "var(--font-noto),serif", fontSize: "16px",
    padding: "16px 20px", outline: "none", transition: "border-color 0.3s" },
  btn: { fontFamily: "var(--font-space),monospace", fontSize: "12px", letterSpacing: "0.15em",
    textTransform: "uppercase" as const, background: "var(--gold)", color: "var(--black)",
    border: "none", padding: "16px 48px", cursor: "none", transition: "opacity 0.3s" },
  btnGhost: { fontFamily: "var(--font-space),monospace", fontSize: "11px", letterSpacing: "0.1em",
    textTransform: "uppercase" as const, background: "none", color: "var(--muted)",
    border: "1px solid var(--dim)", padding: "14px 32px", cursor: "none", transition: "color 0.3s,border-color 0.3s" },
};

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<StepData>({
    name: "", age: "", worries: [], values: Array(10).fill(null),
    nonneg: "", regret: "", philosophy: "",
  });
  const [valueStep, setValueStep] = useState(0);
  const [generating, setGenerating] = useState(false);

  const progress = ((step + 1) / 4) * 100;

  const toggleWorry = (w: string) => {
    setData(d => ({
      ...d,
      worries: d.worries.includes(w) ? d.worries.filter(x => x !== w) : [...d.worries, w],
    }));
  };

  const selectValue = (side: string) => {
    const next = [...data.values];
    next[valueStep] = side;
    setData(d => ({ ...d, values: next }));
    if (valueStep < 9) {
      setTimeout(() => setValueStep(v => v + 1), 300);
    } else {
      setTimeout(() => setStep(2), 400);
    }
  };

  const generatePhilosophy = async () => {
    setGenerating(true);
    await new Promise(r => setTimeout(r, 1800));
    const leftCount = data.values.filter((_, i) => data.values[i] === VALUE_QUESTIONS[i]?.left).length;
    const dominant = leftCount >= 5 ? "安定・論理・継続" : "挑戦・直感・変化";
    setData(d => ({
      ...d,
      philosophy: `${d.name}さんは、${dominant}を重んじる哲学を持っています。\n意思決定の際は「今の自分に何が必要か」を軸に、感情と論理のバランスを取りながら判断します。\n何より、自分の基準で動き、後悔のない選択を積み重ねることを大切にしています。`,
    }));
    setGenerating(false);
    setStep(3);
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--black)", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ padding: "24px 40px", borderBottom: "1px solid var(--dim)", display: "flex",
        alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ textDecoration: "none", fontFamily: "var(--font-cormorant),serif",
          fontSize: "20px", fontWeight: 300, letterSpacing: "0.25em", color: "var(--cream)" }}>
          YOUR<span style={{ color: "var(--gold)" }}>AI</span>
        </Link>
        <div className="onboarding-steps">
          {STEP_LABELS.map((label, i) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
                <div style={{ width: "24px", height: "24px", borderRadius: "50%",
                  border: i <= step ? "1px solid var(--gold)" : "1px solid var(--dim)",
                  background: i < step ? "var(--gold)" : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "10px", color: i < step ? "var(--black)" : i === step ? "var(--gold)" : "var(--muted)",
                  fontFamily: "var(--font-space),monospace" }}>
                  {i < step ? "✓" : i + 1}
                </div>
                <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                  color: i === step ? "var(--gold)" : "var(--muted)", letterSpacing: "0.1em",
                  textTransform: "uppercase", whiteSpace: "nowrap" }}>
                  {label}
                </span>
              </div>
              {i < 3 && <div style={{ width: "40px", height: "1px", background: i < step ? "var(--gold-dim)" : "var(--dim)", marginBottom: "14px" }} />}
            </div>
          ))}
        </div>
        <div style={{ width: "80px" }} />
      </div>

      {/* Progress bar */}
      <div style={{ height: "2px", background: "var(--dim)" }}>
        <div style={{ height: "100%", background: "var(--gold)", width: `${progress}%`, transition: "width 0.6s cubic-bezier(.16,1,.3,1)" }} />
      </div>

      {/* Content */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 24px" }}>
        <AnimatePresence mode="wait">
          {/* Step 1: Profile */}
          {step === 0 && (
            <motion.div key="step1" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.4 }}
              style={{ maxWidth: "560px", width: "100%" }}>
              <p style={s.label}>Step 01</p>
              <h2 style={s.title}>まず、あなたのことを<br />教えてください。</h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div>
                  <label style={{ display: "block", fontFamily: "var(--font-space),monospace", fontSize: "10px",
                    letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase", marginBottom: "10px" }}>
                    名前（ニックネーム可）
                  </label>
                  <input value={data.name} onChange={e => setData(d => ({ ...d, name: e.target.value }))}
                    placeholder="例：田中太郎" style={s.input}
                    onFocus={e => (e.target.style.borderColor = "var(--gold-dim)")}
                    onBlur={e => (e.target.style.borderColor = "var(--dim)")} />
                </div>

                <div>
                  <label style={{ display: "block", fontFamily: "var(--font-space),monospace", fontSize: "10px",
                    letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase", marginBottom: "10px" }}>
                    年齢層
                  </label>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    {AGE_GROUPS.map(a => (
                      <button key={a} onClick={() => setData(d => ({ ...d, age: a }))}
                        style={{ fontFamily: "var(--font-space),monospace", fontSize: "11px",
                          letterSpacing: "0.15em", padding: "10px 20px", cursor: "none",
                          background: data.age === a ? "var(--gold)" : "transparent",
                          color: data.age === a ? "var(--black)" : "var(--muted)",
                          border: data.age === a ? "1px solid var(--gold)" : "1px solid var(--dim)",
                          transition: "all 0.2s", textTransform: "uppercase" }}>
                        {a}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontFamily: "var(--font-space),monospace", fontSize: "10px",
                    letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase", marginBottom: "10px" }}>
                    現在の悩み（複数選択可）
                  </label>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    {WORRIES.map(w => (
                      <button key={w} onClick={() => toggleWorry(w)}
                        style={{ fontFamily: "var(--font-space),monospace", fontSize: "11px",
                          letterSpacing: "0.1em", padding: "10px 20px", cursor: "none",
                          background: data.worries.includes(w) ? "rgba(200,169,110,0.15)" : "transparent",
                          color: data.worries.includes(w) ? "var(--gold)" : "var(--muted)",
                          border: data.worries.includes(w) ? "1px solid var(--gold-dim)" : "1px solid var(--dim)",
                          transition: "all 0.2s", textTransform: "uppercase" }}>
                        {w}
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={() => data.name && data.age ? setStep(1) : null}
                  style={{ ...s.btn, opacity: data.name && data.age ? 1 : 0.4, alignSelf: "flex-start", marginTop: "16px" }}>
                  次へ →
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Values */}
          {step === 1 && (
            <motion.div key="step2" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.4 }}
              style={{ maxWidth: "680px", width: "100%" }}>
              <p style={s.label}>Step 02 — {valueStep + 1} / 10</p>
              <h2 style={{ ...s.title, marginBottom: "16px" }}>価値観診断</h2>
              <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "11px",
                color: "var(--muted)", letterSpacing: "0.1em", marginBottom: "48px" }}>
                直感で選んでください。どちらが「自分に近い」かで判断します。
              </p>

              <div style={{ height: "2px", background: "var(--dim)", marginBottom: "48px" }}>
                <div style={{ height: "100%", background: "var(--gold-dim)",
                  width: `${(valueStep / 10) * 100}%`, transition: "width 0.3s" }} />
              </div>

              <AnimatePresence mode="wait">
                <motion.div key={valueStep} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}
                  className="value-cards-grid" style={{ alignItems: "center" }}>
                  <button onClick={() => selectValue(VALUE_QUESTIONS[valueStep].left)}
                    style={{ padding: "24px 20px", background: "var(--off-black)",
                      border: "1px solid var(--dim)", cursor: "none", textAlign: "center",
                      transition: "all 0.3s", display: "flex", flexDirection: "column",
                      alignItems: "center", gap: "12px" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor="var(--gold-dim)"; e.currentTarget.style.background="rgba(200,169,110,0.05)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor="var(--dim)"; e.currentTarget.style.background="var(--off-black)"; }}>
                    <span style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "28px",
                      fontWeight: 300, color: "var(--cream)" }}>
                      {VALUE_QUESTIONS[valueStep].left}
                    </span>
                    <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                      letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase" }}>
                      こちらが近い
                    </span>
                  </button>

                  <div style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "24px",
                    color: "var(--dim)", textAlign: "center" }}>vs</div>

                  <button onClick={() => selectValue(VALUE_QUESTIONS[valueStep].right)}
                    style={{ padding: "24px 20px", background: "var(--off-black)",
                      border: "1px solid var(--dim)", cursor: "none", textAlign: "center",
                      transition: "all 0.3s", display: "flex", flexDirection: "column",
                      alignItems: "center", gap: "12px" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor="var(--gold-dim)"; e.currentTarget.style.background="rgba(200,169,110,0.05)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor="var(--dim)"; e.currentTarget.style.background="var(--off-black)"; }}>
                    <span style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "28px",
                      fontWeight: 300, color: "var(--cream)" }}>
                      {VALUE_QUESTIONS[valueStep].right}
                    </span>
                    <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                      letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase" }}>
                      こちらが近い
                    </span>
                  </button>
                </motion.div>
              </AnimatePresence>

              <div style={{ display: "flex", gap: "8px", marginTop: "40px", justifyContent: "center" }}>
                {Array(10).fill(0).map((_, i) => (
                  <div key={i} style={{ width: "8px", height: "8px", borderRadius: "50%",
                    background: i < valueStep ? "var(--gold)" : i === valueStep ? "var(--gold-dim)" : "var(--dim)",
                    transition: "background 0.3s" }} />
                ))}
              </div>

              {valueStep > 0 && (
                <button onClick={() => setValueStep(v => v - 1)}
                  style={{ ...s.btnGhost, display: "block", margin: "24px auto 0" }}>
                  ← 戻る
                </button>
              )}
            </motion.div>
          )}

          {/* Step 3: Deep dive */}
          {step === 2 && (
            <motion.div key="step3" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.4 }}
              style={{ maxWidth: "560px", width: "100%" }}>
              <p style={s.label}>Step 03</p>
              <h2 style={s.title}>もう少し、深く<br />聞かせてください。</h2>
              <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "11px",
                color: "var(--muted)", letterSpacing: "0.1em", marginBottom: "40px" }}>
                任意入力。各200文字以内。
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                <div>
                  <label style={{ display: "block", fontFamily: "var(--font-space),monospace", fontSize: "10px",
                    letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase", marginBottom: "12px" }}>
                    あなたが絶対に譲れないことは何ですか？
                  </label>
                  <textarea value={data.nonneg}
                    onChange={e => setData(d => ({ ...d, nonneg: e.target.value.slice(0, 200) }))}
                    placeholder="自由に記述してください..." rows={4}
                    style={{ ...s.input, resize: "none", lineHeight: 1.8 } as React.CSSProperties}
                    onFocus={e => (e.target.style.borderColor = "var(--gold-dim)")}
                    onBlur={e => (e.target.style.borderColor = "var(--dim)")} />
                  <div style={{ textAlign: "right", fontFamily: "var(--font-space),monospace",
                    fontSize: "10px", color: "var(--muted)", marginTop: "6px" }}>
                    {data.nonneg.length} / 200
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontFamily: "var(--font-space),monospace", fontSize: "10px",
                    letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase", marginBottom: "12px" }}>
                    過去に最も後悔した意思決定と、その理由は？
                  </label>
                  <textarea value={data.regret}
                    onChange={e => setData(d => ({ ...d, regret: e.target.value.slice(0, 200) }))}
                    placeholder="自由に記述してください..." rows={4}
                    style={{ ...s.input, resize: "none", lineHeight: 1.8 } as React.CSSProperties}
                    onFocus={e => (e.target.style.borderColor = "var(--gold-dim)")}
                    onBlur={e => (e.target.style.borderColor = "var(--dim)")} />
                  <div style={{ textAlign: "right", fontFamily: "var(--font-space),monospace",
                    fontSize: "10px", color: "var(--muted)", marginTop: "6px" }}>
                    {data.regret.length} / 200
                  </div>
                </div>

                <div style={{ display: "flex", gap: "16px" }}>
                  <button onClick={() => setStep(1)} style={s.btnGhost}>← 戻る</button>
                  <button onClick={generatePhilosophy} style={s.btn} disabled={generating}>
                    {generating ? "解析中..." : "哲学を生成する →"}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4: Philosophy summary */}
          {step === 3 && (
            <motion.div key="step4" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.4 }}
              style={{ maxWidth: "640px", width: "100%" }}>
              <p style={s.label}>Step 04</p>
              <h2 style={s.title}>{data.name}さんの<br /><em style={{ fontStyle: "italic", color: "var(--gold)" }}>哲学</em>が生まれました。</h2>

              <div style={{ padding: "40px", border: "1px solid var(--gold-dim)",
                background: "rgba(200,169,110,0.04)", marginBottom: "32px" }}>
                <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                  letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "20px" }}>
                  AI生成 — マイ哲学
                </p>
                <textarea value={data.philosophy}
                  onChange={e => setData(d => ({ ...d, philosophy: e.target.value }))}
                  rows={5} style={{ width: "100%", background: "transparent", border: "none",
                    color: "var(--cream)", fontFamily: "var(--font-noto),serif", fontSize: "16px",
                    lineHeight: 2, outline: "none", resize: "none" }} />
              </div>

              <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                letterSpacing: "0.1em", color: "var(--muted)", marginBottom: "32px" }}>
                内容を編集してから承認してください。あとからいつでも更新できます。
              </p>

              <div style={{ display: "flex", gap: "16px" }}>
                <button onClick={() => setStep(2)} style={s.btnGhost}>← 編集に戻る</button>
                <button onClick={() => { localStorage.setItem("yourai_name", data.name); router.push("/dashboard"); }} style={s.btn}>
                  承認してダッシュボードへ →
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .onboarding-steps { display: flex; gap: 8px; align-items: center; }
        .value-cards-grid { display: grid; grid-template-columns: 1fr auto 1fr; gap: 20px; }
        @media (max-width: 640px) {
          .onboarding-steps { display: none; }
          .value-cards-grid {
            grid-template-columns: 1fr;
            grid-template-rows: auto auto auto;
            gap: 12px;
          }
          .value-cards-grid > div:nth-child(2) {
            text-align: center;
            padding: 4px 0;
          }
        }
      `}</style>
    </div>
  );
}
