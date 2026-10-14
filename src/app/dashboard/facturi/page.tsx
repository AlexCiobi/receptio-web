import { EmptyState } from "@/components/dashboard/EmptyState";
import { session } from "@/lib/dashboard/session";

export const dynamic = "force-dynamic";

type Line = { label: string; quantity: number; unit: string; unit_bani: number; total_bani: number };
type Invoice = {
  id: string;
  number: string;
  period_start: string;
  period_end: string;
  lines: Line[];
  subtotal_bani: number;
  vat_bani: number;
  total_bani: number;
  currency: string;
  status: "draft" | "issued" | "paid" | "cancelled";
  issued_at: string | null;
  due_at: string | null;
  paid_at: string | null;
  pdf_url: string | null;
};

const STATUS: Record<Invoice["status"], { label: string; bg: string; color: string }> = {
  draft: { label: "Ciornă", bg: "rgba(126,118,154,0.15)", color: "#B4ACCB" },
  issued: { label: "De plată", bg: "rgba(245,158,11,0.15)", color: "#f59e0b" },
  paid: { label: "Plătită", bg: "rgba(34,197,94,0.12)", color: "#22c55e" },
  cancelled: { label: "Anulată", bg: "rgba(248,113,113,0.12)", color: "#f87171" },
};

function money(bani: number, currency: string): string {
  return `${(bani / 100).toLocaleString("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${currency === "RON" ? "lei" : currency}`;
}

function day(iso: string | null, tz: string): string {
  if (!iso) return "-";
  const date = new Date(iso.length === 10 ? `${iso}T12:00:00Z` : iso);
  return new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "long", year: "numeric", timeZone: tz }).format(date);
}

function period(start: string, end: string): string {
  const s = new Date(`${start}T12:00:00Z`);
  return new Intl.DateTimeFormat("ro-RO", { month: "long", year: "numeric", timeZone: "UTC" }).format(s) +
    (start.slice(0, 7) === end.slice(0, 7) ? "" : ` - ${end}`);
}

/**
 * What Receptio has billed this business: subscription and usage.
 *
 * Rows are written by recepta-api `scripts/invoice.py`; until the first one
 * exists the page says so (no invented invoices, see "Nimic inventat în
 * interfață"). The fiscal invoice (e-Factura) is issued separately.
 */
export default async function FacturiPage() {
  const { supabase, businessId, business } = await session();
  const { data } = await supabase
    .from("invoices")
    .select("id, number, period_start, period_end, lines, subtotal_bani, vat_bani, total_bani, currency, status, issued_at, due_at, paid_at, pdf_url")
    .eq("business_id", businessId)
    .neq("status", "draft")
    .order("period_start", { ascending: false });
  const invoices = (data ?? []) as Invoice[];
  const due = invoices.filter((i) => i.status === "issued");

  return (
    <div className="max-w-[1000px] mx-auto">
      <div className="mb-6">
        <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">Facturi</h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
          Ce ți-a facturat Receptio: abonamentul și consumul fiecărei luni.
        </p>
      </div>

      {invoices.length ? (
        <>
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {[
              { label: "Facturi", value: String(invoices.length) },
              { label: "De plată", value: due.length ? money(due.reduce((s, i) => s + i.total_bani, 0), due[0].currency) : "0" },
              { label: "Ultima factură", value: money(invoices[0].total_bani, invoices[0].currency) },
            ].map((c) => (
              <div key={c.label} className="rounded-xl px-5 py-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">{c.value}</p>
                <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>{c.label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {invoices.map((inv) => (
              <details key={inv.id} className="rounded-xl group" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                <summary className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 cursor-pointer list-none">
                  <div>
                    <p className="text-sm font-medium text-white">
                      {inv.number} · <span className="capitalize">{period(inv.period_start, inv.period_end)}</span>
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--text-xdim)" }}>
                      Emisă {day(inv.issued_at, business.timezone)}
                      {inv.status === "paid" ? ` · plătită ${day(inv.paid_at, business.timezone)}` : inv.due_at ? ` · scadentă ${day(inv.due_at, business.timezone)}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] px-2 py-0.5 rounded-full" style={{ background: STATUS[inv.status].bg, color: STATUS[inv.status].color }}>
                      {STATUS[inv.status].label}
                    </span>
                    <span className="font-[family-name:var(--font-bricolage)] text-lg font-bold text-white tabular-nums">
                      {money(inv.total_bani, inv.currency)}
                    </span>
                  </div>
                </summary>
                <div className="px-5 pb-4">
                  <table className="w-full text-sm">
                    <thead>
                      <tr style={{ color: "var(--text-xdim)" }}>
                        <th className="text-left font-normal py-1.5">Ce</th>
                        <th className="text-right font-normal py-1.5">Cantitate</th>
                        <th className="text-right font-normal py-1.5">Preț unitar</th>
                        <th className="text-right font-normal py-1.5">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inv.lines.map((l, k) => (
                        <tr key={k} style={{ borderTop: "1px solid var(--border)", color: "var(--text)" }}>
                          <td className="py-1.5">{l.label}</td>
                          <td className="py-1.5 text-right tabular-nums">{l.quantity.toLocaleString("ro-RO")} {l.unit}</td>
                          <td className="py-1.5 text-right tabular-nums">{money(l.unit_bani, inv.currency)}</td>
                          <td className="py-1.5 text-right tabular-nums">{money(l.total_bani, inv.currency)}</td>
                        </tr>
                      ))}
                      <tr style={{ borderTop: "1px solid var(--border)", color: "var(--text-dim)" }}>
                        <td className="py-1.5" colSpan={3}>Subtotal</td>
                        <td className="py-1.5 text-right tabular-nums">{money(inv.subtotal_bani, inv.currency)}</td>
                      </tr>
                      <tr style={{ color: "var(--text-dim)" }}>
                        <td className="py-1.5" colSpan={3}>TVA</td>
                        <td className="py-1.5 text-right tabular-nums">{money(inv.vat_bani, inv.currency)}</td>
                      </tr>
                      <tr className="font-semibold text-white">
                        <td className="py-1.5" colSpan={3}>Total</td>
                        <td className="py-1.5 text-right tabular-nums">{money(inv.total_bani, inv.currency)}</td>
                      </tr>
                    </tbody>
                  </table>
                  {inv.pdf_url ? (
                    <a href={inv.pdf_url} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-xs underline" style={{ color: "var(--brand-light)" }}>
                      Descarcă PDF
                    </a>
                  ) : null}
                </div>
              </details>
            ))}
          </div>
        </>
      ) : (
        <div className="rounded-xl" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <EmptyState
            title="Nicio factură încă"
            hint="Prima factură apare aici la sfârșitul primei luni de folosire. Până atunci, consumul lunii curente e în Utilizare."
            action={{ label: "Vezi utilizarea", href: "/dashboard/utilizare" }}
          />
        </div>
      )}
    </div>
  );
}
