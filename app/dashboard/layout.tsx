"use client";
import { useState } from "react";
import { Menu } from "lucide-react";
import DashboardSidebar from "@/components/layout/DashboardSidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--black)" }}>
      {/* Desktop sidebar (always visible) */}
      <div className="sidebar-desktop">
        <DashboardSidebar />
      </div>

      {/* Mobile sidebar (overlay) */}
      <div className="sidebar-mobile">
        <DashboardSidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main */}
      <main style={{ flex: 1, overflow: "auto" }} className="dashboard-main">
        {/* Mobile top bar */}
        <div className="mobile-topbar" style={{
          display: "none",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 20px",
          borderBottom: "1px solid var(--dim)",
          background: "rgba(8,8,8,0.95)",
          backdropFilter: "blur(12px)",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}>
          <div style={{ fontFamily: "var(--font-cormorant),serif", fontSize: "18px",
            fontWeight: 300, letterSpacing: "0.25em", color: "var(--cream)" }}>
            YOUR<span style={{ color: "var(--gold)" }}>AI</span>
          </div>
          <button onClick={() => setSidebarOpen(true)} aria-label="メニューを開く"
            style={{ background: "none", border: "1px solid var(--dim)", padding: "8px",
              cursor: "pointer", color: "var(--muted)", display: "flex", alignItems: "center" }}>
            <Menu size={18} />
          </button>
        </div>

        {children}
      </main>

      <style>{`
        .sidebar-desktop { display: block; width: 240px; flex-shrink: 0; }
        .sidebar-mobile { display: none; }
        .mobile-topbar { display: none !important; }
        @media (max-width: 768px) {
          .sidebar-desktop { display: none; }
          .sidebar-mobile { display: block; }
          .mobile-topbar { display: flex !important; }
          .dashboard-main { margin-left: 0 !important; }
        }
      `}</style>
    </div>
  );
}
