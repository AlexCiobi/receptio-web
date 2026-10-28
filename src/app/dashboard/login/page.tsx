"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const params = useSearchParams();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);

    // Trim the identifier but never the password: a trailing space in a pasted
    // password is the user's problem to see, not ours to silently swallow.
    const { error: authError } = await createClient().auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });

    setBusy(false);

    if (authError) {
      setError(
        authError.message.toLowerCase().includes("invalid")
          ? "Email sau parolă incorectă."
          : "Nu ne-am putut conecta. Încearcă din nou.",
      );
      return;
    }

    router.replace(params.get("next") ?? "/dashboard");
    router.refresh();
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "var(--bg)" }}
    >
      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: "rgba(255,255,255,0.036)",
            filter: "blur(100px)",
            top: "10%",
            left: "20%",
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full"
          style={{
            background: "rgba(255,255,255,0.02)",
            filter: "blur(80px)",
            bottom: "20%",
            right: "15%",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-[400px]">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-[color:var(--on-brand)] text-lg font-bold"
            style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-dark))" }}
          >
            R
          </div>
          <span className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-white">
            receptio
          </span>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl p-8"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            boxShadow: "0 0 80px rgba(255,255,255,0.036)",
          }}
        >
          <h1 className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-white text-center mb-1">
            Bine ați revenit
          </h1>
          <p className="text-sm text-center mb-8" style={{ color: "var(--text-dim)" }}>
            Conectați-vă la panoul de administrare.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                autoComplete="email"
                required
                placeholder="nume@firma.ro"
                className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all duration-200 placeholder:text-[var(--text-xdim)]"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: error ? "1px solid rgba(248,113,113,0.5)" : "1px solid var(--border)",
                }}
                autoFocus
              />
            </div>

            <div>
              <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-dim)" }}>
                Parolă
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                placeholder="Introduceți parola"
                className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all duration-200 placeholder:text-[var(--text-xdim)]"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: error ? "1px solid rgba(248,113,113,0.5)" : "1px solid var(--border)",
                }}
              />
            </div>

            {error && (
              <p className="text-xs text-center" style={{ color: "#f87171" }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl text-sm font-semibold text-[color:var(--on-brand)] transition-all duration-200 hover:-translate-y-0.5 mt-2"
              style={{
                background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                boxShadow: "0 0 24px rgba(255,255,255,0.18)",
              }}
            >
              Conectare
            </button>
          </form>
        </div>

        <p className="text-xs text-center mt-6" style={{ color: "var(--text-xdim)" }}>
          receptio.ro · Panou de administrare
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
