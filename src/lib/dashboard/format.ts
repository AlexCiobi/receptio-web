/**
 * Dates rendered the way a Romanian receptionist would say them.
 *
 * Everything in the database is UTC. Everything on screen must be the clinic's
 * own wall clock, so the timezone is threaded through from `businesses.timezone`
 * rather than taken from the browser: the owner checking tomorrow's schedule
 * from a holiday abroad still sees the times their patients were given.
 */

const MONTHS = [
  "ian", "feb", "mar", "apr", "mai", "iun",
  "iul", "aug", "sep", "oct", "noi", "dec",
];

function parts(iso: string, tz: string) {
  const d = new Date(iso);
  const f = new Intl.DateTimeFormat("ro-RO", {
    timeZone: tz,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(d);
  const get = (t: string) => f.find((p) => p.type === t)?.value ?? "";
  return {
    day: get("day"),
    month: Number(get("month")),
    year: get("year"),
    hour: get("hour"),
    minute: get("minute"),
  };
}

export function formatDate(iso: string, tz: string): string {
  const p = parts(iso, tz);
  return `${p.day} ${MONTHS[p.month - 1]} ${p.year}`;
}

export function formatTime(iso: string, tz: string): string {
  const p = parts(iso, tz);
  return `${p.hour}:${p.minute}`;
}

export function formatDateTime(iso: string, tz: string): string {
  return `${formatDate(iso, tz)}, ${formatTime(iso, tz)}`;
}

/** "acum 3 min", "ieri", "22 iun 2026" — whichever a person would actually say. */
export function relative(iso: string, tz: string): string {
  const then = new Date(iso).getTime();
  const minutes = Math.floor((Date.now() - then) / 60000);
  if (minutes < 1) return "acum";
  if (minutes < 60) return `acum ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `acum ${hours} ${hours === 1 ? "oră" : "ore"}`;
  if (hours < 48) return "ieri";
  return formatDate(iso, tz);
}

export function duration(seconds: number | null): string {
  if (!seconds || seconds < 0) return "—";
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/** Channel labels, in the words the dashboard already uses elsewhere. */
export const CHANNEL_LABEL: Record<string, string> = {
  voice: "Apel",
  whatsapp: "WhatsApp",
  web: "Chat",
  manual: "Manual",
  sms: "SMS",
  email: "email",
};

export const CHANNEL_STYLE: Record<string, { bg: string; color: string }> = {
  voice: { bg: "rgba(34,197,94,0.08)", color: "#22c55e" },
  whatsapp: { bg: "rgba(37,211,102,0.08)", color: "#25d366" },
  web: { bg: "rgba(129,140,248,0.08)", color: "#818cf8" },
  manual: { bg: "rgba(255,255,255,0.06)", color: "var(--text-dim)" },
};
