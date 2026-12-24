// Website contact-form gate.
// Every form on the site posts here instead of straight to Web3Forms.
// Real leads go to aess-hcp-webhooks, which texts/emails the customer and emails the office.
// Dec 24 2026: Web3Forms removed. It rejects server-side posts on the free plan (HTTP 403), so
// every real customer was told "please call us" even though the webhook already had the lead.
// Spam (SEO / marketing pitches, bots that tick the hidden honeypot,
// link dumps) is dropped. The sender still sees "success" so they
// have no reason to retry, and every blocked submission is written to
// the function log in full, so a wrongly blocked lead can be found.

// Phrases that only show up in sales pitches to the business, not in
// requests from customers who need security work done.
const SPAM_PATTERNS = [
  /\bseo\b/i,
  /search engine optimi[sz]/i,
  /back ?links?\b/i,
  /guest post/i,
  /(website|site|web) traffic/i,
  /drop in (website |site )?traffic/i,
  /(major|critical|technical) errors? (on|in|with|that)/i,
  /errors? (on|in) your (website|site)/i,
  /your (website|site)('s)? (performance|ranking|traffic|design|errors?)/i,
  /(rank|ranking|rankings) (on|in|higher)/i,
  /first page of (google|bing)/i,
  /google (ranking|my business ranking|maps ranking)/i,
  /(quick|free) (website |seo )?audit/i,
  /website (audit|redesign|revamp|makeover)/i,
  /web ?(design|development) (services|agency|company)/i,
  /digital marketing/i,
  /marketing (services|agency|proposal)/i,
  /social media (marketing|management)/i,
  /lead generation (services|agency)/i,
  /\b(virtual assistant|outsourc(e|ing)|offshore team)\b/i,
  /\b(app|mobile app|software) development (services|company|agency)\b/i,
  /business (funding|loan|line of credit)/i,
  /merchant cash advance/i,
  /\b(crypto|bitcoin|forex)\b/i,
];

// Weak signals: normal people write these too, so it takes two of them.
const WEAK_PATTERNS = [
  /schedule a (quick )?(call|meeting)/i,
  /thanks? (&|and) best regards/i,
  /^\s*re:\s/im,
  /let me know if you('| a)?re interested/i,
  /(happy|glad) to (send|share) (you )?(the )?(details|report|errors|solutions)/i,
  /\b(proposal|pricing) for your (business|website|company)\b/i,
];

// Attribution fields stamped onto every form by /js/ph.js (Module 3).
// They are not typed by the customer, so the spam check ignores them.
const ATTR_KEYS = [
  "ph_distinct_id", "ph_session_id", "page_slug", "lead_service", "lead_area", "lead_region",
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "first_landing", "first_referrer", "aess_test",
];
const PH_KEY = process.env.POSTHOG_KEY || "phc_wJyrBYx3gBLsevhvXiMhFUSFt2JjFeK6iSXyhrHRnogj";

// Server-side lead event: ad-blockers can stop the browser event, not this one.
// Carries the visitor's distinct_id so it joins their pageviews, replay and first-touch source.
// Returns true only when the webhook confirmed it has the lead.
async function captureLead(data) {
  const props = { $lib: "aess-contact-fn", source_form: "website" };
  for (const k of ATTR_KEYS) if (data[k]) props[k] = String(data[k]).slice(0, 300);
  if (data.ph_session_id) props.$session_id = data.ph_session_id;
  props.has_phone = !!(data.phone || data.Phone || data.tel);
  props.has_email = !!(data.email || data.Email);
  try {
    await fetch("https://us.i.posthog.com/i/v0/e/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: PH_KEY,
        event: "lead_submitted",
        distinct_id: data.ph_distinct_id || `anon-lead-${Date.now()}`,
        properties: props,
      }),
    });
  } catch (e) {
    console.log("POSTHOG LEAD EVENT FAILED", String(e));
  }
  // Same lead to the attribution store (Airtable "Web Touches" via aess-hcp-webhooks),
  // with phone/email so the nightly match can tie it to the HCP customer and paid jobs.
  if (!process.env.TOUCH_KEY) { console.log("TOUCH_KEY not set; form touch not recorded"); return false; }
  try {
    const touch = { ...props, touch_id: `form-${data.ph_session_id || ""}-${Date.now()}`.slice(0, 80),
      ts: new Date().toISOString(), phone: data.phone || data.Phone || data.tel || "",
      email: data.email || data.Email || "", name: data.name || data.Name || data.full_name || "",
      // Nov 17 2026: the webhook now answers every form lead itself (Web3Forms emails stopped arriving in June),
      // so it needs what they wrote.
      message: leadDetails(data).slice(0, 1500),
      sms_consent: data.sms_consent || "",
      test: data.aess_test === "1" };
    const r = await fetch("https://aess-hcp-webhooks.onrender.com/touch/form", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Touch-Key": process.env.TOUCH_KEY },
      body: JSON.stringify(touch),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) console.log("FORM TOUCH FAILED", r.status);
    return r.ok;
  } catch (e) {
    console.log("FORM TOUCH ERROR", String(e));
    return false;
  }
}

