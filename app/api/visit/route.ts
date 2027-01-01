// Anonymous page count for visitors who have not chosen in the cookie banner (owner, 01 Jan 2027).
// The browser sends only the page and a random number that lives in memory; this route passes it to Google
// Analytics (Measurement Protocol). The visitor's IP address and browser details are never passed on, no cookie is
// set, and the visitor's browser does not contact Google. Visitors who reject are not counted at all.
// Needs NEXT_PUBLIC_GA_ID and GA_MP_API_SECRET; without them it does nothing.
// GA cannot show a traffic source or country for these visits. The event parameter cookie_choice=not_chosen marks them.

const ENDPOINT = "https://www.google-analytics.com/mp/collect";
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|monitor|preview|scan|facebookexternalhit|python|curl|wget/i;

// Per IP, in memory only: 60 pages in 10 minutes, so a script cannot inflate the numbers from one address.
const WINDOW_MS = 10 * 60 * 1000;
const MAX = 60;
const seen = new Map<string, { n: number; from: number }>();

function rateLimited(ip: string, now = Date.now()): boolean {
  const s = seen.get(ip);
  if (!s || now - s.from >= WINDOW_MS) {
    if (seen.size > 5000) for (const [k, v] of seen) if (now - v.from >= WINDOW_MS) seen.delete(k);
    seen.set(ip, { n: 1, from: now });
    return false;
  }
  s.n += 1;
  return s.n > MAX;
}

const done = () => new Response(null, { status: 204 });

export async function POST(req: Request) {
  const id = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const secret = process.env.GA_MP_API_SECRET?.trim();
  if (!id || !secret) return done();

  const ua = req.headers.get("user-agent") ?? "";
  if (!ua.startsWith("Mozilla") || BOT.test(ua)) return done();
  // Browsers set this header themselves; a page on another site cannot fake it.
  if (req.headers.get("sec-fetch-site") !== "same-origin") return done();
  const ip = req.headers.get("x-real-ip")?.trim();
  if (ip && rateLimited(ip)) return done();

  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return done();
  }
  const path = String(b?.path ?? "");
  const cid = String(b?.cid ?? "");
  const referrer = String(b?.referrer ?? "");
  if (!/^\/[\w\-./%]{0,200}$/.test(path) || !/^\d{1,10}\.\d{10}$/.test(cid)) return done();

  const event = {
    client_id: cid,
    consent: { ad_user_data: "DENIED", ad_personalization: "DENIED" },
    events: [
      {
        name: "page_view",
        params: {
          page_location: `https://www.neevhr.com${path}`,
          page_title: String(b.title ?? "").slice(0, 100),
          ...(/^https?:\/\/[\w.-]{1,90}$/.test(referrer) ? { page_referrer: `${referrer}/` } : {}),
          session_id: cid.split(".")[1],
          engagement_time_msec: 1000,
          cookie_choice: "not_chosen",
        },
      },
    ],
  };
  try {
    await fetch(`${ENDPOINT}?measurement_id=${encodeURIComponent(id)}&api_secret=${encodeURIComponent(secret)}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(event),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // A missed count must never affect the visitor.
  }
  return done();
}
