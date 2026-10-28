"use client";

import Link from "next/link";
import Logo from "./Logo";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Over the homepage film the bar is see-through, as on dezvolt.ai; it
  // takes its glass back once the film has scrolled out from under it.
  const [overFilm, setOverFilm] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const industriiPrefixes = ["/industrii", "/clinici", "/saloane", "/restaurante", "/service-auto"];
  const isActive = (href: string) => {
    if (href === "/industrii") return industriiPrefixes.some((p) => pathname.startsWith(p));
    return pathname === href;
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const film = document.querySelector("[data-hero-film]");
      setOverFilm(!!film && film.getBoundingClientRect().bottom > 90);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const clear = overFilm && !menuOpen;
  // Graphite (#27272A), not the page's black: a black bar on a black page
  // read as no bar at all (28 Oct, his call).
  const glass = "blur(30px) saturate(1.4)";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-6 md:px-12 transition-all duration-400 ${
        clear
          ? "py-5 bg-transparent"
          : scrolled
            ? "py-2.5 bg-[rgba(39,39,42,0.94)] shadow-[0_8px_40px_rgba(0,0,0,0.45)]"
            : "py-3.5 bg-[rgba(39,39,42,0.86)]"
      }`}
      style={{
        backdropFilter: clear ? "none" : glass,
        WebkitBackdropFilter: clear ? "none" : glass,
        borderBottom: `1px solid ${clear ? "transparent" : "rgba(255,255,255,0.1)"}`,
      }}
    >
      <Link href="/" className="flex items-center hover:scale-[1.02] transition-transform">
        <Logo height={36} className="text-white" />
      </Link>

      {/* Desktop */}
      <div className="hidden md:flex items-center gap-1">
        {[
          { href: "/proces", label: "Cum funcționează" },
          { href: "/industrii", label: "Industrii" },
          { href: "/preturi", label: "Prețuri" },
          { href: "/despre", label: "Despre" },
          { href: "/contact", label: "Contact" },
        ].map((l) => {
          const active = isActive(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`relative text-[13px] font-medium px-4 py-2 rounded-lg hover:text-white hover:bg-[rgba(255,255,255,0.04)] transition-all ${
                active ? "text-white" : "text-[var(--text-dim)]"
              }`}
            >
              {l.label}
              {active && (
                <span
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] rounded-full"
                  style={{
                    background: "var(--brand-light)",
                    boxShadow: "0 0 8px rgba(255,255,255,0.3)",
                  }}
                />
              )}
            </Link>
          );
        })}
        <Link
          href="/demo"
          className="ml-3 bg-[var(--brand)] text-[color:var(--on-brand)] px-5 py-2 rounded-full text-[13px] font-bold hover:bg-[var(--brand-dark)] hover:-translate-y-0.5 transition-all shadow-[0_0_16px_rgba(255,255,255,0.09),inset_0_1px_0_rgba(255,255,255,0.1)]"
        >
          Solicită demo
        </Link>
      </div>

      {/* Mobile toggle */}
      <button
        className="md:hidden -mr-2 p-2 text-white/70"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Închide meniul" : "Deschide meniul"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={24} strokeWidth={1.75} /> : <Menu size={24} strokeWidth={1.75} />}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 h-[calc(100dvh-100%)] overflow-y-auto bg-[#27272A] p-6 flex flex-col gap-3 md:hidden">
          {[
            { href: "/proces", label: "Cum funcționează" },
            { href: "/industrii", label: "Industrii" },
            { href: "/preturi", label: "Prețuri" },
            { href: "/despre", label: "Despre" },
            { href: "/contact", label: "Contact" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-[15px] font-medium py-2 hover:text-white transition ${
                isActive(l.href) ? "text-white" : "text-[var(--text-dim)]"
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/demo"
            className="mt-2 bg-[var(--brand)] text-[color:var(--on-brand)] text-center px-5 py-3 rounded-full text-[14px] font-bold"
            onClick={() => setMenuOpen(false)}
          >
            Solicită demo
          </Link>
        </div>
      )}
    </nav>
  );
}
