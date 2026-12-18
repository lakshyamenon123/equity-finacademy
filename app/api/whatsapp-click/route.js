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
      label: body.label,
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
      return Response.json(
        { ok: true, count: 0, clicks: [], byPath: {} },
        { headers: { "cache-control": "no-store" } }
      );
    }
    const clicks = await listWhatsAppClicks(since);
    return Response.json(summarizeWhatsAppClicks(clicks), { headers: { "cache-control": "no-store" } });
  } catch {
    return Response.json({ ok: false, error: "Clicks could not be read." }, { status: 502 });
  }
}
