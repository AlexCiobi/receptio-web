import { session } from "@/lib/dashboard/session";
import { AnalystChat } from "./AnalystChat";

export const dynamic = "force-dynamic";

/**
 * The Analyst: the owner asks, Claude answers from the firm's own rows.
 *
 * A paid add-on (`businesses.analyst_enabled`). Without it the page says what
 * the Analyst does and how to get it, and nothing behind it answers: the API
 * refuses a business that has not been switched on.
 */
export default async function AnalistPage() {
  const { supabase, businessId, business } = await session();
  const { data } = await supabase
    .from("businesses")
    .select("analyst_enabled, is_sandbox")
    .eq("id", businessId)
    .maybeSingle();

  if (!data?.analyst_enabled) return <Locked />;

  return <AnalystChat businessName={business.name} timezone={business.timezone} demo={!!data.is_sandbox} />;
}

function Locked() {
  const examples = [
    "„Care clienți au venit cu 50% mai rar în ultimele 3 luni?”",
    "„La ce ore pierdem cele mai multe apeluri?”",
    "„Ce servicii se programează cel mai des, pe fiecare medic?”",
    "„Scrie-le un mesaj pacienților care nu au mai venit de 6 luni.”",
  ];
  return (
    <div className="max-w-[760px] mx-auto">
      <h1 className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">Analist</h1>
      <p className="text-sm mt-1" style={{ color: "var(--text-dim)" }}>
        Un asistent AI care îți cunoaște afacerea din datele ei.
      </p>
      <div className="rounded-xl px-6 py-6 mt-6" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text)" }}>
          Îl întrebi ca pe un om și îți răspunde din programările, apelurile, mesajele și clienții firmei tale: face
          calculele, îți arată tabele pe care le poți descărca, îți explică ce înseamnă și îți spune ce ar face. Te poate
          ajuta și să le scrii clienților, cu aprobarea ta pe fiecare mesaj.
        </p>
        <ul className="mt-4 flex flex-col gap-1.5 text-sm" style={{ color: "var(--text-dim)" }}>
          {examples.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
        <p className="text-sm mt-5" style={{ color: "var(--text-dim)" }}>
          Analistul este un modul opțional. Preț la cerere.
        </p>
        <a
          href="mailto:contact@receptio.ro?subject=Activare%20Analist"
          className="inline-block mt-4 px-4 py-2 rounded-lg text-sm font-medium"
          style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.25)", color: "var(--brand-light)" }}
        >
          Cere activarea: contact@receptio.ro
        </a>
      </div>
    </div>
  );
}
