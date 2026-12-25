// Store Desk visitor counts (Dec 25 2026): js/desk.js -> here -> aess-hcp-webhooks /store/event.
// Netlify adds the city and state; the visitor's IP address is not passed on or stored.
const SITE = /^https:\/\/(www\.)?abstractenterprisessecuritysystems\.com$/;

export default async (req, context) => {
  const done = new Response(null, { status: 204 });
  if (req.method !== "POST" || !SITE.test(req.headers.get("origin") || "") || !process.env.TOUCH_KEY) return done;
  const raw = await req.text();
  if (raw.length > 6000) return done;
  let d; try { d = JSON.parse(raw); } catch { return done; }
  if (!d || typeof d !== "object" || Array.isArray(d)) return done;
  const g = context.geo || {};
  try {
    const r = await fetch("https://aess-hcp-webhooks.onrender.com/store/event", {
      method: "POST", signal: AbortSignal.timeout(5000),
      headers: { "Content-Type": "application/json", "X-Touch-Key": process.env.TOUCH_KEY },
      body: JSON.stringify({ ...d, city: g.city || "", st: g.subdivision?.code || "", cc: g.country?.code || "" }),
    });
    if (!r.ok) console.log("DESK EVENT FAILED", r.status);
  } catch (e) { console.log("DESK EVENT ERROR", String(e)); }
  return done;
};

export const config = { path: "/api/desk-event", rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ["ip", "domain"] } };
