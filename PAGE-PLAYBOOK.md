# PAGE-PLAYBOOK.md: what already ranks for Abstract Enterprises, and how new pages copy it

Built Dec 5 2026 from Search Console (page × query) after Anwar sent the "AI marketing engineer" ad (skill #4:
pair your pages with the keywords they rank for and turn the pairs into a playbook). The Render page factory
loads this file right after BRAND.md and ahead of BLUEPRINT.md (`page-runner/factory.py` → `build_request`).
`page-runner/playbook.py` regenerates the data block at the bottom every 30 days. The patterns section is
hand-written and only changes when the data says so.

**Scope:** NEW pages only. No existing page is edited because of this file (Anwar, Nov 28 2026). BLUEPRINT.md,
his keyword lists and BRAND.md still win on every point. This file tells the writer which angles from those
rules have actually earned rankings for us.

## Patterns the data shows (Dec 5 2026, last 90 days)

1. **Hub, borough and county pages carry almost all of our rankings.** 131 pages hold a top-10 non-brand
   query with 40+ impressions. Nearly every one is a hub, borough or county page, a comparison page or a
   building-type page. Neighborhood pages barely show up yet. This supports the standing order: hubs →
   boroughs/counties → neighborhoods.
2. **County and borough pages win the small places they cover.** The Suffolk fire alarm page ranks for
   58 town phrases (Oakdale, Kings Park, West Brentwood and more). The Brooklyn smart home page ranks top 3
   for DUMBO, Cobble Hill, Fort Greene, Park Slope and Brooklyn Heights. The Manhattan smart home page ranks
   for Carnegie Hill. Every county or borough page should work its real towns or neighborhoods into the
   local sections (streets, building stock, town rules) using the research pack, never as a bare list.
3. **Building type and use case win near the top.** Examples: "warehouse security cameras nyc" (pos 1.8),
   "parking lot access control system nyc" (2.7), "smart home installation for co-ops nyc" (4.9),
   "smart home installation condo board nyc" (5.6), "pre war smart home manhattan". Every page needs a
   section for each building type in that area (co-op, condo, pre-war walk-up, brownstone, warehouse,
   storefront, school or church where the research supports it). Building-type × service is the next
   page idea to raise with Anwar. His keyword list comes first.
4. **Comparison pages turn impressions into clicks at the best rate on the site.** "eufy vs ring" and
   "lorex vs reolink" each produced clicks from positions 7–9. Winning shape: the verdict in the first
   two sentences ("X is better if…, Y is better if…"), a quick-answer line with our installed starting
   prices, one comparison table, then one H2 per decision point (storage, monthly cost, doorbell, power,
   privacy, app), ending with "our honest call". Keep building vs pages (Nov 4 2026 rule).
5. **Brand phrases rank, but claims must stay honest.** We rank for "lutron installer brooklyn",
   "control4 dealer westchester county" and "westchester residential crestron installer". Pages can say we
   install those brands. They must **never** say "dealer", "authorized" or "certified" for Lutron,
   Control4, Crestron or Savant: Anwar buys through authorized dealers and is not certified yet (Nov 9 2026).
   Official-partner wording is only for Lorex, Luminys and Reolink.
6. **Cost phrases rank when the price comes first.** Examples: "home automation cost nyc" (pos 2.3),
   "home automation cost new york" (2.4), "smart home pricing nyc" (4.8). Rule 14 (service + area +
   starting price in the first sentence) is the pattern behind this. Keep it on every page that has a price.
7. **Opening lines that rank answer the real decision in plain words.** The Suffolk fire alarm page
   opens with why it's hard there ("approved one town, and often one village, at a time"). Eufy vs Ring
   opens with the decision ("really a choice about where your video lives"). Write the first paragraph as
   the honest answer to the searcher's real question for THIS area, not a welcome line.
8. **Many top-5 positions get no clicks.** Example: "security camera installation nyc" sits at 3.7 with 677
   impressions and 0 clicks. Google is likely answering above us (map pack / AI Overview), but the data
   can't prove why. Not a reason to edit anything. It's a reason the FAQ and the answer-first lines must be
   good enough for AI answers to cite (BLUEPRINT AI-citation rule).

## Writer checklist (factory)

- Open with the honest answer to the area's real decision, plus rule 14's price sentence.
- Work in the real towns and neighborhoods of this area from the research pack (pattern 2).
- Include building-type sections that match this area's building stock (pattern 3).
- Name the brands we install. Never call us a dealer or certified for brands where we aren't (pattern 5).
- When the page has a natural "X or Y" decision, give it a table and a verdict (pattern 4).

## Live data (auto-refreshed by page-runner/playbook.py)

