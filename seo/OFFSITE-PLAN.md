# Off-site page mirror plan (Anwar, Nov 13 2026)
Rule: every page on abstractenterprisessecuritysystems.com gets its own page on EVERY platform below.
Each off-site page links to its EXACT matching site page (UTM: utm_source=<platform>&utm_medium=<format>&utm_campaign=parasite-seo).
Content is unique per page AND per platform: about the service in that exact area, a different angle every time
(angles used are tracked per service in seo/ANGLE-LOG.md), never copied from the site or another platform, never name-swapped.
Queue + order: seo/gamma-queue.csv (tier 1 hubs -> tier 2 boroughs/counties -> tier 3 neighborhoods). Each platform keeps its own log: seo/<PLATFORM>-LOG.md.

## Platform order (best for AESS first: Google ranking + link value + can be automated)
| # | Platform | Link value | How it's built | Status |
|---|---|---|---|---|
| 1 | Gamma (gamma.app) | TBD (check after indexing on) | Gamma API + Chrome to turn on indexing | LIVE - 176 pages (Nov 28); indexing OFF on all - Claude in Chrome not reachable from the scheduled runs (Nov 14, Nov 15, Nov 16, Nov 17, Nov 18, Nov 19, Nov 20, Nov 21, Nov 22, Nov 23, Nov 24, Nov 25, Nov 26, Nov 27, Nov 28, Nov 29); Nov 28: Gamma now ~24 credits/page and 290 credits left, so batches stop after ~3 pages until credits refill; Nov 29: 290 credits (below the 300 floor) - no pages built, waiting for the monthly refill; Nov 30: still 290 credits (checked via Gamma API /v1.0/me) - no pages built; Chrome still not reachable (Nov 30); Dec 1: still 290 credits (no monthly refill yet) - no pages built; Chrome not reachable (Dec 1); Dec 2: still 290 credits (Gamma API /v1.0/me) - no pages built; Chrome not reachable (Dec 2); Dec 3: still 290 credits (Gamma API /v1.0/me) - no pages built; Chrome not reachable (Dec 3); Dec 4: still 290 credits (Gamma API /v1.0/me) - no pages built; Chrome not reachable (Dec 4); Dec 5: still 290 credits (Gamma API /v1.0/me) - no pages built; Chrome not reachable (Dec 5) |
| 2 | Google Sites | followed | Chrome (one Google Site per service, one page per site page; added as priority Nov 23) | needs Chrome - not reachable from scheduled cloud runs (Nov 24, Nov 25, Nov 26, Nov 27, Nov 28, Nov 29, Nov 30, Dec 1, Dec 2, Dec 3, Dec 4); see seo/GSITES-LOG.md |
| 3 | Blogger (blogspot) | followed | Blogger API (needs Google connection) or Chrome | needs connection (no Composio connection Nov 16; Chrome not reachable from scheduled runs) |
| 4 | WordPress.com | followed | WordPress.com API (Composio needs auth config) | needs setup (no Composio connection Nov 16, Nov 17, Nov 18, Nov 19, Nov 20, Nov 21, Nov 22, Nov 23, Nov 24, Nov 25, Nov 26, Nov 27, Nov 28, Nov 29, Nov 30, Dec 1, Dec 2, Dec 3, Dec 4) |
| 5 | LinkedIn articles | nofollow, ranks strong | Chrome (existing weekday task) | LIVE |
| 6 | Medium | nofollow, ranks strong | Chrome (no account yet) | needs account (not connected Nov 16) |
| 7 | GitHub Pages / Netlify / Cloudflare Pages | followed | GitHub/Netlify/Cloudflare (connected) | guides site LIVE (148 guides after Nov 17 off-site run; see seo/GUIDES-LOG.md) - Nov 18 run could not push: guides repo not in this task's repo access; Nov 19, Nov 20, Nov 21, Nov 22, Nov 23, Nov 24, Nov 25, Nov 26, Nov 27, Nov 28, Nov 29, Nov 30, Dec 1, Dec 2, Dec 3, Dec 4 same |
| 8 | Tumblr | check | API (needs connection) | needs connection (not connected Nov 16) |
| 9 | Substack | nofollow | Chrome | needs account |
| 10 | HubSpot pages | followed | HubSpot (connected) | BLOCKED Nov 16, Nov 17 - connector missing blog scopes (cms.blogs.settings.read, cms.blogs.blog_posts.write, publish); reconnect HubSpot with blog permissions (still blocked Nov 18, Nov 19, Nov 20, Nov 21, Nov 22, Nov 23, Nov 24, Nov 25, Nov 26, Nov 27, Nov 28, Nov 29, Nov 30, Dec 1, Dec 2, Dec 3, Dec 4) |
| 11 | Google Docs published | redirect | Drive (connected) | LIVE - 108 docs (Dec 3); 96 link-shared, the 6 from Dec 2 are PRIVATE because the Drive connector now refuses link sharing (set folder General access to Anyone with the link, or share by hand); "Publish to web" must be switched on by hand (not in connector) |
| 12 | Canva sites / Notion | check | Chrome publish | needs Chrome |
| 13 | Pinterest | nofollow | Pinterest API (connecting) | LIVE Dec 3 - Composio pinterest ACTIVE; 6 queue pins (access control + alarm hubs) on 2 new service boards; Dec 4: 6 more (intercom, cameras, door buzzer, fire alarm, cabling HV/LI), 3 new boards; see seo/PINTEREST-LOG.md |
| 14 | Patch / Nextdoor | local | Chrome, per town (not per page) | needs accounts |
| 15 | Scribd / Issuu / SlideShare / Prezi | varies | PDF per hub/county | planned |

- 2026-11-22 sitemap re-pull: 45 new live service pages added to seo/gamma-queue.csv (cctv-installation x15, elevator-access-control-installation x15, security-cameras x10 = tier 1/2; 2gig-vs-qolsys, doorbird-vs-2n, akuvox-vs-butterflymx = tier 3). Pricing pages, calculators, jobs/careers and utility pages skipped.
- 2026-11-30 sitemap re-pull: 104 new live pages added to seo/gamma-queue.csv (21 tier 1 hubs, 81 tier 2 boroughs/counties, 2 tier 3): condo / co-op / property-management / apartment-building security, condo + co-op security camera installation, Aiphone / Akuvox / Comelit intercom, security-cameras for the 6 Hudson Valley counties, plus co-op-board-intercom-upgrade and condo-intercom-replacement. Price/pricing pages, calculators, jobs and utility pages (free-quote, pay, generate-invoice, sms-consent, about, contact, privacy) skipped. Queue now 2,472 URLs.
