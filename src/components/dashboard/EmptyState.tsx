/**
 * What a page says before the receptionist has done anything.
 *
 * The dashboard used to fill these screens with invented patients, which made
 * an unconfigured account look busy and a real quiet day look broken. An empty
 * table should say why it is empty and what to do about it.
 */
export function EmptyState({
  title,
  hint,
  action,
}: {
  title: string;
  hint: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="px-6 py-16 text-center">
      <p className="text-sm font-medium text-white">{title}</p>
      <p className="text-sm mt-1.5 mx-auto max-w-[42ch]" style={{ color: "var(--text-dim)" }}>
        {hint}
      </p>
      {action ? (
        <a
          href={action.href}
          className="inline-block mt-5 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          style={{
            background: "rgba(255,255,255,0.09)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "var(--brand-light)",
          }}
        >
          {action.label}
        </a>
      ) : null}
    </div>
  );
}
