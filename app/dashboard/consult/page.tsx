"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send } from "lucide-react";
import {
  CATEGORIES, addConsultation, loadProfile, todaysQuestion, type Profile,
} from "@/lib/yourai";

type Message = {
  id: number;
  role: "user" | "ai";
  content: string;
  philosophy?: string;
  category?: string;
  question?: string; // AIメッセージに紐づく相談内容（履歴保存用）
  satisfied?: boolean | null;
};

const MOCK_RESPONSES: Record<string, { content: string; philosophy: string }> = {
  default: {
    content: "その状況について、もう少し詳しく教えていただけますか？あなたの具体的な状況を把握することで、より精度の高い提案ができます。",
    philosophy: "まずは「今の自分に何が必要か」という視点から、現状を整理してみましょう。",
  },
  キャリア: {
    content: "キャリアの意思決定は、長期的な方向性と短期的な実利のバランスが重要です。あなたの状況では、3年後の自分を想像したとき、どちらの選択がより「後悔のない」ものになるかを考えることをお勧めします。",
    philosophy: "この判断においても、将来の自分が今日の決断を誇れるかどうかが核心的な基準になるはずです。",
  },
  人間関係: {
    content: "人間関係の問題は、相手を変えようとすることより、自分がどうあるべきかに集中する方が解決に近づきます。相手の行動の背景にある動機を理解しようとすることから始めてみてください。",
    philosophy: "感情的な反応を一度置いて、客観的な視点で状況を見ることがあなたの判断スタイルに合っています。",
  },
  お金: {
    content: "お金の判断は感情に左右されがちですが、あなたの場合は「今の安心」と「将来の自由」のどちらを優先するかを明確にすることが鍵です。具体的な数字で考えると判断がしやすくなります。",
    philosophy: "リスクを数値化し、許容できる範囲内での挑戦を選ぶことが、あなたの哲学と整合しています。",
  },
  健康: {
    content: "健康は投資です。今の不調を無視した場合の将来コストと、今すぐ対処するコストを比較してみてください。多くの場合、早期の対処がより大きなリターンをもたらします。",
    philosophy: "健康という資産を守ることは、将来の自分への投資として位置づけることができます。",
  },
  ライフスタイル: {
    content: "生活の変化は「意志力」より「環境設計」で決まります。理想の一日を具体的に書き出し、今の生活との差分を1つずつ埋めていくアプローチをお勧めします。",
    philosophy: "小さな選択の積み重ねが生活をつくります。無理のない一歩から始めることが、あなたの納得につながります。",
  },
};

