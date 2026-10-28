import { session } from "@/lib/dashboard/session";
import { EmptyState } from "@/components/dashboard/EmptyState";

export const dynamic = "force-dynamic";

type Report = {
  days: { day: string; calls: number; messages: number; appointments: number }[];
  totals: {
    calls: number;
    messages: number;
    appointments: number;
    cancelled: number;
    talk_seconds: number;
  };
  by_channel: Record<string, number>;
  top_services: { name: string; count: number }[];
  peak_hours: { hour: number; count: number }[];
};

const PERIODS = [
  { key: "7", label: "7 zile" },
  { key: "30", label: "30 zile" },
  { key: "90", label: "90 zile" },
];

const DAY_NAMES = ["Dum", "Lun", "Mar", "Mie", "Joi", "Vin", "Sâm"];

/** A number and how it moved, or nothing at all if there is no comparison yet. */
function delta(current: number, previous: number): string {
  if (previous === 0) return "";
  const change = current - previous;
  if (change === 0) return "la fel ca perioada anterioară";
  const sign = change > 0 ? "+" : "";
  return `${sign}${change} față de perioada anterioară`;
}

/**
 * Rapoarte, computed by the database.
 *
 * Everything here is counted from rows that exist. The page used to open with
 * "96.8% rata de răspuns" and "+2.1% vs luna trecută" on an account that had
 * never taken a call, which is the one number a report must never invent.
 */
