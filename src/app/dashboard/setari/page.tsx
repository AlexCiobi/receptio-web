import { session } from "@/lib/dashboard/session";
import { SetariForm } from "./SetariForm";

export const dynamic = "force-dynamic";

/**
 * Settings that are actually stored.
 *
 * The page this replaces was a form filled with one demo clinic's details and a
 * "Salvează modificările" button that only turned green. It also duplicated the
 * opening hours and the greeting, which live in the Knowledge Base; two places
 * to edit the same fact is how a receptionist ends up quoting Saturday hours
 * that were changed months ago.
 */
export default async function SetariPage() {
  const { business, profile } = await session();

  return (
    <SetariForm
      business={{
        name: business.name,
        phone: business.phone ?? "",
        email: business.email ?? "",
        address: business.address ?? "",
        website: business.website ?? "",
        timezone: business.timezone,
        escalationPhone: business.escalation_phone ?? "",
        escalationEmail: business.escalation_email ?? "",
      }}
      account={{ displayName: profile.display_name, username: profile.username, role: profile.role }}
    />
  );
}
