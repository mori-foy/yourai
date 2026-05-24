"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageSquare, Clock, Compass } from "lucide-react";

const navItems = [
  { label: "ホーム", href: "/dashboard", icon: Home },
  { label: "相談する", href: "/dashboard/consult", icon: MessageSquare },
  { label: "記録", href: "/dashboard/history", icon: Clock },
  { label: "マイ哲学", href: "/dashboard/philosophy", icon: Compass },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside style={{
      width: "240px",
      minHeight: "100vh",
      background: "var(--off-black)",
      borderRight: "1px solid var(--dim)",
      display: "flex",
      flexDirection: "column",
      padding: "32px 0",
      position: "sticky",
      top: 0,
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: "0 24px 40px", borderBottom: "1px solid var(--dim)" }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <div style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "20px",
            fontWeight: 300, letterSpacing: "0.25em", color: "var(--cream)" }}>
            YOUR<span style={{ color: "var(--gold)" }}>AI</span>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "24px 0" }}>
        {navItems.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} style={{ textDecoration: "none" }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 24px",
                borderLeft: active ? "2px solid var(--gold)" : "2px solid transparent",
                background: active ? "rgba(200,169,110,0.06)" : "transparent",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; } }}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.background = "transparent"; } }}>
                <Icon size={16} color={active ? "var(--gold)" : "var(--muted)"} />
                <span style={{ fontFamily: "var(--font-space),monospace", fontSize: "11px",
                  letterSpacing: "0.15em", textTransform: "uppercase",
                  color: active ? "var(--gold)" : "var(--muted)" }}>
                  {label}
                </span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div style={{ padding: "24px", borderTop: "1px solid var(--dim)", display: "flex",
        alignItems: "center", gap: "12px" }}>
        <div style={{ width: "36px", height: "36px", borderRadius: "50%",
          background: "linear-gradient(135deg,var(--gold-dim),var(--gold))",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "var(--font-cormorant),serif", fontSize: "16px", color: "var(--black)", flexShrink: 0 }}>
          田
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-noto),serif", fontSize: "13px", color: "var(--cream)" }}>
            田中さん
          </div>
          <div style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
            color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            Philosophy Active
          </div>
        </div>
      </div>
    </aside>
  );
}
