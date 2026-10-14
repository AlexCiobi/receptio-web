import { session } from "@/lib/dashboard/session";

export const dynamic = "force-dynamic";

/**
 * How much the receptionist has worked this month.
 *
 * This replaces a Facturare page that displayed a "Business" plan at 1.400 RON,
 * three paid invoices and four usage bars with limits — none of which existed.
 * There is no billing system behind the product, so the page shows the only
 * thing that is real: what was actually used.
 */
export default async function UtilizarePage() {
  const { supabase, businessId, business } = await session();

  const now = new Date();
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();

  const [calls, conversations, appointments, reviews, whatsappMessages, analystQuestions] = await Promise.all([
    supabase
      .from("calls")
      .select("duration_s")
      .eq("business_id", businessId)
      .gte("created_at", monthStart),
    supabase
      .from("conversations")
      .select("channel")
      .eq("business_id", businessId)
      .gte("created_at", monthStart),
    supabase
      .from("appointments")
      .select("id", { count: "exact", head: true })
      .eq("business_id", businessId)
      .gte("created_at", monthStart),
    supabase
      .from("reviews")
      .select("published_at")
      .eq("business_id", businessId)
      .gte("created_at", monthStart),
    // Every message both ways, not only the conversations they belong to.
    supabase
      .from("messages")
      .select("id, conversations!inner(channel, business_id)", { count: "exact", head: true })
      .eq("conversations.business_id", businessId)
      .eq("conversations.channel", "whatsapp")
      .gte("created_at", monthStart),
    supabase
      .from("analyst_messages")
      .select("id", { count: "exact", head: true })
      .eq("business_id", businessId)
      .eq("role", "user")
      .not("text", "is", null)
      .gte("created_at", monthStart),
  ]);

  const callRows = (calls.data ?? []) as { duration_s: number | null }[];
  const conversationRows = (conversations.data ?? []) as { channel: string }[];
  const reviewRows = (reviews.data ?? []) as { published_at: string | null }[];

  const minutes = Math.round(callRows.reduce((s, c) => s + (c.duration_s ?? 0), 0) / 60);

  const month = new Intl.DateTimeFormat("ro-RO", {
    month: "long",
    year: "numeric",
    timeZone: business.timezone,
  }).format(now);

  const cards = [
    { label: "Apeluri preluate", value: callRows.length, sub: `${minutes} minute de convorbire` },
    {
      label: "Conversații WhatsApp",
      value: conversationRows.filter((c) => c.channel === "whatsapp").length,
      sub: `conversații începute luna aceasta · ${whatsappMessages.count ?? 0} mesaje`,
    },
    {
      label: "Conversații pe site",
      value: conversationRows.filter((c) => c.channel === "web").length,
      sub: "sesiuni de chat",
    },
    { label: "Programări făcute", value: appointments.count ?? 0, sub: "pe toate canalele" },
    {
      label: "Răspunsuri la recenzii",
      value: reviewRows.filter((r) => r.published_at).length,
      sub: `din ${reviewRows.length} recenzii primite`,
    },
    ...(analystQuestions.count
      ? [{ label: "Întrebări puse Analistului", value: analystQuestions.count, sub: "luna aceasta" }]
      : []),
  ];

  return (
    <div className="max-w-[1000px] mx-auto">
      <div className="mb-6">
        <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">
          Utilizare
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
          Cât a lucrat recepționerul în {month}.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className="rounded-xl px-5 py-4"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">
              {c.value}
            </p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-dim)" }}>{c.label}</p>
            <p className="text-[11px] mt-1.5" style={{ color: "var(--text-xdim)" }}>{c.sub}</p>
          </div>
        ))}
      </div>

      <p className="text-xs mt-6" style={{ color: "var(--text-xdim)" }}>
        Cifrele se resetează la începutul fiecărei luni calendaristice.
      </p>
    </div>
  );
}
