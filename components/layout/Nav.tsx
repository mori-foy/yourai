"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { loadProfile } from "@/lib/yourai";

export default function Nav() {
  const pathname = usePathname();
  const isLanding = pathname === "/";
  const [hasProfile, setHasProfile] = useState(false);

  useEffect(() => {
    setHasProfile(!!loadProfile());
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav className="landing-nav">
        <Link href="/" style={{ textDecoration: "none" }}>
          <div style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "22px",
            fontWeight: 300, letterSpacing: "0.25em", color: "var(--cream)" }}>
            YOUR<span style={{ color: "var(--gold)" }}>AI</span>
          </div>
        </Link>

        {isLanding && (
          <ul className="nav-links-list">
            {[["問題", "problem"], ["解決策", "solution"], ["使い方", "how"]].map(([label, id]) => (
              <li key={id}>
                <button onClick={() => scrollTo(id)}
                  style={{ fontFamily: "var(--font-space),monospace", fontSize: "11px",
                    letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase",
                    background: "none", border: "none", cursor: "none", transition: "color 0.3s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>
                  {label}
                </button>
              </li>
            ))}
          </ul>
        )}

        <Link href={hasProfile ? "/dashboard" : "/onboarding"} className="nav-cta-btn"
          onMouseEnter={e => { e.currentTarget.style.background="var(--gold)"; e.currentTarget.style.color="var(--black)"; }}
          onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.color="var(--gold)"; }}>
          {hasProfile ? "ダッシュボードへ" : "診断を始める"}
        </Link>
      </nav>

      <style>{`
        .landing-nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 28px 60px;
          border-bottom: 1px solid rgba(200,169,110,0.08);
          background: rgba(8,8,8,0.85);
          backdrop-filter: blur(12px);
          animation: fadeDown 1s ease both;
        }
        .nav-links-list { display: flex; gap: 40px; list-style: none; }
        .nav-cta-btn {
          font-family: var(--font-space), monospace; font-size: 11px;
          letter-spacing: 0.15em; color: var(--gold);
          border: 1px solid var(--gold-dim); padding: 10px 24px;
          text-decoration: none; text-transform: uppercase;
          transition: background 0.3s, color 0.3s;
          white-space: nowrap;
        }
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 768px) {
          .landing-nav { padding: 20px 24px; }
          .nav-links-list { display: none; }
          .nav-cta-btn { padding: 8px 16px; font-size: 10px; }
        }
      `}</style>
    </>
  );
}
