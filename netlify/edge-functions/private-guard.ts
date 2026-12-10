// Private-file guard (Dec 3 2026 security pass).
// The site deploys straight from the repo, so internal build files (logs, plans, keyword research,
// deploy folders, zips, markdown notes) sit next to the public pages. _redirects only blocks the
// files someone remembered to list one by one; new ones were going out public (e.g. /seo/*.md).
// This blocks them by folder and file type, so every new internal file is covered automatically.
// Public pages, images, js, css, sitemaps, robots.txt, llms.txt and the IndexNow key file are untouched.
import type { Config } from "https://edge.netlify.com";

export default async () =>
  new Response("Not found", {
    status: 404,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });

export const config: Config = {
  path: [
    // internal file types (nothing public uses these)
    "/*.md", "/*.log", "/*.zip", "/*.toml", "/*.csv", "/*.py", "/*.mjs", "/*.ts", "/*.yml", "/*.yaml",
    "/*.lnk", "/*.env", "/*.sh", "/*.bak",
    // internal folders
    "/seo/*", "/tools/*", "/research/*", "/keywords/*", "/netlify/*", "/plans/*",
    "/.claude/*", "/.agents/*", "/.github/*", "/.git/*", "/.impeccable/*",
    "/d195/*", "/d196/*", "/d197/*", "/d198/*", "/d199/*", "/d200/*", "/d201/*", "/d203/*",
    "/delta193/*", "/delta194/*",
    // repo config files
    "/_redirects", "/.gitignore", "/.gitattributes", "/.env",
  ],
};
