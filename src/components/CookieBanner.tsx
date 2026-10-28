"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

const COOKIE = "receptio_consent";
const MAX_AGE = 60 * 60 * 24 * 180;

const noSubscribe = () => () => {};

/** Whether this browser already answered the banner. */
function answered() {
  return document.cookie.split("; ").some((c) => c.startsWith(`${COOKIE}=`));
}

/**
 * The cookie notice every site carries. The choice lives in a cookie of its
 * own so whatever optional script is added later can read it. The server
 * renders nothing (it can't see the browser's cookies), so a visitor who has
 * already answered never sees it flash.
 */
export default function CookieBanner() {
  const alreadyAnswered = useSyncExternalStore(noSubscribe, answered, () => true);
  const [justAnswered, setJustAnswered] = useState(false);

  if (alreadyAnswered || justAnswered) return null;

  function choose(value: "accepted" | "rejected") {
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${COOKIE}=${value}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
    setJustAnswered(true);
  }

  return (
    <div
      role="region"
      aria-label="Cookie-uri"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-[420px] z-[1001] flex flex-col gap-4 p-5 rounded-2xl"
      style={{
        background: "rgba(10,10,11,0.94)",
        border: "1px solid var(--border-hover)",
        boxShadow: "0 12px 40px rgba(0,0,0,0.45)",
        backdropFilter: "blur(16px)",
      }}
    >
      <p className="text-sm leading-relaxed" style={{ color: "var(--text-dim)" }}>
        Folosim cookie-uri ca site-ul să funcționeze. Pe cele care nu sunt necesare le poți accepta
        sau refuza. Detalii în{" "}
        <Link
          href="/confidentialitate#cookie-uri"
          className="underline transition-colors hover:text-white"
          style={{ color: "var(--brand-light)" }}
        >
          politica de confidențialitate
        </Link>
        .
      </p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => choose("rejected")}
          className="flex-1 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-colors hover:bg-[var(--surface-hover)]"
          style={{ border: "1px solid var(--border-hover)" }}
        >
          Refuz
        </button>
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="flex-1 px-5 py-2.5 rounded-full text-sm font-semibold text-[color:var(--on-brand)] transition-all hover:-translate-y-0.5"
          style={{
            background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
            border: "1px solid transparent",
          }}
        >
          Accept
        </button>
      </div>
    </div>
  );
}
