import {
  clicksSinceMillis,
  clickStorageKind,
  leadsAuthorized,
  listWhatsAppClicks,
  saveWhatsAppClick,
  summarizeWhatsAppClicks,
} from "../../lib/leadsStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// First-party WhatsApp click log. POST records only the page path and the
// timestamp. GET is token-protected with the same bearer token as /api/leads.
export async function POST(request) {
  try {
    const raw = await request.text();
    let body = {};
    if (raw) {
      try {
        body = JSON.parse(raw);
      } catch {
        body = {};
      }
    }
    const { status, ...payload } = await saveWhatsAppClick({
      path: body.path,
    });
    return Response.json(payload, { status: status || 200, headers: { "cache-control": "no-store" } });
  } catch {
    return Response.json({ ok: true, stored: false }, { status: 200, headers: { "cache-control": "no-store" } });
  }
}

export async function GET(request) {
  try {
    if (!leadsAuthorized(request)) {
      return Response.json({ ok: false, error: "Unauthorized." }, { status: 401 });
    }
    const since = clicksSinceMillis(new URL(request.url).searchParams.get("since"));
    if (since == null) {
      return Response.json({ ok: false, error: "since must be an ISO date." }, { status: 400 });
    }
    if (!clickStorageKind()) {
      return Response.json({ ok: true, total: 0, byPath: {} }, { headers: { "cache-control": "no-store" } });
    }
    const clicks = await listWhatsAppClicks(since);
    return Response.json(summarizeWhatsAppClicks(clicks), { headers: { "cache-control": "no-store" } });
  } catch {
    return Response.json({ ok: false, error: "Clicks could not be read." }, { status: 502 });
  }
}
