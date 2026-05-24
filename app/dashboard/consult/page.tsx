"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send } from "lucide-react";

const CATEGORIES = ["キャリア", "人間関係", "お金", "健康", "その他"];

type Message = {
  id: number;
  role: "user" | "ai";
  content: string;
  philosophy?: string;
  category?: string;
  satisfied?: boolean | null;
};

const MOCK_RESPONSES: Record<string, { content: string; philosophy: string }> = {
  default: {
    content: "その状況について、もう少し詳しく教えていただけますか？あなたの具体的な状況を把握することで、より精度の高い提案ができます。",
    philosophy: "あなたは「今の自分に何が必要か」を軸に考える哲学をお持ちです。まずその視点から、現状を整理してみましょう。",
  },
  キャリア: {
    content: "キャリアの意思決定は、長期的な方向性と短期的な実利のバランスが重要です。あなたの状況では、3年後の自分を想像したとき、どちらの選択がより「後悔のない」ものになるかを考えることをお勧めします。",
    philosophy: "あなたは「後悔のない選択を積み重ねること」を大切にしています。この判断においても、10年後の自分が今日の決断を誇れるかどうかが核心的な基準になるはずです。",
  },
  人間関係: {
    content: "人間関係の問題は、相手を変えようとすることより、自分がどうあるべきかに集中する方が解決に近づきます。相手の行動の背景にある動機を理解しようとすることから始めてみてください。",
    philosophy: "あなたは論理と感情のバランスを大切にします。感情的な反応を一度置いて、客観的な視点で状況を見ることがあなたの判断スタイルに合っています。",
  },
  お金: {
    content: "お金の判断は感情に左右されがちですが、あなたの場合は「今の安心」と「将来の自由」のどちらを優先するかを明確にすることが鍵です。具体的な数字で考えると判断がしやすくなります。",
    philosophy: "あなたは安定と挑戦のバランスを重んじる方です。リスクを数値化し、許容できる範囲内での挑戦を選ぶことが、あなたの哲学と整合しています。",
  },
  健康: {
    content: "健康は投資です。今の不調を無視した場合の将来コストと、今すぐ対処するコストを比較してみてください。多くの場合、早期の対処がより大きなリターンをもたらします。",
    philosophy: "あなたは「将来」への意識が高い方です。健康という資産を守ることは、将来の自分への投資として位置づけることができます。",
  },
};

