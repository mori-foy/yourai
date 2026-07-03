"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Nav from "@/components/layout/Nav";
import { loadProfile } from "@/lib/yourai";

export default function LandingPage() {
  const [hasProfile, setHasProfile] = useState(false);

  useEffect(() => {
    setHasProfile(!!loadProfile());
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    reveals.forEach((r) => observer.observe(r));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="landing-root">
      <Nav />

      {/* HERO */}
      <section id="hero" style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        justifyContent: "center", padding: "140px 60px 100px",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position:"absolute", top:0, bottom:0, left:"33.33%", width:"1px",
          background:"linear-gradient(to bottom, transparent, rgba(200,169,110,0.15), transparent)",
          animation:"fadeIn 2s ease 0.5s both" }} />
        <div style={{ position:"absolute", top:0, bottom:0, left:"66.66%", width:"1px",
          background:"linear-gradient(to bottom, transparent, rgba(200,169,110,0.15), transparent)",
          animation:"fadeIn 2s ease 0.8s both" }} />

        <p style={{ fontFamily:"var(--font-space),monospace", fontSize:"11px", letterSpacing:"0.3em",
          color:"var(--gold)", textTransform:"uppercase", marginBottom:"48px", animation:"fadeUp 1s ease 0.3s both" }}>
          Philosophy × Artificial Intelligence
        </p>

        <h1 className="hero-title" style={{ fontFamily:"var(--font-cormorant),serif",
          fontWeight:300, lineHeight:1.05, letterSpacing:"-0.01em", color:"var(--cream)",
          animation:"fadeUp 1s ease 0.5s both" }}>
          AIに<em style={{ fontStyle:"italic", color:"var(--gold)" }}>従う</em>のではなく、<br />
          <span className="hero-title-sub" style={{ display:"block", color:"var(--silver)", marginTop:"12px" }}>
            AIを<em style={{ fontStyle:"italic", color:"var(--gold)" }}>使いこなす</em>。
          </span>
        </h1>

        <p style={{ marginTop:"56px", maxWidth:"520px", fontSize:"15px", lineHeight:2,
          color:"var(--silver)", animation:"fadeUp 1s ease 0.7s both" }}>
          転職、恋愛、進路——人生の選択に迷ったとき、後悔したとき。<br />
          あなたの価値観・信念・人生の軸を言語化し、<br />
          AIと対話しながら「これで良かった」と納得できる答えを見つける。
        </p>

        <div style={{ marginTop:"64px", display:"flex", alignItems:"center", gap:"40px",
          animation:"fadeUp 1s ease 0.9s both" }}>
          <Link href={hasProfile ? "/dashboard" : "/onboarding"} style={{ display:"inline-block", fontFamily:"var(--font-space),monospace",
            fontSize:"12px", letterSpacing:"0.15em", textTransform:"uppercase", color:"var(--black)",
            background:"var(--gold)", padding:"18px 48px", textDecoration:"none",
            transition:"transform 0.3s,box-shadow 0.3s" }}
            onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 12px 40px rgba(200,169,110,0.3)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}>
            {hasProfile ? "ダッシュボードへ" : "価値観診断を始める"}
          </Link>
          <button onClick={() => scrollTo("problem")} style={{ fontFamily:"var(--font-space),monospace",
            fontSize:"11px", letterSpacing:"0.15em", textTransform:"uppercase", color:"var(--muted)",
            background:"none", border:"none", cursor:"none", display:"flex", alignItems:"center",
            gap:"12px", transition:"color 0.3s" }}
            onMouseEnter={e => (e.currentTarget.style.color="var(--cream)")}
            onMouseLeave={e => (e.currentTarget.style.color="var(--muted)")}>
            詳しく知る →
          </button>
        </div>

        <span className="scroll-hint" style={{ position:"absolute", bottom:"40px", left:"50%",
          transform:"translateX(-50%)", fontFamily:"var(--font-space),monospace",
          fontSize:"10px", letterSpacing:"0.25em", color:"var(--muted)", textTransform:"uppercase",
          animation:"fadeIn 1s ease 1.5s both" }}>
          Scroll ↓
        </span>
        <div style={{ position:"absolute", right:"60px", bottom:"60px", fontFamily:"var(--font-cormorant),serif",
          fontSize:"200px", fontWeight:300, color:"rgba(200,169,110,0.04)", lineHeight:1,
          pointerEvents:"none", userSelect:"none", animation:"fadeIn 2s ease 1s both" }}>01</div>
      </section>

      {/* PROBLEM */}
      <section id="problem" style={{ padding:"110px 60px", display:"grid",
        gridTemplateColumns:"1fr 1fr", gap:"120px", alignItems:"center",
        borderTop:"1px solid var(--dim)" }}>
        <div>
          <p className="reveal" style={{ fontFamily:"var(--font-space),monospace", fontSize:"10px",
            letterSpacing:"0.35em", color:"var(--gold)", textTransform:"uppercase", marginBottom:"32px" }}>
            01 — The Problem
          </p>
          <h2 className="reveal reveal-delay-1" style={{ fontFamily:"var(--font-cormorant),serif",
            fontSize:"clamp(36px,4vw,60px)", fontWeight:300, lineHeight:1.2, color:"var(--cream)" }}>
            AIは便利だ。<br />でも<em style={{ fontStyle:"italic", color:"var(--gold)" }}>従うべきか</em>、<br />迷っていないか。
          </h2>
        </div>
        <div>
          <div className="reveal" style={{ fontSize:"15px", lineHeight:2.2, color:"var(--silver)" }}>
            <p>AIが「結婚をやめろ」と言う。転職するなと言う。その判断を、あなたはどう受け取るか。
              周囲を見渡すと、AIに従った人が結果を出している。従わなかった人は後悔している。</p>
            <p style={{ marginTop:"24px" }}>それはもはや、「便利なツール」の話ではない。<br />
              <strong style={{ color:"var(--cream)" }}>人間の誇りと自律性をめぐる、哲学的な問いだ。</strong></p>
          </div>
          <div className="reveal reveal-delay-2" style={{ marginTop:"48px", padding:"32px 40px",
            borderLeft:"2px solid var(--gold)", background:"rgba(200,169,110,0.04)" }}>
            <p style={{ fontFamily:"var(--font-cormorant),serif", fontSize:"22px",
              fontStyle:"italic", color:"var(--cream)", lineHeight:1.7 }}>
              「AIにすべてを委ねて人間の誇りを捨てた人間が勝つ。それを正当化するイデオロギーが21世紀に流行る。」
            </p>
            <cite style={{ display:"block", marginTop:"16px", fontFamily:"var(--font-space),monospace",
              fontSize:"10px", letterSpacing:"0.2em", color:"var(--muted)", textTransform:"uppercase",
              fontStyle:"normal" }}>
              — 川上量生, ChatGPT登場以前の予言
            </cite>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section id="solution" style={{ padding:"110px 60px", background:"var(--off-black)",
        borderTop:"1px solid var(--dim)", textAlign:"center" }}>
        <div style={{ maxWidth:"800px", margin:"0 auto" }}>
          <p className="reveal" style={{ fontFamily:"var(--font-space),monospace", fontSize:"10px",
            letterSpacing:"0.35em", color:"var(--gold)", textTransform:"uppercase", marginBottom:"32px" }}>
            02 — Our Answer
          </p>
          <h2 className="reveal reveal-delay-1" style={{ fontFamily:"var(--font-cormorant),serif",
            fontSize:"clamp(42px,5vw,80px)", fontWeight:300, lineHeight:1.15, color:"var(--cream)", marginBottom:"40px" }}>
            AIに<em style={{ fontStyle:"italic", color:"var(--gold)" }}>従う</em>のではなく、<br />
            あなたの哲学を<em style={{ fontStyle:"italic", color:"var(--gold)" }}>AIに実行させる</em>。
          </h2>
          <p className="reveal reveal-delay-2" style={{ fontSize:"16px", lineHeight:2.2, color:"var(--silver)",
            maxWidth:"560px", margin:"0 auto 80px" }}>
            YOUR AIは、あなた自身の価値観・信念・判断軸を先に設計します。
            AIはその哲学の実行エンジンとして機能する。
            だから「AIに従った」ではなく、「自分の哲学に従った」と感じられる。
          </p>
          <div className="solution-pillars" style={{ marginTop:"80px" }}>
            {[
              { num:"I", title:"価値観の言語化", desc:"何を大切に生きるか。何を絶対に譲れないか。AIが問いかけ、あなたの哲学を構造化する。", d:"" },
              { num:"II", title:"哲学ベースの判断", desc:"AIはあなたの軸に基づいて提案する。なぜその判断をするかを、あなたの言葉で説明する。", d:"reveal-delay-1" },
              { num:"III", title:"納得の記録と進化", desc:"意思決定を記録し、あなたの哲学はより精緻になる。AIとともに、あなた自身も成長する。", d:"reveal-delay-2" },
            ].map((p) => (
              <div key={p.num} className={`reveal ${p.d} pillar-card`} style={{ background:"var(--off-black)", padding:"56px 40px",
                textAlign:"left", transition:"background 0.4s", position:"relative", overflow:"hidden" }}
                onMouseEnter={e => (e.currentTarget.style.background="rgba(200,169,110,0.03)")}
                onMouseLeave={e => (e.currentTarget.style.background="var(--off-black)")}>
                <div style={{ fontFamily:"var(--font-cormorant),serif", fontSize:"48px", fontWeight:300,
                  color:"rgba(200,169,110,0.2)", lineHeight:1, marginBottom:"24px" }}>{p.num}</div>
                <div style={{ fontFamily:"var(--font-cormorant),serif", fontSize:"24px", fontWeight:400,
                  color:"var(--cream)", marginBottom:"16px" }}>{p.title}</div>
                <p style={{ fontSize:"13px", lineHeight:2, color:"var(--muted)" }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" style={{ padding:"110px 60px", borderTop:"1px solid var(--dim)" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:"100px" }}>
          <div>
            <p className="reveal" style={{ fontFamily:"var(--font-space),monospace", fontSize:"10px",
              letterSpacing:"0.35em", color:"var(--gold)", textTransform:"uppercase", marginBottom:"32px" }}>
              03 — How It Works
            </p>
            <h2 className="reveal reveal-delay-1" style={{ fontFamily:"var(--font-cormorant),serif",
              fontSize:"clamp(36px,4vw,60px)", fontWeight:300, lineHeight:1.2, color:"var(--cream)" }}>
              3つのステップ
            </h2>
          </div>
          <p className="reveal" style={{ fontSize:"13px", color:"var(--muted)", maxWidth:"240px", lineHeight:2 }}>
            登録から最初の哲学設計まで、約15分。
          </p>
        </div>
        <div className="steps-grid">
          <div className="steps-connector" />
          {[
            { title:"哲学診断", desc:"10の問いに答えるだけで、あなたの価値観・優先順位・判断スタイルが可視化される。", tag:"約5分", d:"" },
            { title:"軸の設計", desc:"AIと対話しながら、あなただけの判断フレームワーク「マイ哲学」を構築する。", tag:"約10分", d:"reveal-delay-1" },
            { title:"AIとの協働", desc:"日常の意思決定を相談すると、AIはあなたの哲学に基づいて答える。その根拠も必ず示す。", tag:"毎日使える", d:"reveal-delay-2" },
          ].map((s) => (
            <div key={s.title} className={`reveal ${s.d} step-card`} style={{ position:"relative" }}>
              <div style={{ width:"56px", height:"56px", border:"1px solid var(--gold-dim)", borderRadius:"50%",
                display:"flex", alignItems:"center", justifyContent:"center", marginBottom:"40px",
                background:"var(--black)", position:"relative", zIndex:1 }}>
                <div style={{ width:"8px", height:"8px", background:"var(--gold)", borderRadius:"50%" }} />
              </div>
              <h3 style={{ fontFamily:"var(--font-cormorant),serif", fontSize:"26px", fontWeight:400,
                color:"var(--cream)", marginBottom:"16px" }}>{s.title}</h3>
              <p style={{ fontSize:"14px", lineHeight:2, color:"var(--muted)" }}>{s.desc}</p>
              <span style={{ display:"inline-block", marginTop:"20px", fontFamily:"var(--font-space),monospace",
                fontSize:"10px", letterSpacing:"0.2em", color:"var(--gold)", border:"1px solid var(--gold-dim)",
                padding:"6px 14px", textTransform:"uppercase" }}>{s.tag}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" style={{ padding:"110px 60px", background:"var(--charcoal)",
        borderTop:"1px solid var(--dim)", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0,
          background:"radial-gradient(ellipse at center,rgba(200,169,110,0.06) 0%,transparent 70%)",
          pointerEvents:"none" }} />
        <p className="reveal" style={{ fontFamily:"var(--font-space),monospace", fontSize:"10px",
          letterSpacing:"0.35em", color:"var(--gold)", textTransform:"uppercase", marginBottom:"32px" }}>
          Start Here
        </p>
        <h2 className="reveal reveal-delay-1" style={{ fontFamily:"var(--font-cormorant),serif",
          fontSize:"clamp(48px,7vw,100px)", fontWeight:300, lineHeight:1.1, color:"var(--cream)", marginBottom:"24px" }}>
          あなたの<em style={{ fontStyle:"italic", color:"var(--gold)" }}>哲学</em>を、<br />今日から設計する。
        </h2>
        <p className="reveal reveal-delay-2" style={{ fontSize:"15px", color:"var(--muted)", marginBottom:"64px" }}>
          無料で始められます。クレジットカード不要。
        </p>
        <div className="reveal reveal-delay-3">
          <Link href={hasProfile ? "/dashboard" : "/onboarding"} style={{ display:"inline-block", fontFamily:"var(--font-space),monospace",
            fontSize:"12px", letterSpacing:"0.15em", textTransform:"uppercase", color:"var(--black)",
            background:"var(--gold)", padding:"20px 60px", textDecoration:"none", transition:"transform 0.3s,box-shadow 0.3s" }}
            onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 12px 40px rgba(200,169,110,0.3)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}>
            {hasProfile ? "ダッシュボードへ" : "診断を始める"}
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding:"48px 60px", borderTop:"1px solid var(--dim)", display:"flex",
        justifyContent:"space-between", alignItems:"center" }}>
        <div style={{ fontFamily:"var(--font-cormorant),serif", fontSize:"18px", fontWeight:300,
          letterSpacing:"0.2em", color:"var(--muted)" }}>
          YOUR<span style={{ color:"var(--gold-dim)" }}>AI</span>
        </div>
        <p style={{ fontFamily:"var(--font-space),monospace", fontSize:"10px",
          letterSpacing:"0.15em", color:"var(--muted)" }}>
          © 2026 YOUR AI. All rights reserved.
        </p>
      </footer>

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeDown { from{opacity:0;transform:translateY(-16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }

        /* Hero heading — 日本語見出しの不自然な折返しを防ぐ */
        .hero-title {
          font-size: clamp(44px, 7.2vw, 108px);
          word-break: keep-all;
        }
        .hero-title-sub {
          font-size: clamp(30px, 5vw, 76px);
        }
        @media (max-width: 768px) {
          .hero-title { word-break: normal; font-size: clamp(38px, 10.5vw, 56px); }
          .hero-title-sub { font-size: clamp(26px, 7.5vw, 40px); }
        }

        /* Solution pillars — desktop grid */
        .solution-pillars {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--dim);
          border: 1px solid var(--dim);
        }
        /* Steps — desktop grid */
        .steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 80px;
          position: relative;
        }
        .steps-connector {
          position: absolute;
          top: 28px; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(to right, transparent, var(--dim), var(--dim), transparent);
        }

        @media(max-width:768px){
          #hero{padding:120px 24px 80px!important}
          #problem{padding:80px 24px!important;grid-template-columns:1fr!important;gap:60px!important}
          #solution{padding:80px 24px!important}
          #how{padding:80px 24px!important}
          #cta{padding:80px 24px!important}
          footer{padding:32px 24px!important;flex-direction:column!important;gap:16px!important}

          /* Solution pillars — horizontal scroll */
          .solution-pillars {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            background: none;
            border: none;
            gap: 12px;
            padding-bottom: 16px;
            margin: 0 -24px;
            padding-left: 24px;
            padding-right: 24px;
          }
          .solution-pillars::-webkit-scrollbar { display: none; }
          .pillar-card {
            min-width: 78vw !important;
            flex-shrink: 0;
            scroll-snap-align: start;
            border: 1px solid var(--dim) !important;
            padding: 36px 28px !important;
          }

          /* Steps — horizontal scroll */
          .steps-grid {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            gap: 12px;
            padding-bottom: 16px;
            margin: 0 -24px;
            padding-left: 24px;
            padding-right: 24px;
          }
          .steps-grid::-webkit-scrollbar { display: none; }
          .steps-connector { display: none; }
          .step-card {
            min-width: 78vw !important;
            flex-shrink: 0;
            scroll-snap-align: start;
            border: 1px solid var(--dim);
            padding: 28px 24px;
          }

          /* Scroll hint indicator */
          .solution-pillars::after,
          .steps-grid::after {
            content: '';
            min-width: 24px;
            flex-shrink: 0;
          }
        }
      `}</style>
    </div>
  );
}