// Everything the customer filled in besides name/phone/email. Forms use different field names
// (project_details, address, symptom, cam_count...), so send them all, their own words first.
function leadDetails(data) {
  const own = ["message", "Message", "project_details", "details", "notes", "symptom"];
  const skip = new Set(["access_key", "subject", "from_name", "redirect", "botcheck", "submit", "sms_consent",
    "consent", "landing_page", "page", // set by the page, not typed by the customer
    "name", "Name", "full_name", "phone", "Phone", "tel", "email", "Email", ...own, ...ATTR_KEYS]);
  const filled = (v) => v && !/^(not provided|none|n\/a)$/i.test(String(v).trim());
  const words = own.filter((k) => filled(data[k])).map((k) => String(data[k]).trim());
  const rest = Object.entries(data).filter(([k, v]) => !skip.has(k) && filled(v))
    .map(([k, v]) => `${k.replace(/_/g, " ")}: ${String(v).trim()}`);
  return [...words, ...rest].join("\n");
}

// Turn any body shape (JSON, form-urlencoded, multipart) into a plain object.
async function readBody(req) {
  const type = (req.headers.get("content-type") || "").toLowerCase();
  if (type.includes("application/json")) {
    try { return await req.json(); } catch { return {}; }
  }
  try {
    const fd = await req.formData();
    const out = {};
    for (const [k, v] of fd.entries()) if (typeof v === "string") out[k] = v;
    return out;
  } catch {
    return {};
  }
}

function spamReason(data) {
  const bot = data.botcheck;
  if (bot && bot !== "false" && bot !== "") return "honeypot";

  // Look at everything the sender typed (skip our own hidden fields).
  const skip = new Set(["access_key", "subject", "from_name", "page", "Page", "redirect", "botcheck", ...ATTR_KEYS]);
  const text = Object.entries(data)
    .filter(([k]) => !skip.has(k))
    .map(([, v]) => String(v))
    .join("\n");

  for (const re of SPAM_PATTERNS) if (re.test(text)) return `phrase ${re}`;

  const weak = WEAK_PATTERNS.filter((re) => re.test(text));
  if (weak.length >= 2) return `weak ${weak.join(" ")}`;

  const links = (text.match(/(https?:\/\/|\bwww\.)\S+/gi) || []).filter((u, i, a) => a.indexOf(u) === i).length;
  if (links >= 3) return "links";

  const blocked = (process.env.SPAM_BLOCKLIST || "")
    .split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  const email = String(data.email || "").toLowerCase();
  if (email && blocked.some((b) => email.endsWith(b))) return "blocklist";

  return null;
}

function reply(req, ok) {
  const wantsJson = (req.headers.get("accept") || "").includes("json") ||
    (req.headers.get("content-type") || "").includes("json");
  // A failed send is a 502, so page scripts that only check r.ok also see it.
  if (wantsJson || req.headers.get("sec-fetch-mode") === "cors") {
    return Response.json({ success: ok, message: ok ? "Form submitted" : "Please call us" }, { status: ok ? 200 : 502 });
  }
  // Plain HTML form post with JavaScript off: send them back to the page.
  const back = req.headers.get("referer") || "/";
  if (ok) {
    return new Response(null, { status: 303, headers: { Location: back.split("#")[0] + (back.includes("?") ? "&" : "?") + "sent=1" } });
  }
  // Don't reload the page as if it worked: say it failed and point them at the phone number.
  const href = back.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">` +
    `<title>Request not sent</title><body style="font-family:system-ui,sans-serif;max-width:520px;margin:15vh auto;padding:0 20px;line-height:1.5">` +
    `<h1 style="font-size:1.4rem">Sorry, your request didn&rsquo;t go through.</h1>` +
    `<p>Please call us at the number on the page so we can help right away.</p>` +
    `<p><a href="${href}">&larr; Back to the page</a></p></body>`,
    { status: 502, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}

export default async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const data = await readBody(req);
  const why = spamReason(data);

  if (why) {
    console.log("BLOCKED", why, JSON.stringify(data));
    return reply(req, true);
  }

  delete data.botcheck;
  const ok = await captureLead(data);
  // End-to-end test submissions (aess_test=1) are tracked but never sent to the office.
  if (data.aess_test === "1") return reply(req, true);
  // Last resort: the lead is written to the log in full and the customer is told to call.
  if (!ok) console.log("LEAD NOT DELIVERED", JSON.stringify(data));
  return reply(req, ok);
};

// Rate limit (Dec 3 2026 security pass): stops bots from flooding this endpoint;
// a real visitor never comes close. Over the limit = HTTP 429.
export const config = {
  path: "/api/contact",
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
