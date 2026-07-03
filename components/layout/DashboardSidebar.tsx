"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageSquare, Clock, Compass, X } from "lucide-react";
import { loadProfile } from "@/lib/yourai";

const navItems = [
  { label: "ホーム", href: "/dashboard", icon: Home },
  { label: "相談する", href: "/dashboard/consult", icon: MessageSquare },
  { label: "記録", href: "/dashboard/history", icon: Clock },
  { label: "マイ哲学", href: "/dashboard/philosophy", icon: Compass },
];

type Props = {
  mobileOpen?: boolean;
  onClose?: () => void;
};

export default function DashboardSidebar({ mobileOpen = false, onClose }: Props) {
  const pathname = usePathname();
  const [name, setName] = useState<string | null>(null);
  const [hasProfile, setHasProfile] = useState(false);

  useEffect(() => {
    const profile = loadProfile();
    setHasProfile(!!profile);
    setName(profile?.name ?? localStorage.getItem("yourai_name"));
  }, []);

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          onClick={onClose}
          style={{
            position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
            zIndex: 199, backdropFilter: "blur(4px)",
          }}
        />
      )}

      <aside style={{
        width: "240px",
        minHeight: "100vh",
        background: "var(--off-black)",
        borderRight: "1px solid var(--dim)",
        display: "flex",
        flexDirection: "column",
        padding: "32px 0",
        position: "fixed",
        top: 0,
        left: 0,
        bottom: 0,
        zIndex: 200,
        transform: mobileOpen ? "translateX(0)" : undefined,
        transition: "transform 0.3s cubic-bezier(.16,1,.3,1)",
        flexShrink: 0,
      }}
        className="dashboard-sidebar"
      >
        {/* Logo + close button */}
        <div style={{
          padding: "0 24px 40px",
          borderBottom: "1px solid var(--dim)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <div style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "20px",
              fontWeight: 300, letterSpacing: "0.25em", color: "var(--cream)" }}>
              YOUR<span style={{ color: "var(--gold)" }}>AI</span>
            </div>
          </Link>
          {onClose && (
            <button onClick={onClose} aria-label="メニューを閉じる" style={{ background: "none", border: "none",
              cursor: "pointer", color: "var(--muted)", padding: "4px" }}>
              <X size={16} />
            </button>
          )}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "24px 0" }}>
          {navItems.map(({ label, href, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} style={{ textDecoration: "none" }} onClick={onClose}>
                <div style={{
                  display: "flex", alignItems: "center", gap: "12px",
                  padding: "14px 24px",
                  borderLeft: active ? "2px solid var(--gold)" : "2px solid transparent",
                  background: active ? "rgba(200,169,110,0.06)" : "transparent",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}>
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
        <div style={{ padding: "24px", borderTop: "1px solid var(--dim)",
          display: "flex", alignItems: "center", gap: "12px", minHeight: "85px" }}>
          {name ? (
            <>
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", flexShrink: 0,
                background: "linear-gradient(135deg,var(--gold-dim),var(--gold))",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--font-cormorant),serif", fontSize: "16px", color: "var(--black)" }}>
                {name.charAt(0)}
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-noto),serif", fontSize: "13px", color: "var(--cream)" }}>
                  {name}さん
                </div>
                <div style={{ fontFamily: "var(--font-space),monospace", fontSize: "9px",
                  color: hasProfile ? "var(--gold-dim)" : "var(--muted)", letterSpacing: "0.1em" }}>
                  {hasProfile ? "哲学 設定済み" : "哲学 未設定"}
                </div>
              </div>
            </>
          ) : (
            <Link href="/onboarding" style={{ fontFamily: "var(--font-space),monospace",
              fontSize: "10px", letterSpacing: "0.15em", color: "var(--gold)",
              textTransform: "uppercase", textDecoration: "none" }}>
              価値観診断を始める →
            </Link>
          )}
        </div>
      </aside>

      <style>{`
        .dashboard-sidebar {
          transform: translateX(0);
        }
        @media (max-width: 768px) {
          .dashboard-sidebar {
            transform: translateX(${mobileOpen ? "0" : "-100%"});
          }
        }
      `}</style>
    </>
  );
}
