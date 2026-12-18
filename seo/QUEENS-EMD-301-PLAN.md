# securitycamerainstallationqueensny.com — 301 redirect plan for the move off Wix

(Anwar, Dec 17 2026: "Yes." — map every old URL before the Queens site moves, so its old links and rankings carry over.)

Old site crawled Dec 17 2026 (Firecrawl map + scrape). Platform: Wix. 25 URLs.

## Found on the live site today — fix or note before the move
- Indexing is fine (corrected Dec 17 2026, checked through the Wix API and the live page): the homepage itself carries no `noindex`, the site-level and homepage SEO settings have no robots tag, and its pages are showing in search. The `noindex` seen on the first scrape came from embedded third-party widgets (iframes), which don't affect the page.
- 4 embedded Wix apps on the homepage show "App Unavailable", plus an old POWR hit counter: broken widgets, drop them on the new site.
- Old prices on the homepage ($850 new install / $550 upgrade and up) — not Anwar's current prices. The new site uses only prices he sets.
- Phone **718 550-5992** and Cash App are shown — not on Anwar's list of current lines. The new site gets the brand's own Quo number (Dec 13 2026 plan).
- 12 Wix template product pages ("I'm a product") are still live — junk.
- Keep both Google site-verification tags and the Bing `msvalidate.01` tag on the new site's homepage so Search Console and Bing Webmaster history stay attached.

## Redirect map (301 unless marked 410)
New Queens site = camera-only brand (Dec 13 2026). Target paths below assume the same domain; swap in the real paths once the new pages exist. A target that doesn't exist yet → redirect to `/` until it does, then point it at the real page.

| Old URL | Action | New target |
|---|---|---|
| `/` | keep | `/` (same URL — no redirect) |
| `/about-us` | 301 | `/about` |
| `/contact-us` | 301 | `/contact` |
| `/warranty` | 301 | `/warranty` |
| `/plans-pricing` | 301 | the new site's Queens camera pricing page |
| `/copy-of-locations` | 301 | the new site's Queens neighborhoods / areas page |
| `/fire-alarm-installation-ny` | 301 (cross-domain) | https://www.abstractenterprisessecuritysystems.com/fire-alarm-installation-queens-new-york (Queens brand is camera-only) |
| `/blank` | 301 | `/` |
| `/store` | 301 | `/` |
| `/shop` | 410 Gone | template store page |
| `/term-of` | 410 Gone | empty template page |
| `/product-page/i-m-a-product` and `-1` … `-11` (12 URLs) | 410 Gone | Wix template junk — don't pass it on |
| `/sitemap.xml`, `/pages-sitemap.xml` | replace | new site's sitemap at `/sitemap.xml`; resubmit in Search Console + Bing |

## Move-day checklist
1. Build the new pages first; fill in the real target paths above.
2. Point the domain at the new host and load the redirects (Netlify `_redirects` / host redirect rules) the same hour — never leave old URLs 404ing.
3. Test every old URL returns 301 (or 410) to the right target.
4. Search Console: submit the new sitemap, then "Request indexing" on the homepage and main pages; Bing too.
5. Re-check in 2 weeks that Google shows the new URLs.
