import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative z-2 max-w-[1200px] mx-auto px-6 md:px-12 pb-12">
      <div className="pt-12 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="max-w-[260px]">
          <Image src="/logo.png" alt="Receptio" width={120} height={36} className="h-8 w-auto mb-4 opacity-40" />
          <p className="text-[13px] text-[var(--text-xdim)] leading-relaxed">
            Recepționerul AI care răspunde non-stop. Construit în România, pentru afaceri din România.
          </p>
        </div>

        <div>
          <h4 className="text-[11px] text-[var(--text-xdim)] uppercase tracking-[0.12em] font-bold mb-4">Produs</h4>
          <div className="flex flex-col gap-2">
            <Link href="/#modules" className="text-[13px] text-[var(--text-dim)] hover:text-[var(--brand-light)] hover:pl-1 transition-all">Agent vocal</Link>
            <Link href="/#modules" className="text-[13px] text-[var(--text-dim)] hover:text-[var(--brand-light)] hover:pl-1 transition-all">WhatsApp</Link>
            <Link href="/#modules" className="text-[13px] text-[var(--text-dim)] hover:text-[var(--brand-light)] hover:pl-1 transition-all">Chat pe site</Link>
            <Link href="/preturi" className="text-[13px] text-[var(--text-dim)] hover:text-[var(--brand-light)] hover:pl-1 transition-all">Prețuri</Link>
          </div>
        </div>

        <div>
          <h4 className="text-[11px] text-[var(--text-xdim)] uppercase tracking-[0.12em] font-bold mb-4">Industrii</h4>
          <div className="flex flex-col gap-2">
            <Link href="/clinici" className="text-[13px] text-[var(--text-dim)] hover:text-[var(--brand-light)] hover:pl-1 transition-all">Clinici dentare</Link>
            <Link href="/saloane" className="text-[13px] text-[var(--text-dim)] hover:text-[var(--brand-light)] hover:pl-1 transition-all">Saloane beauty</Link>
            <Link href="/restaurante" className="text-[13px] text-[var(--text-dim)] hover:text-[var(--brand-light)] hover:pl-1 transition-all">Restaurante</Link>
            <Link href="/service-auto" className="text-[13px] text-[var(--text-dim)] hover:text-[var(--brand-light)] hover:pl-1 transition-all">Service auto</Link>
          </div>
        </div>

        <div>
          <h4 className="text-[11px] text-[var(--text-xdim)] uppercase tracking-[0.12em] font-bold mb-4">Companie</h4>
          <div className="flex flex-col gap-2">
            <Link href="/despre" className="text-[13px] text-[var(--text-dim)] hover:text-[var(--brand-light)] hover:pl-1 transition-all">Despre noi</Link>
            <Link href="/contact" className="text-[13px] text-[var(--text-dim)] hover:text-[var(--brand-light)] hover:pl-1 transition-all">Contact</Link>
            <Link href="/demo" className="text-[13px] text-[var(--text-dim)] hover:text-[var(--brand-light)] hover:pl-1 transition-all">Demo</Link>
          </div>
        </div>
      </div>

      <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-[12px] text-[var(--text-xdim)]">&copy; 2026 Receptio. Toate drepturile rezervate.</p>
        <div className="flex gap-5">
          <Link href="/termeni" className="text-[12px] text-[var(--text-xdim)] hover:text-[var(--brand-light)] transition">Termeni</Link>
          <Link href="/confidențialitate" className="text-[12px] text-[var(--text-xdim)] hover:text-[var(--brand-light)] transition">Confidențialitate</Link>
        </div>
      </div>
    </footer>
  );
}