export default function ConsultPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { id: ++idRef.current, role: "user", content: input, category: selectedCategory || undefined };
    setMessages(m => [...m, userMsg]);
    setInput("");
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    const resp = MOCK_RESPONSES[selectedCategory || "default"] || MOCK_RESPONSES.default;
    const aiMsg: Message = {
      id: ++idRef.current, role: "ai",
      content: resp.content, philosophy: resp.philosophy, satisfied: null,
    };
    setMessages(m => [...m, aiMsg]);
    setLoading(false);
  };

  const setSatisfied = (id: number, val: boolean) => {
    setMessages(m => m.map(msg => msg.id === id ? { ...msg, satisfied: val } : msg));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      {/* Header */}
      <div style={{ padding: "32px 40px 24px", borderBottom: "1px solid var(--dim)", flexShrink: 0 }}>
        <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
          letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "8px" }}>
          哲学ベース相談
        </p>
        <h1 style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "32px",
          fontWeight: 300, color: "var(--cream)" }}>
          相談する
        </h1>
      </div>

      {/* Category selector */}
      <div style={{ padding: "20px 40px", borderBottom: "1px solid var(--dim)", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
            letterSpacing: "0.15em", color: "var(--muted)", textTransform: "uppercase" }}>
            カテゴリ:
          </span>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setSelectedCategory(c === selectedCategory ? null : c)}
              style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                letterSpacing: "0.1em", textTransform: "uppercase", padding: "6px 16px",
                cursor: "none", transition: "all 0.2s",
                background: selectedCategory === c ? "rgba(200,169,110,0.15)" : "transparent",
                color: selectedCategory === c ? "var(--gold)" : "var(--muted)",
                border: selectedCategory === c ? "1px solid var(--gold-dim)" : "1px solid var(--dim)" }}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflow: "auto", padding: "32px 40px", display: "flex", flexDirection: "column", gap: "32px" }}>
        {messages.length === 0 && (
          <div style={{ textAlign: "center", marginTop: "80px" }}>
            <div style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "64px",
              fontWeight: 300, color: "rgba(200,169,110,0.1)", lineHeight: 1, marginBottom: "24px" }}>
              ∅
            </div>
            <p style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "22px",
              fontWeight: 300, color: "var(--silver)" }}>
              あなたの哲学で、考えてみましょう。
            </p>
            <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "11px",
              color: "var(--muted)", letterSpacing: "0.1em", marginTop: "12px" }}>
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
                  <div style={{ maxWidth: "60%" }}>
                    {msg.category && (
                      <div style={{ textAlign: "right", fontFamily: "var(--font-space),monospace",
                        fontSize: "9px", letterSpacing: "0.1em", color: "var(--gold)",
                        textTransform: "uppercase", marginBottom: "8px" }}>
                        {msg.category}
                      </div>
                    )}
                    <div style={{ background: "var(--charcoal)", border: "1px solid var(--dim)",
                      padding: "16px 20px", color: "var(--cream)", fontFamily: "var(--font-noto),serif",
                      fontSize: "15px", lineHeight: 1.8 }}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ maxWidth: "80%" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                    <div style={{ width: "24px", height: "24px", borderRadius: "50%",
                      background: "linear-gradient(135deg,var(--gold-dim),var(--gold))",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-space),monospace", fontSize: "8px", color: "var(--black)" }}>
                      AI
                    </div>
                    <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                      letterSpacing: "0.15em", color: "var(--gold)", textTransform: "uppercase" }}>
                      YOUR AI
                    </span>
                  </div>

                  {/* Main response */}
                  <div style={{ background: "var(--off-black)", border: "1px solid var(--dim)",
                    padding: "20px 24px", marginBottom: "12px" }}>
                    <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "15px",
                      lineHeight: 1.9, color: "var(--light)" }}>
                      {msg.content}
                    </p>
                  </div>

                  {/* Philosophy basis */}
                  {msg.philosophy && (
                    <div style={{ borderLeft: "2px solid var(--gold)", padding: "16px 20px",
                      background: "rgba(200,169,110,0.05)", marginBottom: "16px" }}>
                      <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                        letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase",
                        marginBottom: "10px" }}>
                        あなたの哲学に基づくと:
                      </p>
                      <p style={{ fontFamily: "var(--font-noto),serif", fontSize: "14px",
                        lineHeight: 1.9, color: "var(--silver)" }}>
                        {msg.philosophy}
                      </p>
                    </div>
                  )}

                  {/* Satisfaction */}
                  {msg.satisfied === null && (
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                        letterSpacing: "0.1em", color: "var(--muted)" }}>
                        この判断に納得しましたか？
                      </span>
                      <button onClick={() => setSatisfied(msg.id, true)}
                        style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                          letterSpacing: "0.1em", textTransform: "uppercase", padding: "6px 16px",
                          cursor: "none", background: "transparent", border: "1px solid var(--dim)",
                          color: "var(--muted)", transition: "all 0.2s" }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor="var(--gold)"; e.currentTarget.style.color="var(--gold)"; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor="var(--dim)"; e.currentTarget.style.color="var(--muted)"; }}>
                        Yes
                      </button>
                      <button onClick={() => setSatisfied(msg.id, false)}
                        style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                          letterSpacing: "0.1em", textTransform: "uppercase", padding: "6px 16px",
                          cursor: "none", background: "transparent", border: "1px solid var(--dim)",
                          color: "var(--muted)", transition: "all 0.2s" }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor="var(--muted)"; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor="var(--dim)"; }}>
                        No
                      </button>
                    </div>
                  )}
                  {msg.satisfied !== null && (
                    <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "10px",
                      letterSpacing: "0.1em", color: msg.satisfied ? "var(--gold)" : "var(--muted)" }}>
                      {msg.satisfied ? "✓ 納得済み" : "再検討中..."}
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ maxWidth: "80%" }}>
            <div style={{ display: "flex", gap: "6px", padding: "20px 24px",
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
      <div style={{ padding: "24px 40px", borderTop: "1px solid var(--dim)", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: "0", border: "1px solid var(--dim)", background: "var(--off-black)" }}>
          <textarea value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder={selectedCategory ? `${selectedCategory}について相談する...` : "相談内容を入力してください..."}
            rows={3} style={{ flex: 1, background: "transparent", border: "none", color: "var(--cream)",
              fontFamily: "var(--font-noto),serif", fontSize: "15px", padding: "16px 20px",
              outline: "none", resize: "none", lineHeight: 1.8 }} />
          <button onClick={send} disabled={!input.trim() || loading}
            style={{ padding: "0 24px", background: input.trim() && !loading ? "var(--gold)" : "var(--dim)",
              border: "none", cursor: input.trim() && !loading ? "none" : "not-allowed",
              transition: "background 0.3s", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Send size={16} color={input.trim() && !loading ? "var(--black)" : "var(--muted)"} />
          </button>
        </div>
        <p style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
          letterSpacing: "0.1em", color: "var(--muted)", marginTop: "8px" }}>
          Enter で送信 · Shift + Enter で改行
        </p>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