<!-- AUTO:START -->
_Auto-refreshed 2026-12-05 by page-runner/playbook.py from Search Console (last 90 days, non-brand, our page in the top 10, 40+ impressions). 809 winning keyword/page pairs across 131 pages._

### Which kinds of phrases our pages win (by impressions)

| Phrase type | Winning queries | Impressions |
|---|---:|---:|
| service + borough/county only | 360 | 248,673 |
| small-area place name | 291 | 20,566 |
| building type | 78 | 5,689 |
| near me | 45 | 5,419 |
| brand / dealer | 26 | 2,990 |
| cost / price | 15 | 1,451 |
| comparison | 7 | 1,334 |

### Top 25 pages by winning impressions

| Page | Winning queries | Impressions | Clicks |
|---|---:|---:|---:|
| /security-camera-installation-bronx | 74 | 212,302 | 2 |
| / | 77 | 12,860 | 5 |
| /alarm-installation-nyc | 49 | 6,814 | 1 |
| /fire-alarm-installation-suffolk-county-ny | 58 | 3,935 | 0 |
| /security-camera-installation-brooklyn-ny | 30 | 3,682 | 1 |
| /home-automation-installation-brooklyn | 38 | 3,548 | 0 |
| /home-automation-installation-nyc | 41 | 3,436 | 0 |
| /access-control-installation-nyc | 26 | 3,310 | 2 |
| /structured-cabling-installation-nassau-county | 19 | 1,707 | 1 |
| /intercom-installation-long-island-ny | 8 | 1,393 | 0 |
| /fire-alarm-installation-long-island-ny | 19 | 1,205 | 0 |
| /home-automation-installation-manhattan | 15 | 1,185 | 0 |
| /structured-cabling-installation-westchester-county | 15 | 1,177 | 0 |
| /av-sound-installation-rockland-county | 18 | 1,151 | 0 |
| /security-camera-installation-queens | 10 | 1,103 | 1 |
| /eufy-vs-ring | 4 | 936 | 2 |
| /alarm-installation-brooklyn | 9 | 857 | 0 |
| /home-automation-installation-staten-island | 9 | 857 | 0 |
| /home-automation-installation-bronx | 9 | 809 | 0 |
| /intercom-installation-brooklyn-new-york | 4 | 800 | 1 |
| /home-automation-installation-westchester-county | 12 | 781 | 0 |
| /fire-alarm-installation-nassau-county-ny | 11 | 749 | 0 |
| /structured-cabling-installation-rockland-county | 10 | 726 | 0 |
| /intercom-installation-bronx-ny | 4 | 634 | 1 |
| /alarm-installation-manhattan | 3 | 619 | 0 |

### Keyword -> page pairs that got clicks (copy these angles)

| Query | Page | Impr | Clicks | Pos | Type |
|---|---|---:|---:|---:|---|
| eufy vs ring | /eufy-vs-ring | 564 | 2 | 7.1 | brand / dealer, comparison |
| access control nyc | /access-control-installation-nyc | 74 | 2 | 9.6 | service + borough/county only |
| security camera installation brooklyn | / | 606 | 1 | 4.1 | service + borough/county only |
| security camera installation new york | / | 493 | 1 | 6.3 | service + borough/county only |
| cctv installation new york | / | 421 | 1 | 7.9 | service + borough/county only |
| access control installation brooklyn | /access-control-installation-brooklyn | 381 | 1 | 6.4 | service + borough/county only |
| intercom repair bronx | /intercom-installation-bronx-ny | 273 | 1 | 5.7 | service + borough/county only |
| reolink vs lorex | /lorex-vs-reolink | 200 | 1 | 8.6 | brand / dealer, comparison |
| intercom installation brooklyn | /intercom-installation-brooklyn-new-york | 185 | 1 | 4.1 | service + borough/county only |
| lorex vs reolink | /lorex-vs-reolink | 157 | 1 | 8.3 | brand / dealer, comparison |
| security system installation manhattan | / | 142 | 1 | 5.0 | service + borough/county only |
| cctv installation nassau county | /security-camera-installation-nassau-county-ny | 139 | 1 | 4.5 | service + borough/county only |
| home security systems | /security-camera-installation-bronx | 130 | 1 | 5.1 | service + borough/county only |
| security alarm companies near me | /alarm-installation-nyc | 94 | 1 | 5.9 | near me |
| home security camera installation | / | 89 | 1 | 9.1 | service + borough/county only |
| access control installation nassau county | /access-control-installation-long-island | 88 | 1 | 5.4 | service + borough/county only |
| security camera installation | /security-camera-installation-brooklyn-ny | 84 | 1 | 5.1 | service + borough/county only |
| network cabling installation company | /structured-cabling-installation-nassau-county | 80 | 1 | 5.5 | service + borough/county only |
| security camera installation queens ny | /security-camera-installation-queens | 70 | 1 | 4.0 | service + borough/county only |
| cctv camera installation | /security-camera-installation-bronx | 63 | 1 | 1.4 | service + borough/county only |

