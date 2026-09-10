"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

/**
 * Real session state.
 *
 * What was here before was `{ alex: "12345678" }` compared in the browser and
 * a username in localStorage: anyone could set the key by hand, and the guard
 * ran after the dashboard had already rendered. The route guard now lives in
 * middleware; this only exposes who is signed in.
 */
type Profile = {
  id: string;
  username: string;
  displayName: string;
  businessId: string | null;
  businessName: string | null;
};

type Ctx = {
  profile: Profile | null;
  loading: boolean;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<Ctx>({
  profile: null,
  loading: true,
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const load = useCallback(async () => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }

    const { data } = await supabase
      .from("profiles")
      .select("id, username, display_name, business_id, businesses(name)")
      .eq("id", user.id)
      .maybeSingle();

    setProfile({
      id: user.id,
      // display_name keeps the casing the person typed; username is citext,
      // so the lookup is case-insensitive at the column level.
      username: data?.username ?? user.email?.split("@")[0] ?? "",
      displayName:
        data?.display_name ?? user.user_metadata?.display_name ?? user.email ?? "",
      businessId: data?.business_id ?? null,
      businessName:
        (data?.businesses as { name?: string } | null)?.name ?? null,
    });
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
    const supabase = createClient();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => void load());
    return () => subscription.unsubscribe();
  }, [load]);

  const signOut = useCallback(async () => {
    await createClient().auth.signOut();
    setProfile(null);
    router.replace("/dashboard/login");
  }, [router]);

  return (
    <AuthContext.Provider value={{ profile, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

/** The route guard now lives in middleware; this only avoids a flash of UI. */
export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { loading } = useAuth();
  if (loading) return null;
  return <>{children}</>;
}
