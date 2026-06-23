"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../auth";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(false);
    if (login(username, password)) {
      router.replace("/dashboard");
    } else {
      setError(true);
    }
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
            background: "rgba(124,58,237,0.06)",
            filter: "blur(100px)",
            top: "10%",
            left: "20%",
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full"
          style={{
            background: "rgba(99,102,241,0.04)",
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
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-lg font-bold"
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
            boxShadow: "0 0 80px rgba(124,58,237,0.06)",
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
                Utilizator
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Introduceți utilizatorul"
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
                Utilizator sau parolă incorectă.
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 mt-2"
              style={{
                background: "linear-gradient(135deg, var(--brand), var(--brand-dark))",
                boxShadow: "0 0 24px rgba(124,58,237,0.3)",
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