export default function ConsultPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  useEffect(() => {
    setProfile(loadProfile());
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const philosophyNote = (canned: string) => {
    if (!profile?.philosophy) return canned;
    const firstLine = profile.philosophy.split("\n")[0];
    return `${firstLine} ${canned}`;
  };

  const send = async () => {
    if (!input.trim() || loading) return;
    const question = input.trim();
    const userMsg: Message = { id: ++idRef.current, role: "user", content: question, category: selectedCategory || undefined };
    setMessages(m => [...m, userMsg]);
    setInput("");
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    const resp = MOCK_RESPONSES[selectedCategory || "default"] || MOCK_RESPONSES.default;
    const aiMsg: Message = {
      id: ++idRef.current, role: "ai", content: resp.content,
      philosophy: philosophyNote(resp.philosophy), question, satisfied: null,
    };
    setMessages(m => [...m, aiMsg]);
    setLoading(false);
  };

  // 納得したかの回答をもって相談1件として履歴に保存する
  const setSatisfied = (id: number, val: boolean) => {
    const msg = messages.find(m => m.id === id);
    setMessages(m => m.map(x => x.id === id ? { ...x, satisfied: val } : x));
    if (msg?.role === "ai" && msg.question) {
      addConsultation({
        id: Date.now(),
        date: new Date().toLocaleDateString("ja-JP", { year: "numeric", month: "2-digit", day: "2-digit" }).replace(/-/g, "/"),
        category: selectedCategory || "その他",
        title: msg.question.length > 24 ? `${msg.question.slice(0, 24)}…` : msg.question,
        question: msg.question,
        answer: msg.content,
        philosophy: msg.philosophy || "",
        satisfied: val,
      });
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      {/* Header */}
      <div className="consult-header">
        <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
          letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "6px" }}>
          哲学ベース相談
        </p>
        <h1 style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "clamp(24px,4vw,32px)",
          fontWeight: 300, color: "var(--cream)" }}>相談する</h1>
      </div>

      {/* Category */}
      <div className="consult-category">
        <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
            letterSpacing: "0.15em", color: "var(--muted)", textTransform: "uppercase" }}>カテゴリ:</span>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setSelectedCategory(c === selectedCategory ? null : c)}
              style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                letterSpacing: "0.1em", textTransform: "uppercase", padding: "5px 12px",
                cursor: "pointer", transition: "all 0.2s",
                background: selectedCategory === c ? "rgba(200,169,110,0.15)" : "transparent",
                color: selectedCategory === c ? "var(--gold)" : "var(--muted)",
                border: selectedCategory === c ? "1px solid var(--gold-dim)" : "1px solid var(--dim)" }}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", gap: "28px" }}
        className="consult-messages">
        {messages.length === 0 && (
          <div style={{ textAlign: "center", marginTop: "60px", maxWidth: "560px",
            marginLeft: "auto", marginRight: "auto" }}>
            <p style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "22px",
              fontWeight: 300, color: "var(--silver)", lineHeight: 1.7 }}>
              あなたの哲学で、考えてみましょう。
            </p>
            <div style={{ margin: "28px 0", padding: "20px 24px",
              borderLeft: "2px solid var(--gold-dim)", background: "rgba(200,169,110,0.04)",
              textAlign: "left" }}>
              <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "10px" }}>
                今日の問い
              </p>
              <p style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "16px",
                fontStyle: "italic", color: "var(--cream)", lineHeight: 1.8 }}>{todaysQuestion()}</p>
            </div>
            <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "11px",
              color: "var(--muted)", letterSpacing: "0.1em" }}>
              カテゴリを選んで、悩みを入力してください。
            </p>
          </div>
        )}

        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div key={msg.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}>
              {msg.role === "user" ? (
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <div style={{ maxWidth: "75%" }}>
                    {msg.category && (
                      <div style={{ textAlign: "right", fontFamily: "var(--font-space),monospace",
                        fontSize: "9px", letterSpacing: "0.1em", color: "var(--gold)",
                        textTransform: "uppercase", marginBottom: "6px" }}>{msg.category}</div>
                    )}
                    <div style={{ background: "var(--charcoal)", border: "1px solid var(--dim)",
                      padding: "14px 18px", color: "var(--cream)", fontFamily: "var(--font-noto),serif",
                      fontSize: "15px", lineHeight: 1.8 }}>{msg.content}</div>
                  </div>
                </div>
              ) : (
                <div style={{ maxWidth: "85%" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                    <div style={{ width: "24px", height: "24px", borderRadius: "50%",
                      background: "linear-gradient(135deg,var(--gold-dim),var(--gold))",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-space),monospace", fontSize: "8px", color: "var(--black)" }}>AI</div>
                    <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                      letterSpacing: "0.15em", color: "var(--gold)", textTransform: "uppercase" }}>YOUR AI</span>
                  </div>

                  <div style={{ background: "var(--off-black)", border: "1px solid var(--dim)",
                    padding: "18px 20px", marginBottom: "10px" }}>
                    <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "15px",
                      lineHeight: 1.9, color: "var(--light)" }}>{msg.content}</p>
                  </div>

                  {msg.philosophy && (
                    <div style={{ borderLeft: "2px solid var(--gold)", padding: "14px 18px",
                      background: "rgba(200,169,110,0.05)", marginBottom: "14px" }}>
                      <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                        letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase",
                        marginBottom: "8px" }}>あなたの哲学に基づくと:</p>
                      <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "14px",
                        lineHeight: 1.9, color: "var(--silver)" }}>{msg.philosophy}</p>
                    </div>
                  )}

                  {msg.satisfied === null && (
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                      <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                        letterSpacing: "0.1em", color: "var(--muted)" }}>この判断に納得しましたか？</span>
                      {([["納得した", true], ["再検討する", false]] as const).map(([label, val]) => (
                        <button key={label} onClick={() => setSatisfied(msg.id, val)}
                          style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                            letterSpacing: "0.1em", textTransform: "uppercase", padding: "6px 18px",
                            cursor: "pointer", background: "transparent", border: "1px solid var(--dim)",
                            color: "var(--muted)", transition: "all 0.2s" }}
                          onMouseEnter={e => { e.currentTarget.style.borderColor="var(--gold)"; e.currentTarget.style.color="var(--gold)"; }}
                          onMouseLeave={e => { e.currentTarget.style.borderColor="var(--dim)"; e.currentTarget.style.color="var(--muted)"; }}>
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                  {typeof msg.satisfied === "boolean" && (
                    <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                      letterSpacing: "0.1em", color: msg.satisfied ? "var(--gold)" : "var(--muted)" }}>
                      {msg.satisfied ? "✓ 納得済み — 記録に保存しました" : "再検討中 — 記録に保存しました"}
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ maxWidth: "85%" }}>
            <div style={{ display: "flex", gap: "6px", padding: "18px 20px",
              background: "var(--off-black)", border: "1px solid var(--dim)", alignItems: "center" }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{ width: "6px", height: "6px", borderRadius: "50%",
                  background: "var(--gold)", animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
              ))}
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="consult-input-area">
        <div style={{ display: "flex", border: "1px solid var(--dim)", background: "var(--off-black)" }}>
          <textarea value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              // IME変換確定のEnterでは送信しない
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send();
              }
            }}
            placeholder={selectedCategory ? `${selectedCategory}について相談する...` : "相談内容を入力してください..."}
            rows={3} style={{ flex: 1, background: "transparent", border: "none", color: "var(--cream)",
              fontFamily: "var(--font-noto),serif", fontSize: "15px", padding: "14px 18px",
              outline: "none", resize: "none", lineHeight: 1.8 }} />
          <button onClick={send} disabled={!input.trim() || loading} aria-label="相談を送信"
            style={{ padding: "0 20px", background: input.trim() && !loading ? "var(--gold)" : "var(--dim)",
              border: "none", cursor: input.trim() && !loading ? "pointer" : "not-allowed",
              transition: "background 0.3s", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Send size={16} color={input.trim() && !loading ? "var(--black)" : "var(--muted)"} />
          </button>
        </div>
        <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
          letterSpacing: "0.1em", color: "var(--muted)", marginTop: "6px" }}>
          Enter で送信 · Shift+Enter で改行
        </p>
      </div>

      <style>{`
        @keyframes pulse {
          0%,80%,100%{transform:scale(0.6);opacity:0.4}
          40%{transform:scale(1);opacity:1}
        }
        .consult-header { padding: 32px 40px 24px; border-bottom: 1px solid var(--dim); flex-shrink: 0; }
        .consult-category { padding: 16px 40px; border-bottom: 1px solid var(--dim); flex-shrink: 0; }
        .consult-messages { padding: 28px 40px; }
        .consult-input-area { padding: 20px 40px; border-top: 1px solid var(--dim); flex-shrink: 0; }
        @media (max-width: 768px) {
          .consult-header { padding: 20px 20px 16px; }
          .consult-category { padding: 12px 20px; }
          .consult-messages { padding: 20px 20px; }
          .consult-input-area { padding: 14px 20px; }
        }
      `}</style>
    </div>
  );
}
