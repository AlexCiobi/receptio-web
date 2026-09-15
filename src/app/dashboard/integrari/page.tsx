import { session } from "@/lib/dashboard/session";
import { IntegrariClient, type Integration } from "./IntegrariClient";

export const dynamic = "force-dynamic";

/**
 * What is actually connected.
 *
 * The previous version of this page listed nine integrations and marked four of
 * them "conectat" from a hardcoded array — including a voice agent that did not
 * exist yet. Every status below is read from the row that would make the
 * integration work, so the page cannot claim something the backend cannot do.
 */
export default async function IntegrariPage() {
  const { business } = await session();

  // The widget is only installable once there is a host to load it from. Saying
  // "gata de instalat" while no API is deployed hands the client a script tag
  // that fails silently on their own website.
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "";

  const googleConnected = business.booking_adapter === "google" && Boolean(business.google_calendar_id);

  const integrations: Integration[] = [
    {
      id: "voice",
      name: "Telefonie",
      description:
        "Preluarea apelurilor de către recepționer, cu programare în timpul convorbirii. Numărul se conectează prin Vapi.",
      category: "Voce",
      connected: Boolean(business.voice_number),
      detail: business.voice_number ?? null,
      whenMissing: "Trebuie un număr de telefon direcționat către Receptio.",
    },
    {
      id: "whatsapp",
      name: "WhatsApp Business",
      description: "Mesaje primite și trimise prin Meta Cloud API, cu aceleași răspunsuri ca la telefon.",
      category: "Mesagerie",
      connected: Boolean(business.whatsapp_phone_number_id),
      detail: business.whatsapp_phone_number_id ? `ID ${business.whatsapp_phone_number_id}` : null,
      whenMissing: "Trebuie un cont WhatsApp Business verificat și un număr alocat.",
    },
    {
      id: "web",
      name: "Chat pe site",
      description: "Un singur script pe site. Răspunde din aceeași bază de cunoștințe și poate face programări.",
      category: "Site",
      connected: Boolean(apiUrl),
      detail: apiUrl ? "gata de instalat" : null,
      whenMissing: "Serviciul care răspunde în chat nu este încă publicat.",
    },
    {
      id: "calendar",
      name: "Google Calendar",
      description:
        "Programările se scriu direct în calendarul echipei, iar orele deja ocupate acolo nu mai sunt oferite clienților.",
      category: "Calendar",
      connected: googleConnected,
      detail: googleConnected ? business.google_calendar_id : null,
      whenMissing: "Fără conectare, programările se țin în agenda Receptio.",
    },
    {
      id: "reviews",
      name: "Recenzii Google",
      description:
        "Cererea de recenzie după vizită și ciorna răspunsului funcționează deja. Publicarea automată în Google cere conectarea profilului.",
      category: "Recenzii",
      connected: Boolean(business.review_url),
      detail: business.review_url,
      whenMissing: "Adăugați adresa paginii de recenzii din Automatizări.",
    },
  ];

  return (
    <IntegrariClient
      integrations={integrations}
      widgetKey={business.widget_key}
      apiUrl={apiUrl}
    />
  );
}
