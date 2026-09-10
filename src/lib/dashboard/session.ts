import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/**
 * The signed-in user's business.
 *
 * Every dashboard page starts here. `middleware.ts` already bounced anonymous
 * requests, so reaching this without a session means the cookie expired mid
 * navigation; sending them back to the login screen is kinder than throwing.
 *
 * Queries below still filter by `business_id` even though RLS enforces the same
 * boundary. Two locks on one door: a policy that is dropped by accident during
 * a migration should not silently turn every page into a cross-tenant leak.
 */
export type Session = {
  supabase: Awaited<ReturnType<typeof createClient>>;
  businessId: string;
  business: {
    id: string;
    name: string;
    timezone: string;
    phone: string | null;
    email: string | null;
    voice_number: string | null;
    whatsapp_phone_number_id: string | null;
    widget_key: string;
    review_url: string | null;
    booking_adapter: string | null;
    google_calendar_id: string | null;
    address: string | null;
    website: string | null;
    escalation_phone: string | null;
    escalation_email: string | null;
  };
  profile: { display_name: string; username: string; role: string };
};

export async function session(): Promise<Session> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/dashboard/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("business_id, display_name, username, role")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile?.business_id) redirect("/dashboard/login?eroare=cont");

  const { data: business } = await supabase
    .from("businesses")
    .select(
      "id, name, timezone, phone, email, address, website, voice_number, whatsapp_phone_number_id, widget_key, review_url, booking_adapter, google_calendar_id, escalation_phone, escalation_email",
    )
    .eq("id", profile.business_id)
    .single();

  return {
    supabase,
    businessId: profile.business_id as string,
    business: business as Session["business"],
    profile: profile as Session["profile"],
  };
}
