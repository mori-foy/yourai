"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();
  const isLanding = pathname === "/";

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "28px 60px",
        borderBottom: "1px solid rgba(200,169,110,0.08)",
        background: "rgba(8,8,8,0.85)",
        backdropFilter: "blur(12px)",
        animation: "fadeDown 1s ease both",
      }}
    >
      <Link href="/" style={{ textDecoration: "none" }}>
        <div style={{
          fontFamily: "var(--font-cormorant), serif",
          fontSize: "22px",
          fontWeight: 300,
          letterSpacing: "0.25em",
          color: "var(--cream)",
        }}>
          YOUR<span style={{ color: "var(--gold)" }}>AI</span>
        </div>
      </Link>

      {isLanding && (
        <ul style={{ display: "flex", gap: "40px", listStyle: "none" }}>
          {[["問題", "problem"], ["解決策", "solution"], ["使い方", "how"]].map(([label, id]) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                style={{
                  fontFamily: "var(--font-space), monospace",
                  fontSize: "11px",
                  letterSpacing: "0.2em",
                  color: "var(--muted)",
                  textTransform: "uppercase",
                  background: "none",
                  border: "none",
                  cursor: "none",
                  transition: "color 0.3s",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      )}

      <Link
        href="/onboarding"
        style={{
          fontFamily: "var(--font-space), monospace",
          fontSize: "11px",
          letterSpacing: "0.15em",
          color: "var(--gold)",
          border: "1px solid var(--gold-dim)",
          padding: "10px 24px",
          textDecoration: "none",
          textTransform: "uppercase",
          transition: "background 0.3s, color 0.3s",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = "var(--gold)";
          e.currentTarget.style.color = "var(--black)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.color = "var(--gold)";
        }}
      >
        診断を始める
      </Link>
    </nav>
  );
}
