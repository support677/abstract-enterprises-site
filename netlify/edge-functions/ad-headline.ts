// Ad message-match headline test (Dec 10 2026, approved by Anwar).
// Idea from TLDR's ChatGPT-ads test: the landing page headline repeats what the person searched for.
//
// What it does, only for ad visitors (gclid / gbraid / wbraid or utm_* in the URL) on the Brooklyn
// door buzzer repair, door buzzer installation, security camera installation and security camera repair
// pages (borough page + every Brooklyn neighborhood page):
//   - Splits ad visitors 50/50, sticky per visitor (cookie aess_hl):
//       A = control, page exactly as it is.
//       B = the H1 is swapped on the server for a headline matched to the ad keyword and neighborhood,
//           so there is no flicker.
//   - Tags both groups in PostHog (hl_test, hl_variant, hl_niche, hl_intent, hl_area) so calls, forms and
//     paid jobs can be compared A vs B.
// Never touches a page file. Organic visitors and crawlers (no ad params) get the page untouched.
// Preview: add ?hl=B (or ?hl=A) plus &utm_term=door+buzzer+not+working to any of these URLs.
// Turn the test off: set env HL_TEST_OFF=1 in Netlify (no deploy needed beyond the env change).
import type { Config, Context } from "https://edge.netlify.com";
import { ALIASES, INTENTS, NEIGHBORHOODS, type Niche } from "./lib/ad-headline-map.ts";

const TEST = "brooklyn-msg-match-1";
const COOKIE = "aess_hl";
const NICHE_RE = /^\/(door-buzzer-repair|door-buzzer-installation|security-camera-installation|security-camera-repair)-(.+?)(?:\.html)?$/;
const BOT_RE = /bot|crawl|spider|slurp|adsbot|mediapartners|lighthouse|headless/i;

function isAdVisit(p: URLSearchParams) {
  return ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "hl"].some((k) => p.has(k));
}

function findArea(text: string): string | null {
  const t = "-" + text.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-";
  for (const [alias, slug] of Object.entries(ALIASES)) {
    if (t.includes("-" + alias + "-")) return NEIGHBORHOODS.find(([s]) => s === slug)?.[1] || null;
  }
  for (const [slug, name] of NEIGHBORHOODS) if (t.includes("-" + slug + "-")) return name;
  return null;
}

function readCookie(req: Request, name: string) {
  const m = (req.headers.get("cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([AB])"));
  return m ? m[1] : null;
}

export default async (req: Request, context: Context) => {
  if (req.method !== "GET" || Netlify.env.get("HL_TEST_OFF") === "1") return;
  const url = new URL(req.url);
  const m = url.pathname.match(NICHE_RE);
  if (!m || !m[2].includes("brooklyn")) return;
  const p = url.searchParams;
  if (!isAdVisit(p)) return;
  if (BOT_RE.test(req.headers.get("user-agent") || "")) return;

  const niche = m[1] as Niche;
  const rest = m[2]; // e.g. "wingate-brooklyn-ny", "brooklyn-ny", "brooklyn-new-york", "brooklyn"

  // Neighborhood: the page's own neighborhood first (a neighborhood page is about that place),
  // then the campaign / ad group name, then plain Brooklyn.
  const pageArea = rest.endsWith("-brooklyn-ny") ? findArea(rest.slice(0, -"-brooklyn-ny".length)) : null;
  const area = pageArea || findArea(p.get("hl_area") || "") || findArea(p.get("utm_campaign") || "") ||
    findArea(p.get("utm_content") || "") || "Brooklyn";

  const kw = (p.get("utm_term") || p.get("keyword") || "").toLowerCase().replace(/[+_]/g, " ").slice(0, 120);
  const intent = INTENTS[niche].find((i) => !i.match || i.match.test(kw))!;

  const forced = p.get("hl");
  const assigned = readCookie(req, COOKIE);
  const variant = forced === "A" || forced === "B" ? forced : assigned || (Math.random() < 0.5 ? "A" : "B");

  const res = await context.next();
  if (!(res.headers.get("content-type") || "").includes("text/html")) return res;
  let html = await res.text();

  if (variant === "B") {
    const line1 = intent.line1.replace("{AREA}", area);
    const accent = intent.accent.replace("{AREA}", area);
    html = html.replace(/(<h1\b[^>]*id="main-content"[^>]*>)[\s\S]*?(<\/h1>)/i,
      `$1${line1}<br><span class="ac">${accent}</span>$2`);
  }

  const data = JSON.stringify({ hl_test: TEST, hl_variant: variant, hl_niche: niche, hl_intent: intent.id, hl_area: area })
    .replace(/</g, "\\u003c");
  const tag = `<script>(function(){var d=${data};window.__aessHL=d;var n=0;(function r(){var ph=window.posthog;` +
    `if(ph&&ph.register){ph.register(d);ph.capture("ad_landing",d);}else if(n++<60)setTimeout(r,250);})();})();</script>`;
  html = html.includes("</head>") ? html.replace("</head>", tag + "</head>") : html;

  const headers = new Headers(res.headers);
  headers.delete("content-length");
  headers.set("Cache-Control", "private, no-store");
  if (!assigned && !forced) {
    headers.append("Set-Cookie", `${COOKIE}=${variant}; Path=/; Max-Age=2592000; SameSite=Lax; Secure`);
  }
  return new Response(html, { status: res.status, statusText: res.statusText, headers });
};

export const config: Config = {
  path: ["/door-buzzer-repair-*", "/door-buzzer-installation-*", "/security-camera-installation-*", "/security-camera-repair-*"],
};