export default async function RapoartePage({
  searchParams,
}: {
  searchParams: Promise<{ zile?: string }>;
}) {
  const { supabase, businessId } = await session();
  const params = await searchParams;
  const days = PERIODS.some((p) => p.key === params.zile) ? Number(params.zile) : 30;

  // One call over twice the window, split in half: the comparison comes free.
  const { data } = await supabase.rpc("dashboard_report", {
    p_business: businessId,
    p_days: days * 2,
  });

  const report = (data ?? { days: [], totals: {}, by_channel: {}, top_services: [], peak_hours: [] }) as Report;
  const series = report.days ?? [];
  const current = series.slice(-days);
  const previous = series.slice(0, Math.max(series.length - days, 0));

  const sum = (rows: typeof series, key: "calls" | "messages" | "appointments") =>
    rows.reduce((s, r) => s + (r[key] ?? 0), 0);

  const calls = sum(current, "calls");
  const messages = sum(current, "messages");
  const appointments = sum(current, "appointments");

  const { count: escalated } = await supabase
    .from("conversations")
    .select("id", { count: "exact", head: true })
    .eq("business_id", businessId)
    .not("escalated_at", "is", null);

  const { count: conversations } = await supabase
    .from("conversations")
    .select("id", { count: "exact", head: true })
    .eq("business_id", businessId);

  const escalationRate =
    conversations && conversations > 0 ? Math.round(((escalated ?? 0) / conversations) * 100) : 0;

  const empty = calls + messages + appointments === 0;

  const kpis = [
    {
      label: "Programări create",
      value: String(appointments),
      color: "#f59e0b",
      sub: delta(appointments, sum(previous, "appointments")),
    },
    {
      label: "Apeluri preluate",
      value: String(calls),
      color: "#22c55e",
      sub: delta(calls, sum(previous, "calls")),
    },
    {
      label: "Mesaje primite",
      value: String(messages),
      color: "var(--brand-light)",
      sub: delta(messages, sum(previous, "messages")),
    },
    {
      label: "Escaladări la om",
      value: `${escalationRate}%`,
      color: "#f87171",
      sub: conversations ? `din ${conversations} conversații` : "",
    },
  ];

  const maxDay = Math.max(1, ...current.map((d) => d.calls + d.messages + d.appointments));
  const maxHour = Math.max(1, ...(report.peak_hours ?? []).map((h) => h.count));
  const totalServices = (report.top_services ?? []).reduce((s, t) => s + t.count, 0);

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">Rapoarte</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
            Ce a făcut recepționerul în ultimele {days} de zile.
          </p>
        </div>
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          {PERIODS.map((p) => (
            <a
              key={p.key}
              href={`/dashboard/rapoarte?zile=${p.key}`}
              className="px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200"
              style={{
                background: String(days) === p.key ? "rgba(255,255,255,0.09)" : "transparent",
                color: String(days) === p.key ? "var(--brand-light)" : "var(--text-dim)",
              }}
            >
              {p.label}
            </a>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {kpis.map((s) => (
          <div key={s.label} className="rounded-xl px-5 py-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>{s.label}</p>
            {s.sub ? <p className="text-[10px] mt-1" style={{ color: "var(--text-xdim)" }}>{s.sub}</p> : null}
          </div>
        ))}
      </div>

      {empty ? (
        <div className="rounded-xl" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <EmptyState
            title="Încă nu e nimic de raportat"
            hint="Graficele se completează singure pe măsură ce recepționerul preia apeluri și mesaje."
            action={{ label: "Vezi integrările", href: "/dashboard/integrari" }}
          />
        </div>
      ) : (
        <>
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            {/* Activity per day */}
            <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
              <h3 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">
                Activitate zilnică
              </h3>
              <div className="flex items-end gap-1 h-[200px] overflow-x-auto">
                {current.map((d) => (
                  <div key={d.day} className="flex-1 min-w-[8px] flex flex-col items-center gap-1 justify-end h-full">
                    <div className="w-full flex flex-col gap-0.5 justify-end">
                      <div className="w-full rounded-t" style={{ height: `${(d.calls / maxDay) * 150}px`, background: "rgba(34,197,94,0.6)" }} />
                      <div className="w-full" style={{ height: `${(d.messages / maxDay) * 150}px`, background: "rgba(255,255,255,0.3)" }} />
                      <div className="w-full rounded-b" style={{ height: `${(d.appointments / maxDay) * 150}px`, background: "rgba(245,158,11,0.5)" }} />
                    </div>
                    {days <= 7 ? (
                      <span className="text-[10px]" style={{ color: "var(--text-xdim)" }}>
                        {DAY_NAMES[new Date(d.day).getDay()]}
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4 mt-3">
                {[
                  { label: "Apeluri", color: "rgba(34,197,94,0.6)" },
                  { label: "Mesaje", color: "rgba(255,255,255,0.3)" },
                  { label: "Programări", color: "rgba(245,158,11,0.5)" },
                ].map((l) => (
                  <div key={l.label} className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm" style={{ background: l.color }} />
                    <span className="text-[10px]" style={{ color: "var(--text-dim)" }}>{l.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* When people book */}
            <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
              <h3 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">
                Orele cele mai cerute
              </h3>
              {(report.peak_hours ?? []).length === 0 ? (
                <div className="h-[200px] flex items-center justify-center">
                  <p className="text-sm" style={{ color: "var(--text-dim)" }}>Nicio programare în această perioadă.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  {report.peak_hours.map((h) => (
                    <div key={h.hour} className="flex items-center gap-3">
                      <span className="text-xs w-12 shrink-0" style={{ color: "var(--text-dim)" }}>
                        {String(h.hour).padStart(2, "0")}:00
                      </span>
                      <div className="flex-1 h-6 rounded-md overflow-hidden" style={{ background: "rgba(255,255,255,0.03)" }}>
                        <div
                          className="h-full rounded-md"
                          style={{
                            width: `${(h.count / maxHour) * 100}%`,
                            background: "rgba(255,255,255,0.27)",
                          }}
                        />
                      </div>
                      <span className="text-xs w-6 text-right" style={{ color: "var(--text-dim)" }}>{h.count}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Top services */}
          <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <h3 className="font-[family-name:var(--font-bricolage)] text-base font-semibold text-white mb-4">
              Cele mai cerute servicii
            </h3>
            {(report.top_services ?? []).length === 0 ? (
              <p className="text-sm py-8 text-center" style={{ color: "var(--text-dim)" }}>
                Nicio programare în această perioadă.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {report.top_services.map((s, i) => {
                  const pct = totalServices > 0 ? Math.round((s.count / totalServices) * 100) : 0;
                  return (
                    <div key={s.name} className="flex items-center gap-4">
                      <span className="text-xs font-bold w-6 text-center" style={{ color: "var(--brand-light)" }}>
                        #{i + 1}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-white">{s.name}</span>
                          <span className="text-xs" style={{ color: "var(--text-dim)" }}>
                            {s.count} {s.count === 1 ? "programare" : "programări"} ({pct}%)
                          </span>
                        </div>
                        <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.03)" }}>
                          <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "var(--brand)" }} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
