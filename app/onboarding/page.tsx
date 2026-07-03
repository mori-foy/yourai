"use client";
import { Fragment, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  CATEGORIES, VALUE_QUESTIONS, buildPhilosophy,
  loadDraft, saveDraft, clearDraft, loadProfile, saveProfile,
} from "@/lib/yourai";

const WORRIES = [...CATEGORIES];
const AGE_GROUPS = ["20代", "30代", "40代", "50代以上"];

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
    border: "none", padding: "16px 48px", cursor: "pointer", transition: "opacity 0.3s" },
  btnGhost: { fontFamily: "var(--font-space),monospace", fontSize: "11px", letterSpacing: "0.1em",
    textTransform: "uppercase" as const, background: "none", color: "var(--muted)",
    border: "1px solid var(--dim)", padding: "14px 32px", cursor: "pointer", transition: "color 0.3s,border-color 0.3s" },
};

const EMPTY_DATA: StepData = {
  name: "", age: "", worries: [], values: Array(10).fill(null),
  nonneg: "", regret: "", philosophy: "",
};

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<StepData>(EMPTY_DATA);
  const [valueStep, setValueStep] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [locked, setLocked] = useState(false); // 選択直後の連打ガード
  const [restored, setRestored] = useState(false);

  // 下書き / 既存プロフィールからの復元（途中離脱してもデータが消えない）
  useEffect(() => {
    const draft = loadDraft();
    if (draft) {
      setData({ ...EMPTY_DATA, ...draft.data });
      setStep(Math.min(draft.step, 3));
      setValueStep(Math.min(draft.valueStep, 9));
    } else {
      const profile = loadProfile();
      if (profile) {
        // 「哲学を更新する」からの再訪：既存の回答をプリフィルして最初から見直せる
        setData({
          name: profile.name, age: profile.age, worries: profile.worries,
          values: profile.values, nonneg: profile.nonneg, regret: profile.regret,
          philosophy: profile.philosophy,
        });
      }
    }
    setRestored(true);
  }, []);

  // 入力のたびに下書きを保存
  useEffect(() => {
    if (!restored) return;
    saveDraft({ step, valueStep, data });
  }, [restored, step, valueStep, data]);

  const canProceedProfile = data.name.trim().length > 0 && data.age.length > 0;

  const toggleWorry = (w: string) => {
    setData(d => ({
      ...d,
      worries: d.worries.includes(w) ? d.worries.filter(x => x !== w) : [...d.worries, w],
    }));
  };

  const selectValue = (side: string) => {
    if (locked) return; // 遷移アニメーション中の追加クリックを無視（連打でのクラッシュ防止）
    setLocked(true);
    setData(d => {
      const next = [...d.values];
      next[valueStep] = side;
      return { ...d, values: next };
    });
    if (valueStep < VALUE_QUESTIONS.length - 1) {
      setTimeout(() => { setValueStep(v => v + 1); setLocked(false); }, 380);
    } else {
      setTimeout(() => { setStep(2); setLocked(false); }, 450);
    }
  };

  const generatePhilosophy = async () => {
    if (generating) return;
    setGenerating(true);
    await new Promise(r => setTimeout(r, 1800));
    setData(d => ({ ...d, philosophy: buildPhilosophy(d) }));
    setGenerating(false);
    setStep(3);
  };

  const approve = () => {
    saveProfile({
      name: data.name, age: data.age, worries: data.worries, values: data.values,
      nonneg: data.nonneg, regret: data.regret, philosophy: data.philosophy,
      createdAt: new Date().toISOString(),
    });
    clearDraft();
    router.push("/dashboard");
  };

  const progress = ((step + 1) / 4) * 100;
  const currentQ = VALUE_QUESTIONS[valueStep];
  const currentAnswer = data.values[valueStep];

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

      {/* Content — 復元前に描画すると直後の step 変更で AnimatePresence の exit が競合するため、
          restored を待ってからマウントする */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 24px" }}>
        {restored && <>
          {/* Step 1: Profile */}
          {step === 0 && (
            <motion.div key="step1" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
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
                          letterSpacing: "0.15em", padding: "10px 20px", cursor: "pointer",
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
                          letterSpacing: "0.1em", padding: "10px 20px", cursor: "pointer",
                          background: data.worries.includes(w) ? "rgba(200,169,110,0.15)" : "transparent",
                          color: data.worries.includes(w) ? "var(--gold)" : "var(--muted)",
                          border: data.worries.includes(w) ? "1px solid var(--gold-dim)" : "1px solid var(--dim)",
                          transition: "all 0.2s", textTransform: "uppercase" }}>
                        {w}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <button onClick={() => setStep(1)} disabled={!canProceedProfile}
                    style={{ ...s.btn, opacity: canProceedProfile ? 1 : 0.4,
                      cursor: canProceedProfile ? "pointer" : "not-allowed", marginTop: "16px" }}>
                    次へ →
                  </button>
                  {!canProceedProfile && (
                    <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                      color: "var(--muted)", letterSpacing: "0.1em", marginTop: "10px" }}>
                      名前と年齢層を入力すると進めます。
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Values */}
          {step === 1 && (
            <motion.div key="step2" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
              style={{ maxWidth: "680px", width: "100%" }}>
              <p style={s.label}>Step 02 — {valueStep + 1} / {VALUE_QUESTIONS.length}</p>
              <h2 style={{ ...s.title, marginBottom: "16px" }}>価値観診断</h2>
              <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "11px",
                color: "var(--muted)", letterSpacing: "0.1em", marginBottom: "48px" }}>
                直感で選んでください。どちらが「自分に近い」かで判断します。
              </p>

              {/* 外側の AnimatePresence とネストさせると exit が固まることがあるため、
                  質問カードは入場アニメーションのみ（key 変更で再マウント） */}
              <motion.div key={valueStep} initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="value-cards-grid" style={{ alignItems: "center" }}>
                  {([["left", currentQ.left], ["right", currentQ.right]] as const).map(([sideKey, word], idx) => {
                    const chosen = currentAnswer === word;
                    return (
                      <Fragment key={sideKey}>
                        {idx === 1 && (
                          <div style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "24px",
                            color: "var(--dim)", textAlign: "center" }}>vs</div>
                        )}
                        <button onClick={() => selectValue(word)} disabled={locked}
                          style={{ padding: "24px 20px",
                            background: chosen ? "rgba(200,169,110,0.14)" : "var(--off-black)",
                            border: chosen ? "1px solid var(--gold)" : "1px solid var(--dim)",
                            cursor: locked ? "default" : "pointer", textAlign: "center",
                            transition: "all 0.25s", display: "flex", flexDirection: "column",
                            alignItems: "center", gap: "12px" }}
                          onMouseEnter={e => { if (!chosen) { e.currentTarget.style.borderColor="var(--gold-dim)"; e.currentTarget.style.background="rgba(200,169,110,0.05)"; } }}
                          onMouseLeave={e => { if (!chosen) { e.currentTarget.style.borderColor="var(--dim)"; e.currentTarget.style.background="var(--off-black)"; } }}>
                          <span style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "28px",
                            fontWeight: 300, color: chosen ? "var(--gold)" : "var(--cream)" }}>
                            {word}
                          </span>
                          <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                            letterSpacing: "0.2em", color: chosen ? "var(--gold)" : "var(--muted)", textTransform: "uppercase" }}>
                            {chosen ? "✓ 選択中" : "こちらが近い"}
                          </span>
                        </button>
                      </Fragment>
                    );
                  })}
                </motion.div>

              <div style={{ display: "flex", gap: "8px", marginTop: "40px", justifyContent: "center" }}>
                {VALUE_QUESTIONS.map((_, i) => (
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
            <motion.div key="step3" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
              style={{ maxWidth: "560px", width: "100%" }}>
              <p style={s.label}>Step 03</p>
              <h2 style={s.title}>もう少し、深く<br />聞かせてください。</h2>
              <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "11px",
                color: "var(--muted)", letterSpacing: "0.1em", marginBottom: "40px" }}>
                任意入力。各200文字以内。書いた内容は哲学に反映されます。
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
                  <button onClick={generatePhilosophy} disabled={generating}
                    style={{ ...s.btn, opacity: generating ? 0.6 : 1, cursor: generating ? "wait" : "pointer" }}>
                    {generating ? "解析中..." : "哲学を生成する →"}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4: Philosophy summary */}
          {step === 3 && (
            <motion.div key="step4" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
              style={{ maxWidth: "640px", width: "100%" }}>
              <p style={s.label}>Step 04</p>
              <h2 style={s.title}>{data.name}さんの<br /><em style={{ fontStyle: "italic", color: "var(--gold)" }}>哲学</em>が生まれました。</h2>

              <div style={{ padding: "40px", border: "1px solid var(--gold-dim)",
                background: "rgba(200,169,110,0.04)", marginBottom: "32px" }}>
                <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                  letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "20px" }}>
                  AI生成 — マイ哲学
                </p>
                <textarea value={data.philosophy} aria-label="マイ哲学の内容を編集"
                  onChange={e => setData(d => ({ ...d, philosophy: e.target.value }))}
                  rows={6} style={{ width: "100%", background: "transparent", border: "none",
                    color: "var(--cream)", fontFamily: "var(--font-noto),serif", fontSize: "16px",
                    lineHeight: 2, outline: "none", resize: "none" }} />
              </div>

              <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                letterSpacing: "0.1em", color: "var(--muted)", marginBottom: "32px" }}>
                内容を編集してから承認してください。あとからいつでも更新できます。
              </p>

              <div style={{ display: "flex", gap: "16px" }}>
                <button onClick={() => setStep(2)} style={s.btnGhost}>← 編集に戻る</button>
                <button onClick={approve} style={s.btn}>
                  承認してダッシュボードへ →
                </button>
              </div>
            </motion.div>
          )}
        </>}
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
