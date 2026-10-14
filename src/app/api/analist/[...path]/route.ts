import { createClient } from "@/lib/supabase/server";

/**
 * The dashboard's door to the Analyst (recepta-api, app/analyst).
 *
 * The browser never talks to the API directly: this route reads the Supabase
 * session from the cookie, finds the business of the logged-in user, and
 * forwards the call with a secret only the two servers know. The business id
 * therefore always comes from the session, never from the page.
 */

export const dynamic = "force-dynamic";

/** The API routes the page may reach, nothing else. */
const ALLOWED: { method: string; pattern: RegExp }[] = [
  { method: "GET", pattern: /^status$/ },
  { method: "GET", pattern: /^threads$/ },
  { method: "GET", pattern: /^threads\/[0-9a-f-]{36}$/ },
  { method: "POST", pattern: /^chat$/ },
  { method: "POST", pattern: /^proposals\/apply$/ },
  { method: "POST", pattern: /^feedback$/ },
];

async function caller(): Promise<{ businessId: string; userId: string } | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase
    .from("profiles")
    .select("business_id")
    .eq("id", user.id)
    .maybeSingle();
  if (!profile?.business_id) return null;
  return { businessId: profile.business_id as string, userId: user.id };
}

async function forward(request: Request, path: string[]): Promise<Response> {
  const route = path.join("/");
  if (!ALLOWED.some((a) => a.method === request.method && a.pattern.test(route))) {
    return Response.json({ detail: "not found" }, { status: 404 });
  }
  const base = process.env.ANALYST_API_URL;
  const secret = process.env.ANALYST_PROXY_SECRET;
  if (!base || !secret) {
    return Response.json({ detail: "Analistul nu este configurat pe acest server." }, { status: 503 });
  }
  const who = await caller();
  if (!who) return Response.json({ detail: "unauthorized" }, { status: 401 });

  let upstream: Response;
  try {
    upstream = await fetch(`${base.replace(/\/$/, "")}/analyst/${route}`, {
      method: request.method,
      headers: {
        "content-type": "application/json",
        "x-analyst-secret": secret,
        "x-business-id": who.businessId,
        "x-user-id": who.userId,
      },
      body: request.method === "POST" ? await request.text() : undefined,
      cache: "no-store",
    });
  } catch {
    return Response.json({ detail: "Analistul nu răspunde acum. Încearcă din nou." }, { status: 502 });
  }

  // The chat answer is a stream of events; it passes through as it arrives.
  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      "content-type": upstream.headers.get("content-type") ?? "application/json",
      "cache-control": "no-cache, no-transform",
      "x-accel-buffering": "no",
    },
  });
}

export async function GET(request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  return forward(request, (await params).path);
}

export async function POST(request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  return forward(request, (await params).path);
}
