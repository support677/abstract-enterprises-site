// AI-search / social-preview tags, added at the edge (Dec 1 2026, from the GEO audit).
// Like gads-tag.ts, this never edits a page file: it only ADDS tags a page is missing as the page is served,
// so every existing page and every new page the factory builds gets them automatically.
//   1. Open Graph + Twitter card tags (title, description, url, image) built from the page's own
//      <title>, meta description, canonical and hero image — only the ones the page doesn't already have.
//   2. One Organization JSON-LD block with sameAs links to the company's own profiles, so ChatGPT,
//      Google and other AI tools tie the website, both Google Business Profiles and the socials
//      together as one business. Skipped if the page already has it.
import type { Config, Context } from "https://edge.netlify.com";

const SITE = "https://www.abstractenterprisessecuritysystems.com";
const NAME = "Abstract Enterprises Security Systems";
const LOGO = `${SITE}/images/logo.png`;

// The company's own profiles (same links the site footer already uses).
const SAME_AS = [
  "https://g.page/r/CeOVMclhop84EBM", // Google Business Profile, Brooklyn
  "https://g.page/r/Ca_eMyn6_brDEBM", // Google Business Profile, Bronx
  "https://www.facebook.com/abstractenterprise",
  "https://www.instagram.com/security_cameras_new_york",
  "https://www.youtube.com/@openeye0007",
  "https://www.tiktok.com/@andyjeffres515",
  "https://x.com/Abstract00007",
  "https://www.yelp.com/biz/abstract-enterprise-security-systems-brooklyn-4",
];

const ORG_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: NAME,
  url: SITE,
  logo: LOGO,
  telephone: "+1-800-486-0943",
  email: "support@abstractenterprisessecuritysystems.com",
  sameAs: SAME_AS,
});

function esc(s: string) {
  return s.replace(/&(?!(?:[a-z]+|#\d+|#x[0-9a-f]+);)/gi, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function abs(u: string) {
  if (!u) return "";
  if (u.startsWith("//")) return "https:" + u;
  if (/^https?:\/\//i.test(u)) return u;
  return SITE + (u.startsWith("/") ? u : "/" + u);
}

function pickImage(html: string): string {
  // 1) hero video thumbnail from the page's VideoObject schema
  const thumb = html.match(/"thumbnailUrl"\s*:\s*\[?\s*"([^"]+)"/);
  if (thumb) return abs(thumb[1]);
  // 2) first real content image (skip logos, icons, tracking pixels, inline data)
  const body = html.slice(html.indexOf("<body"));
  for (const m of body.matchAll(/<img[^>]+src="([^"]+)"/gi)) {
    const src = m[1];
    if (/^data:|logo|icon|favicon|pixel|badge|\.svg(\?|$)/i.test(src)) continue;
    return abs(src);
  }
  return LOGO;
}

function buildTags(html: string, head: string, reqUrl: URL): string {
  const has = (re: RegExp) => re.test(head);
  const title = (head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || NAME).trim();
  const desc = head.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || "";
  const canon = head.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1] || SITE + reqUrl.pathname;
  const img = pickImage(html);

  const out: string[] = [];
  const og = (p: string, v: string) => {
    if (v && !has(new RegExp(`property=["']og:${p}["']`, "i"))) out.push(`<meta property="og:${p}" content="${esc(v)}">`);
  };
  const tw = (n: string, v: string) => {
    if (v && !has(new RegExp(`name=["']twitter:${n}["']`, "i"))) out.push(`<meta name="twitter:${n}" content="${esc(v)}">`);
  };
  og("type", "website");   // site rule (tools/check_page.py): og:type is always "website"
  og("site_name", NAME);
  og("locale", "en_US");
  og("title", title);
  og("description", desc);
  og("url", canon);
  og("image", img);
  tw("card", "summary_large_image");
  tw("site", "@Abstract00007");
  tw("title", title);
  tw("description", desc);
  tw("image", img);

  if (!html.includes(`${SITE}/#organization`)) {
    out.push(`<script type="application/ld+json">${ORG_JSONLD}</script>`);
  }
  return out.join("");
}

export default async (req: Request, context: Context) => {
  const res = await context.next();
  const type = res.headers.get("content-type") || "";
  if (!type.includes("text/html") || res.status !== 200) return res;

  const html = await res.text();
  const end = html.indexOf("</head>");
  if (end === -1) return new Response(html, res);

  let tags = "";
  try {
    tags = buildTags(html, html.slice(0, end), new URL(req.url));
  } catch (e) {
    console.log("AI-META ERROR", String(e));
  }
  if (!tags) return new Response(html, res);

  const headers = new Headers(res.headers);
  headers.delete("content-length");
  return new Response(html.slice(0, end) + tags + html.slice(end), {
    status: res.status,
    statusText: res.statusText,
    headers,
  });
};

export const config: Config = {
  path: "/*",
  excludedPath: ["/js/*", "/css/*", "/v/*", "/videos/*", "/images/*", "/img/*", "/.netlify/*", "/*.xml", "/*.txt", "/*.json", "/pay", "/pay.html", "/t/*", "/how-to/*"],
};