### Strongest long-tail pairs (top 5, no clicks yet) - examples of phrases to build new pages around

| Query | Page | Impr | Pos | Type |
|---|---|---:|---:|---|
| security camera installation nyc | / | 677 | 3.7 | service + borough/county only |
| cctv camera installation nyc | / | 433 | 3.3 | service + borough/county only |
| cctv camera installation manhattan | / | 392 | 2.6 | service + borough/county only |
| security camera installation new york city | / | 359 | 2.5 | service + borough/county only |
| security camera installation manhattan | / | 333 | 2.0 | service + borough/county only |
| home intercom systems installer - long island, ny | /intercom-installation-long-island-ny | 276 | 3.9 | service + borough/county only |
| affordable security system installation brooklyn heights | /security-camera-installation-bronx | 271 | 1.0 | cost / price |
| security camera installation queens | /security-camera-installation-queens | 271 | 3.0 | service + borough/county only |
| intercom systems long island | /intercom-installation-long-island-ny | 269 | 3.7 | service + borough/county only |
| alarm systems installation - brooklyn ny | /alarm-installation-brooklyn | 254 | 2.9 | service + borough/county only |
| security system installers nyc | /security-camera-installation-bronx | 239 | 1.0 | service + borough/county only |
| low voltage wiring westchester county ny | /structured-cabling-installation-westchester-county | 222 | 3.6 | service + borough/county only |
| access control installer nyc | /access-control-installation-nyc | 221 | 2.4 | service + borough/county only |
| burglar alarm installation manhattan ny | /alarm-installation-manhattan | 219 | 3.2 | service + borough/county only |
| access control installation bronx | /security-camera-installation-bronx | 209 | 2.1 | service + borough/county only |
| intercom installation long island | /intercom-installation-long-island-ny | 202 | 3.2 | service + borough/county only |
| affordable security system installation brooklyn heights | /security-camera-installation-brooklyn-ny | 191 | 2.4 | cost / price |
| surveillance camera installation nyc | / | 186 | 2.5 | service + borough/county only |
| home security system installation brooklyn ny | / | 177 | 3.3 | service + borough/county only |
| home security cameras nyc | / | 163 | 3.6 | service + borough/county only |
| security camera installer manhattan | / | 161 | 2.9 | service + borough/county only |
| cctv and home automation installation services | /home-automation-installation-nyc | 156 | 4.1 | service + borough/county only |
| home automation staten island | /home-automation-installation-staten-island | 156 | 3.1 | service + borough/county only |
| smart home installer brooklyn | /home-automation-installation-brooklyn | 154 | 3.3 | service + borough/county only |
| parking lot access control system nyc | /access-control-installation-nyc | 152 | 2.7 | building type |
| warehouse security cameras nyc | /warehouse-security-camera-installation-nyc | 149 | 1.8 | building type |
| camera installation near me | /security-camera-installation-brooklyn-ny | 137 | 5.0 | near me |
| biometric access control installation nyc | /access-control-installation-nyc | 130 | 2.9 | service + borough/county only |
| smart home installation staten island | /home-automation-installation-staten-island | 130 | 3.4 | service + borough/county only |
| smart home installation brooklyn | /home-automation-installation-brooklyn | 124 | 4.9 | service + borough/county only |
| fire detector installation oakdale | /fire-alarm-installation-suffolk-county-ny | 119 | 4.1 | small-area place name |
| cctv and home automation installation services | /home-automation-installation-brooklyn | 115 | 4.5 | service + borough/county only |
| security camera installation brooklyn ny | / | 110 | 3.9 | service + borough/county only |
| structured cabling contractor rockland county ny | /structured-cabling-installation-rockland-county | 108 | 3.8 | service + borough/county only |
| cctv installation near me | /security-camera-installation-bronx | 107 | 2.9 | near me |
| structured cabling contractor queens ny | /structured-cabling-installation-queens | 107 | 3.7 | service + borough/county only |
| smart home installation the bronx | /home-automation-installation-bronx | 106 | 2.0 | service + borough/county only |
| smart home installation carnegie hill | /home-automation-installation-manhattan | 106 | 3.2 | small-area place name |
| smart home installer staten island | /home-automation-installation-staten-island | 106 | 2.3 | service + borough/county only |
| smart home installation dumbo brooklyn | /home-automation-installation-brooklyn | 103 | 2.4 | small-area place name |
<!-- AUTO:END -->
