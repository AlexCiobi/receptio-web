"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AuthProvider, RequireAuth, useAuth } from "./auth";

const nav = [
  {
    label: "Prezentare generală",
    href: "/dashboard",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="11" y="2" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="2" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="11" y="11" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    label: "Apeluri",
    href: "/dashboard/apeluri",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M4.5 3.5h3l1.5 3-1.8 1.2a9.4 9.4 0 004.6 4.6L13.5 10.5l3 1.5v3a1.5 1.5 0 01-1.5 1.5A13.5 13.5 0 013 4.5 1.5 1.5 0 014.5 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Mesaje",
    href: "/dashboard/mesaje",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 5a2 2 0 012-2h10a2 2 0 012 2v7a2 2 0 01-2 2H8l-3.5 2.5V14H5a2 2 0 01-2-2V5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M7 7h6M7 10h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Programări",
    href: "/dashboard/programari",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="4" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M3 8h14M7 2v4M13 2v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Contacte",
    href: "/dashboard/contacte",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M3 17.5c0-3.3 2.7-6 6-6h2c3.3 0 6 2.7 6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Rapoarte",
    href: "/dashboard/rapoarte",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="10" width="3" height="7" rx="0.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="8.5" y="6" width="3" height="11" rx="0.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="14" y="3" width="3" height="14" rx="0.5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    label: "Analist",
    href: "/dashboard/analist",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2.5l1.6 3.9 3.9 1.6-3.9 1.6L10 13.5l-1.6-3.9L4.5 8l3.9-1.6L10 2.5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M15.5 13l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Automatizări",
    href: "/dashboard/automatizari",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M11 2L4 11h5l-1 7 7-9h-5l1-7z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Integrări",
    href: "/dashboard/integrari",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="14" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="10" cy="14" r="2.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 7.5l2 4.5M12 7.5l-2 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Knowledge Base",
    href: "/dashboard/knowledge",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M4 3h5l1 1 1-1h5v13h-5l-1 1-1-1H4V3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M10 4v13" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    label: "Notificări",
    href: "/dashboard/notificari",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2a5 5 0 00-5 5v3l-1.5 2.5h13L15 10V7a5 5 0 00-5-5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M8 15a2 2 0 004 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Utilizare",
    href: "/dashboard/utilizare",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M4 16V9M10 16V4M16 16v-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Facturi",
    href: "/dashboard/facturi",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M5 2.5h10v15l-2-1.3-1.5 1.3-1.5-1.3-1.5 1.3L7 16.2l-2 1.3v-15z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M7.5 6.5h5M7.5 9.5h5M7.5 12.5h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Setări",
    href: "/dashboard/setari",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.4" />
        <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
];

/** The few pages the phone header has room for. */
const MOBILE = ["/dashboard", "/dashboard/apeluri", "/dashboard/mesaje", "/dashboard/programari", "/dashboard/analist"];

function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { profile, signOut } = useAuth();
  const user = profile?.displayName ?? "";
  const logout = signOut;

  // Don't show shell on login page
  if (pathname === "/dashboard/login") {
    return <>{children}</>;
  }

  return (
    <RequireAuth>
      <div className="flex min-h-screen" style={{ background: "var(--bg)" }}>
        {/* Sidebar */}
        <aside
          className="hidden md:flex flex-col w-[260px] shrink-0 border-r sticky top-0 h-screen"
          style={{ borderColor: "var(--border)", background: "rgba(27,20,64,0.65)" }}
        >
          {/* Logo */}
          <div className="px-6 py-6 border-b" style={{ borderColor: "var(--border)" }}>
            <Link href="/dashboard" className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-dark))" }}
              >
                R
              </div>
              <span className="font-[family-name:var(--font-bricolage)] text-lg font-bold text-white">
                receptio
              </span>
            </Link>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5 overflow-y-auto">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
                  style={{
                    color: active ? "#fff" : "var(--text-dim)",
                    background: active ? "rgba(124,58,237,0.12)" : "transparent",
                    borderLeft: active ? "2px solid var(--brand)" : "2px solid transparent",
                  }}
                >
                  <span style={{ color: active ? "var(--brand-light)" : "var(--text-dim)" }}>
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Bottom */}
          <div className="px-4 py-4 border-t" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center gap-3 px-2">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{ background: "rgba(124,58,237,0.2)", border: "1px solid rgba(124,58,237,0.3)" }}
              >
                {user ? user.slice(0, 2).toUpperCase() : "??"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{user}</p>
                <p className="text-xs truncate" style={{ color: "var(--text-xdim)" }}>
                  {profile?.businessName ?? ""}
                </p>
              </div>
              <button
                onClick={logout}
                className="p-1.5 rounded-lg transition-colors hover:bg-[rgba(248,113,113,0.1)]"
                title="Deconectare"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 2H4a2 2 0 00-2 2v8a2 2 0 002 2h2M10.5 11.5L14 8l-3.5-3.5M14 8H6" stroke="#f87171" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile header */}
        <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 border-b"
          style={{ borderColor: "var(--border)", background: "rgba(27,20,64,0.95)", backdropFilter: "blur(12px)" }}
        >
          <Link href="/dashboard" className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold"
              style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-dark))" }}
            >
              R
            </div>
            <span className="font-[family-name:var(--font-bricolage)] text-base font-bold text-white">
              receptio
            </span>
          </Link>
          <div className="flex items-center gap-2">
            {nav.filter((item) => MOBILE.includes(item.href)).map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="p-2 rounded-lg"
                  style={{
                    color: active ? "var(--brand-light)" : "var(--text-dim)",
                    background: active ? "rgba(124,58,237,0.12)" : "transparent",
                  }}
                >
                  {item.icon}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Main content */}
        <main className="flex-1 min-w-0 md:p-8 p-4 pt-20 md:pt-8">
          {children}
        </main>
      </div>
    </RequireAuth>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <DashboardShell>{children}</DashboardShell>
    </AuthProvider>
  );
}
