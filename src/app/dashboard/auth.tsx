"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";

type AuthCtx = {
  user: string | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthCtx>({ user: null, login: () => false, logout: () => {} });

const ACCOUNTS: Record<string, string> = {
  alex: "12345678",
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("receptio_user");
    if (stored) setUser(stored);
    setReady(true);
  }, []);

  const login = (username: string, password: string) => {
    if (ACCOUNTS[username] && ACCOUNTS[username] === password) {
      setUser(username);
      localStorage.setItem("receptio_user", username);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("receptio_user");
  };

  if (!ready) return null;

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user === null) {
      router.replace("/dashboard/login");
    }
  }, [user, router]);

  if (!user) return null;
  return <>{children}</>;
}

export function isDemo(): boolean {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1";
}
