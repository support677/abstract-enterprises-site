> ## ⛔ OWNER FREEZE — Nov 28 2026 (Anwar Timothy) — OVERRIDES EVERYTHING BELOW
> **Do not edit, rewrite, refresh, rebuild, retitle or "optimize" ANY existing page on this site.** No title, meta description, H1, intro, body, FAQ, schema or internal-link changes to pages that already exist. This applies to the Daily GSC zero-click keyword optimizer, the Weekly page decay refresh, the page factory "Max daily" rebuilds, SEO fixes and every other automated job.
> Anwar's words: "Don't touch my shit. My pages were built to my blueprint." If a search term gets impressions with no clicks, the answer is a NEW page for that term (only if no existing page already ranks for it), never an edit to an existing page.
> Existing pages may be changed ONLY when Anwar asks for that specific change in chat. A job that would change an existing page must stop, log what it wanted to do in seo/PROPOSED-EDITS.md, and make no change.

# Abstract Enterprises Site — Page Blueprint

**Owner:** Anwar Timothy
**Status:** v2.1 (canonical, single source of truth)
**Scope:** every service × area page on `abstractenterprisessecuritysystems.com`
**Last revised:** 2026-11-19 (§15 AI-search items)

> Any AI session, contractor, or human touching this site reads this file FIRST. No exceptions. Pages built without compliance to this blueprint are rejected and rebuilt.

---

## 1. The Hard Rules (non-negotiable)

1. **No find-and-replace city swaps.** Ever. Every page is written from scratch with research specific to that neighborhood/county.
2. **Real local research first.** All 7+ research sources (§3) must be searched BEFORE writing a single line of HTML. No exceptions.
3. **Every neighborhood, landmark, street, building, and stat must be REAL and LOCAL.** No invented landmarks. No stat that didn't come from a source.
4. **100% unique Q&A/FAQ per page.** Zero duplicate questions across pages in the same silo. Every answer written from scratch.
5. **Title ≤ 60 characters.** Hard cap.
6. **Mandatory post-build audit (§7) before file delivery.** Never skip.
7. **Cumulative deploy zips.** Pages ship as `site-rebuild-N.zip`, never as scattered files.
8. **GBP routing (§8) is enforced on every page.** Wrong GBP = page rejected.
9. **Silo cross-links on every sibling page.** Service-correct, area-correct. No wrong-service blocks.
10. **No reuse of body content across pages**, including the "Why X Properties Need Y" intro, FAQ, landmarks, packages, or process — all rewritten per neighborhood.
11. **Never delete or rename a page (Anwar, Nov 14 2026).** Builders and rebuilds only ADD or IMPROVE. A rebuild overwrites the page in place at the same URL. Duplicates/overlaps get flagged to Anwar, not removed. A deletion happens only with Anwar's explicit OK, and that commit message must contain `[anwar-approved-delete]` — otherwise `.github/workflows/page-guard.yml` puts the page straight back.
12. **Never "AESS" on the site (Anwar, Nov 14 2026: "No AESS").** Nobody Googles "AESS". Every visible word, title, meta, alt/title/caption, schema and video text says "Abstract Enterprises Security Systems" (or "we/our/us"); titles drop the brand suffix rather than abbreviate it. Only hidden form `from_name` values and file paths may still contain it.
13. **Fire alarm pages: no prices, no packages, no CCTV (Anwar, Nov 15 2026).** Fire alarm work is mainly commercial and every system starts with engineer-designed, sealed drawings, so a `fire-alarm-*` page never shows a fixed price, price range, "from $X", cap, package card, monthly monitoring price, bundle saving, or price schema (`Offer`, `OfferCatalog`, `priceRange`). On fire alarm pages §14 becomes "How Fire Alarm Installation Is Priced in [Area]" (design and sealed drawings → filing with the FDNY or local authority → install to the approved plans → acceptance test; quoted in writing per building after an on-site survey) and §15 is left out. Fire alarm and CCTV are separate systems that do not integrate: never bundle, combine or cross-sell cameras on fire alarm pages, and never use camera or network photos as fire alarm figures. Use the fire alarm image set in `images/fire-alarm-installation/fire-alarm-installation-*.webp`. Government fees and penalties (FDNY filing fees, HPD detector charges, fines) may still be quoted with their source. Every fire alarm page weaves the full keyword list in `keywords/fire-alarm-installation.md` naturally through the content with the page's area as geo modifier (Anwar, Nov 14 2026) — never as a keyword block — and covers NFPA 72 commercial / code-required buildings only (no burglar alarm, no single- or two-family home content), with the per-jurisdiction approval steps in DAILY-RUN.md.
14. **AI-search items on every new page and every rebuild (Anwar, Nov 19 2026).** Answer-first sentence with the area's starting price, `Service` + `BreadcrumbList` schema filled in as §15 says, a visible "Last updated" date matching `dateModified`, and Open Graph + Twitter tags. Prices come only from that area's price page. `tools/check_page.py` fails a page missing any of them. Full spec in §15.
15. **Every photo and every video frame shows the service the page sells (Anwar, Dec 7 2026: "you did some alarm kinetic videos and you got pictures of cameras").** Look at each photo before using it. Mag lock pages show mag locks (and the keypad/exit button/power supply in the package); alarm pages show alarm panels, keypads, sensors and sirens; intercom pages show intercoms — never cameras or another service's gear. Borrowed photos must also pass this check; if the silo has no photos that genuinely show the service, ask Anwar for photos instead of borrowing ones that don't match. No flyers or images with prices or phone numbers baked in on web pages. Mag lock photos live in `images/mag-lock-installation/mag-lock-installation-mag-lock-*.webp` (16 approved Dec 7); never use anything in a `_wrong-service-do-not-use` folder. `tools/hero-video/hero_video.py` drops camera photos from non-camera videos automatically.

---

## 2. Detection Patterns That Mean "Cloned" (auto-reject)

A page is rejected if any of these are true:

- File size within ±2KB of another page in the same silo (size-cluster = clone signature).
- Two non-sibling pages share an identical FAQ question.
- Landmarks section reuses a landmark on a page where that landmark is geographically wrong.
- A page's silo cross-link block links to a different service's siblings (e.g. fire-alarm page linking to alarm-installation siblings).
- A page named `*-bronx-ny.html` contains "All 76 Brooklyn Neighborhoods" or any Brooklyn-only block.

---

## 3. Mandatory Research Sources (search BEFORE writing HTML)

Search all of these for the specific neighborhood/county before drafting:

| # | Source | What to extract |
|---|---|---|
| 1 | Reddit (r/[neighborhood], r/Brooklyn, r/AskNYC, etc.) | Real resident concerns, complaints, slang, recent incidents |
| 2 | Google PAA (People Also Ask) | Top 8-12 questions for "[service] [neighborhood]" |
| 3 | PASF (People Also Search For) | Related queries / lateral keywords |
| 4 | Answer the Public | Question fan-out for service+area |
| 5 | AI Overview (Google SGE) | What Google's AI says about the topic — write a "Reality Check" section |
| 6 | Area landmarks | Real streets, parks, buildings, transit, schools, military bases |
| 7 | Area-specific use cases | What types of buildings/properties dominate (row houses, co-ops, brownstones, ranches, estates, commercial strips) |
| 8 | Bing & DuckDuckGo (v2.1) | Cross-check that Google isn't the only signal |
| 9 | Local news outlets (v2.1) | Recent news mentioning the neighborhood/service category |
| 10 | Hyperlocal outlets (v2.1) | Patch, BKReader, Bronx Times, neighborhood blogs |
| 11 | Yelp reviews (v2.1) | What residents complain about / praise re: similar services |
| 12 | Social pulse — last 30 days, ranked by engagement (Dec 7 2026) | Reddit (upvotes/comments), X (likes/reposts), YouTube (views/likes), TikTok (views/likes), Hacker News (points/comments), Polymarket (volume) for the service + area. Mine the most-engaged posts for pain points, angles and FAQ questions people are asking right now. Never copy wording, never name posters. Pulled automatically by the Render page factory (`page-runner/pulse.py`, cached 7 days per service × borough/county) |

Rule: if any of these comes back empty for the neighborhood, document it in the page draft notes — don't fabricate to fill the gap.

---

## 4. Page Structure — v2.0 Spec (22 elements, all required)

Section order is fixed. Section labels (the small uppercase eyebrow text above each H2) are fixed. Content inside each section is unique per page.

### Head + Hero (elements 1–3)

1. **`<title>`** — `[Service] [Neighborhood] [Borough] NY`. ≤ 60 chars.
2. **`<meta description>`** — 150-160 chars, must mention the neighborhood + 2 specific local hooks (e.g. "row houses, co-ops").
3. **`<link rel="canonical">`** — `https://www.abstractenterprisessecuritysystems.com/[slug]` (no trailing slash, no `.html`).

### Hero Section (element 4)

H1 format: `[Service]<br>Installation in<br><span class="ac">[Neighborhood]</span>`
Hero includes:
- Pre-headline badge (e.g. "TRUSTED LOCAL INSTALLER")
- Subhead (1.12rem, max 640px) — neighborhood-specific value prop
- Two CTAs side-by-side: primary (red) "Get Free Quote", outline "Call (XXX) XXX-XXXX"
- Inline lead-capture mini-form on the right (name, phone, service dropdown, message, SMS consent checkbox, submit)
- Stats bar (4 cells): `25+` Years Experience · `✓` Same-Day Estimates · `100%` Licensed & Insured · `$0` Monthly Fees

### Body Sections (elements 5 through 20)

Sections appear in this order. Eyebrow label / H2 title pattern shown:

| # | Eyebrow | H2 pattern | Required content |
|---|---|---|---|
| 5 | `THE NEIGHBORHOOD` | "Why [Neighborhood] Properties Need [Service]" | Real local concerns from research (Reddit/news). 3-4 paragraphs. Reference specific building types and resident pain points. |
| 5.5 | (cont.) | (subsections inside §5) | Bullet list of 4-6 real local stats / facts. |
| 6 | `WHAT WE INSTALL` | "[Service] Services in [Neighborhood]" | 3-column service card grid (.sc): 6+ specific services with neighborhood-relevant context. |
| 7 | `BUILDING SPECIALISTS` | "[Service] for [Neighborhood]'s Architecture" | Building-type cards (.cc): row houses, co-ops, brownstones, ranches, multi-family — whatever's true for the area. |
| 7.5 | (cont.) | (subsections inside §7) | Material/method specifics per building type. |
| 8 | `COMMERCIAL [SERVICE]` | "Business [Service] in [Neighborhood]" | Commercial block: name 4-6 real local commercial corridors, what businesses operate there. |
| 8.5 | (cont.) | (subsections inside §8) | Compliance callouts (NYC Building Code, FDNY, ADA) where relevant. |
| 9 | `YOUR QUESTIONS ANSWERED` | "[Service] in [Neighborhood]: Questions Answered" | 12-14 H2 sub-questions, each with 2-3 sentence answer. All neighborhood-specific. **100% unique across silo.** |
| 10 | `EQUIPMENT` | "Types of [Service] We Install" | Equipment grid (.sc): 6+ equipment categories with neighborhood-relevant use cases. |
| 10.5 | `AI OVERVIEW REALITY CHECK` | "What AI Gets Wrong About [Service] in [Neighborhood]" | **800–1,200 words.** 7 H3 subsections. Each H3 has 3 paragraphs. Quote the AI Overview claim, then correct it with local field reality. |
| 11 | `GET IN TOUCH` | "Request a Free Quote" | Full quote form (name, phone, email, service, message, SMS consent). |
| 12 | `HOW IT WORKS` | "Our Installation Process" | Numbered process cards (.pc): 4-6 steps. Dark section (.sd). |
| 13 | `COVERAGE AREA` | "[Service] Near [Neighborhood]'s Landmarks" | Landmark cards (.lcard): 6 real landmarks with 1-line description each. Plus a "We also serve [4 adjacent neighborhoods]" line. |
| 14 | `PRICING` | "[Service] Cost in [Neighborhood]" | Pricing table or 3-card pricing grid. Local pricing (use area multiplier — see §9). **Fire alarm pages: no prices — see Hard Rule 13.** |
| 15 | `SHOP OUR SYSTEMS` | "[Service] Packages & Pricing" | 3 package cards: starter / standard / premium with $ amounts. **Not on fire alarm pages (Hard Rule 13).** |
| 15.5 | (cont.) | (subsections inside §15) | BYOE labor-only option callout where applicable. |
| 16 | `COMPLETE SERVICES` | "Every [Service] Service in [Neighborhood]" | Dark section grid linking out to related services on this site. |
| 17 | `FAQ` | "[Neighborhood] [Service] FAQ" | 8-12 FAQ items in accordion (.fc/.fi). **Different from §9.** |
| 18 | `FAQ Schema` | (no visible H2) | `application/ld+json` `FAQPage` schema reflecting §17 questions. |
| 19 | `ALL AREAS SERVED` | "[Service] Across [Borough] Neighborhoods" | Silo cross-link block — links ONLY to other [same service] [same borough] pages (sibling-correct). |
| 20 | (footer + GBP) | — | Footer with NAP (per §8 routing), GBP schema (`LocalBusiness`), social links. |

---

## 5. v2.1 Additions (elements 21–39)

These are added on top of the v2.0 structure. Some still have unconfirmed specs — flagged below. **Anwar to review and confirm specs before I treat them as locked.**

| # | Element | Spec status |
|---|---|---|
| 21 | **Field Notes** — short technician sidebar/callout with a real install anecdote from this neighborhood | spec needs confirmation |
| 22 | **Author / Person schema** — `Person` schema for Anwar with credentials, license # | spec needs confirmation |
| 23 | **Freshness stamp** — visible "Last updated [Month D, YYYY]" + the same date as `dateModified` in schema, refreshed whenever the page changes (see §15.3) | confirmed (updated Nov 19 2026) |
| 24 | **Comparison subsections** — "[Service] vs [Alternative]" comparison table inside §10 | spec needs confirmation |
| 25 | **Embedded YouTube short** — silent autoplay neighborhood install short, 30-60s | spec needs confirmation (URL source TBD) |
| 26 | **Schema stack** — `Service` + `AggregateRating` + `HowTo` JSON-LD blocks alongside `FAQPage` | confirmed structure, ratings source TBD |
| 27 | **Instant Action Block** — sticky "Call now / Text now / WhatsApp" floating action bar | confirmed |
| 28 | **Emergency / Repair Capture** — top-of-page red banner for emergency repair pages only | confirmed |
| 29 | **Mid-page CTA reinforce** — secondary CTA between §10 and §11 | confirmed |
| 30 | **Cross-sell signals** — sidebar/inline "Customers in [Neighborhood] also got [Other Service]" | spec needs confirmation |
| 31 | **Alt + filename SEO (Anwar, Dec 4 2026)** — every image's alt = ONE keyword from Anwar's keyword list for that service + the neighborhood (e.g. "Burglar alarm installation East Meadow"); title = same keyword "in <Neighborhood>, <Borough/County>". A different keyword on every photo of a page, rotated so no two pages share the same set. Never describe what is happening in the photo. Filename stays slug-style service+neighborhood. The Render page factory applies this in code (factory.keyword_alts). | confirmed |
| 32 | **Answer-first block** — the target keyword's answer in the first 100 words of visible body copy (see §12.1) | confirmed (Nov 1 2026) |
| 33 | **Proof numbers** — real AESS numbers replace vague claims; proof strip under the hero (see §12.3) | confirmed (Nov 1 2026) |
| 34 | **Keyword placement** — target keyword in title, URL slug, H1 and the start of the first body sentence (see §12.2) | confirmed (Nov 1 2026) |
| 35 | **TBD** | pending |
| 36 | (reserved) | — |
| 37 | **TBD** | pending |
| 38 | (reserved) | — |
| 39 | (reserved) | — |
| 40 | **TBD** | pending |
| 41 | **TBD** | pending |

---

## 6. Title & Meta Constraints

- `<title>` **≤ 60 chars** — hard cap. Audit fails if over.
- `<meta description>` **150-160 chars** — under 150 is too short, over 160 truncates in SERP.
- H1 must contain the service + neighborhood (no exact duplication of `<title>`).
- One H1 per page. Every other heading is H2 or H3.
- Canonical URL must use `www.` and must NOT include `.html`.

---

## 7. Mandatory Post-Build Audit (run BEFORE delivery)

Audit fails any of these → page goes back to rebuild, not to deploy:

- [ ] Elements 1, 2, 3 present in `<head>` and hero
- [ ] Elements 4, 5, 5.5, 6, 7, 7.5, 8, 8.5, 9, 10, 10.5, 11, 12, 13, 14, 15, 15.5, 16, 17, 18, 19, 20 visible in body
- [ ] Title ≤ 60 chars
- [ ] Silo cross-link block (§19) links only to same-service, same-borough siblings
- [ ] Keywords used naturally (Nov 9 2026, replaces the old "87 keywords × 3 geo modifiers" density check): main keyword in title, URL, H1 and first sentence; Anwar's keyword list covered where it reads naturally; no keyword counting, no repeated phrase runs (Google has no preferred keyword density, and stuffing lowers AI citations)
- [ ] FAQ (§17) and Q&A (§9) have ZERO duplicate questions across silo
- [ ] Every neighborhood/landmark/street is REAL and verifiable
- [ ] FAQ schema (§18) matches FAQ section (§17)
- [ ] Sitemap entry added
- [ ] Mega-nav dropdown entry added
- [ ] Canonical correct (www, no .html)
- [ ] GBP schema matches §8 routing for this area
- [ ] Page passes file-size cluster check (not within ±2KB of any sibling)
- [ ] All v2.1 elements that apply to this page type are present
- [ ] §12 checks pass: answer in first 100 words, keyword in title/slug/H1/first sentence, proof strip uses real numbers only, page links to its silo target page (§12.4)
- [ ] §15 AI-search items pass (`tools/check_page.py` checks them): answer-first sentence with the price-page starting price, Service + BreadcrumbList schema, "Last updated" = `dateModified`, Open Graph + Twitter tags, no price below the price page

**Publish gate (added Nov 9 2026, from the search & AI visibility audit — any hit = rejected):**

- [ ] No internal marketing sections: nothing titled "Content & Ad Angles", "Viral Hooks", "User-Generated Content", "UGC Angles" or any other social/ad playbook
- [ ] No builder notes: no "build environment", "could not capture/open/view Google", "not reachable from our", or other text describing how the page was researched or what the builder couldn't access
- [ ] No bold keyword runs (3+ bolded search phrases in one paragraph) and no "near me" keyword-list blocks
- [ ] Review count/rating, monitoring prices, alarm brands (2GIG) and phone lines match the single source of facts, the same on every page
- [ ] No offer of client references — point to Google reviews instead
- [ ] Office addresses stated correctly: 1282 Troy Ave, Brooklyn (never placed "in" the page's neighborhood) and 460 E Fordham Rd, Bronx
- [ ] Passes the ranking-principles final check: answers the query in sentence one, has 3+ things the top 5 results don't, shows first-hand proof, 2+ real sourced stats, 1 real quote

---

## 8. GBP Routing (mandatory)

Brooklyn GBP (1282 Troy Ave, 11203) handles:
- NYC hub pages
- Brooklyn (all 76 neighborhoods)
- Staten Island
- Long Island (Nassau + Suffolk)

Bronx GBP (460 E Fordham Rd) handles:
- Bronx (all neighborhoods)
- Manhattan (all neighborhoods)
- Queens (all neighborhoods)
- ALL Hudson Valley counties (Westchester, Rockland, Orange, Putnam, Dutchess, Ulster)

Wrong GBP on a page = rejected.

**Real profile maps only (Anwar, Dec 29 2026).** Any Google map on the site is an embed of our own Google Business Profile, never a street-address pin or an invented place ID.
- New pages do NOT add their own map: `js/mega-nav.js` puts the right office's profile map above the footer on every page, using the routing above, and loads it only when scrolled to.
- Links to an office use its profile (CID) link. Brooklyn: `https://www.google.com/maps?cid=4080158328291956195`. Bronx: `https://www.google.com/maps?cid=14103864433939046063`. A link that shows the Bronx address must never open the Brooklyn profile.
- `tools/check_page.py` fails a page with a fake map or the wrong profile link.

---

## 9. Area Pricing Multipliers (relative to Brooklyn base = 1.00×)

| Area | Multiplier | Notes |
|---|---|---|
| Brooklyn | 1.00× | base |
| Bronx | 1.00× | parity |
| Manhattan | 1.25× | high cost / access |
| Queens | 1.05× | |
| Staten Island | 1.10× | Verrazano surcharge |
| Long Island (Nassau) | 1.15× | |
| Long Island (Suffolk) | 1.20× | |
| Westchester | 1.25× | |
| Rockland | 1.30× | |
| Orange | 1.40× | West Point/Stewart Airport |
| Putnam | 1.45× | rural-luxury estates |
| Dutchess | 1.53× | IBM cleanroom protocols |
| Ulster | 1.53× | Woodstock audiophile baseline |

---

## 10. Process — How a Page Gets Built

1. **Receive URL.** Confirm slug, service, neighborhood, area, GBP routing.
2. **Run all 7+ research sources (§3).** Save findings to a local notes block. No HTML yet.
3. **Confirm research is sufficient.** If any source came back empty, document it.
4. **Draft body content per element spec (§4 and §5).** 100% unique. No reuse from sibling pages.
5. **Write HTML** following the canonical structure.
6. **Run post-build audit (§7) end to end.**
7. **Add to cumulative deploy zip** (`site-rebuild-N.zip`).
8. **Deliver to Anwar with the audit checklist filled in.**

---

## 11. Things That Are NOT Part of the Blueprint (and never have been)

- "All 76 Brooklyn Neighborhoods" link block on a non-Brooklyn page.
- Reusing the Bay Ridge body on any non-Bay-Ridge page.
- Linking the wrong service silo (e.g. fire-alarm page linking to alarm-installation siblings).
- Using a placeholder phone number, address, or license number.
- Skipping research sources because the neighborhood is "small" or "obvious."

---

## 12. SEO Plays (added Nov 1 2026 — from Dino Hawari / freeseoknowledge.com, approved by Anwar)

Only plays AESS wasn't already running were added. Already covered elsewhere: content refresh = the daily "GSC zero-click keyword optimizer" task.

### 12.0 SILO RULE — owner's rule, never changes (Anwar, Nov 28 2026)
- Every service is its own silo, and repair and installation are separate silos (two different intents). Intercom repair is one silo, intercom installation is another; CCTV installation is its own silo, separate from security camera installation. Same for every service.
- Links only go UP the silo, inside the same service: neighborhood page -> its borough/county page -> its hub. Hubs: NYC (Manhattan, Brooklyn, Queens, Bronx, Staten Island), Long Island (Nassau, Suffolk), Hudson Valley (Westchester, Rockland, Orange, Putnam, Dutchess, Ulster).
- Never link sideways into another service's or intent's silo (no installation -> repair links, no camera -> CCTV links) and never work another silo's keywords into a page.
- The Nov 23 2026 "repair vs installation" cross-linking (old §12.0) was done without the owner's OK and has been reverted. Do not redo it.

- SECURITY CAMERAS silo (Anwar, Nov 28 2026): the `security-cameras-*` pages (NYC, Long Island, Hudson Valley hubs + Manhattan, Brooklyn, Queens, Bronx, Staten Island, Nassau, Suffolk, Westchester, Rockland, Orange, Putnam, Dutchess, Ulster) are their own silo for SELLING security cameras (buy intent, equipment store). Unique content only about the cameras themselves. NO installation content or "installed" offers, NO repair content, no links into the installation or repair silos. Borough/county pages link up to their hub (security-cameras-nyc / -long-island / -hudson-valley) only.

### 12.1 Answer first (element 32)
- Within the first 100 words of visible body copy (directly under the hero subhead), a 2–3 sentence **"Quick answer"** box that answers the page's search intent outright: what it costs in this area (area price range per §9 / [[aess-pricing]] rules — never an invented price), what's included, how fast we book.
- Product/package pages: a 2–3 sentence summary of features + benefits placed right under the title.
- Plain text, no fluff, no question restated. It must read as the answer Google or an AI overview would quote.

### 12.2 Keyword placement (element 34)
- The page's one target keyword appears in: `<title>`, URL slug, H1, and **the opening words of the first body sentence**.
- Natural phrasing only — no stuffing, no repeating it in every H2.

### 12.3 Proof numbers, not vague claims (element 33)
- Never write vague claims ("fast, reliable service," "we help you grow," "trusted by many"). Swap each for a real number.
- **Approved AESS facts (Anwar, Nov 1 2026):**
  - **25+ years in security**: Anwar has worked in the industry since 2000 and has owned the business since 2002. The corporation (Abstract Enterprises Security Systems, Inc.) was formed in 2018 — use 2002 for "in business since," never 2018. The existing hero stat "25+ Years Experience" is accurate; keep it.
  - **Thousands of jobs completed** — say "thousands"; do NOT print an exact count until Anwar gives one.
  - **Booked within 2 hours** of a request (booking/response time — never promise same-day installation).
  - **Google reviews:** pages keep the rating/count that tools/check_page.py enforces (currently 4.7★ / 201 in the stats bar and AggregateRating schema). Live counts as of Nov 1 2026 are Brooklyn GBP 212 reviews 4.6★ and Bronx GBP 181 reviews 4.7★ (Local Falcon); switching pages to live per-GBP counts is pending Anwar's OK and must be done in check_page.py, page-runner/factory.py and the pages together, never on one page alone.
- Proof strip directly under the hero stats bar: `Owner-operated since 2002 · Thousands of jobs completed · Booked within 2 hours` (the rating stays in the stats bar so the two never disagree).
- Never invent numbers, percentages, guarantees, "24/7," or customer counts. If a number isn't on this list, ask Anwar.

### 12.4 Internal links (follow the §12.0 silo rule)
- A new page links up to its parent in its own silo (neighborhood -> borough/county -> hub). No cross-silo links.
- Existing pages are never edited to add links (OWNER FREEZE at the top of this file). The old "link every relevant page to one target page" play and the daily GSC task that maintained it are cancelled.

### 12.5 Comparison pages (new page type)
- "X vs Y" pages pull high-buying-intent traffic (example: one SaaS vs-page is worth ~9× its "what is X" guide). Build them as their own page type.
- Only build pairs people actually search — never every brand against every brand (unsearched pairs end up "crawled – not indexed"). One page per pair; the reversed order ("Reolink vs Lorex") is mentioned on the same page, never a second page.
- H1 is the exact search phrase plus the question: `Lorex vs Reolink: Which Security Camera System Is Better?` Title ≤60: `Lorex vs Reolink (2026): Which Camera System Wins?` URL `/lorex-vs-reolink`. First sentence opens with "Lorex vs Reolink" and gives the verdict.
- One hub page, `/best-security-camera-brands`, covers every brand AESS carries and links down to every vs-page; every vs-page links back up to the hub (§12.4).
- Installer angle every review site lacks: real AESS job photos, the honest call ("fine for DIY" vs "holds up better wired"), and "We install both — here's what we'd put on your property" with the area price.
- First batch (Nov 1 2026): hub · Lorex vs Reolink · Lorex vs Swann · Ring vs Arlo · Ring vs Nest · Eufy vs Ring · Hikvision vs Dahua · UniFi Protect vs Hikvision · ADT vs SimpliSafe vs local licensed installer · 2GIG vs Qolsys · DoorBird vs 2N · Akuvox vs ButterflyMX. Before writing each one, confirm real search demand (Search Atlas/OTTO keyword data or a live SERP check); if a pair has none, skip it and note why in DAILY-LOG.md.
- Structure: answer-first verdict (§12.1) → side-by-side table (resolution, storage/NVR, app, subscription fees, smart-home fit, best for) → who should pick which → "We install both — installed price in your area" → checkout/quote CTA → FAQ + FAQPage schema.
- Rules: compare brands against each other — never put AESS prices next to a retail or manufacturer store price. Brands AESS carries/partners with get installed pricing per [[aess-pricing]]; quotes still default to the non-branded system. Real specs only (pull from manufacturer pages with Firecrawl), real product photos only. Link each comparison page to both brands' service pages and the matching hub (§12.4).
- Add them to PAGE-QUEUE.md and build them in the normal 3-at-a-time page flow.

### 12.6 Next-year pages (Anwar, Nov 2 2026)
- Publish "[year+1]" versions early: "Best Security Cameras of 2027", "Best Video Intercom for NYC Buildings 2027", "Lorex vs Reolink (2027)". The first good page usually takes the top spot and keeps it.
- Same rules as §12.5 (real specs, real photos, no AESS-vs-retail price comparisons). Each December, update the year in title/H1/first sentence and refresh the specs — never leave a stale year live.

## 13. Off-site plays — borrow trusted sites' authority (Anwar, Nov 2 2026)
Every off-site piece follows this blueprint: Anwar's keyword list (§ keywords/<service>.md), answer in the first line, real AESS facts only (§12.3), real job photos, and a link back to the matching AESS page (§12.4 target page).

### 13.1 LinkedIn articles
- One article per service × area (same order as the pages: hub → borough/county → neighborhood), under 330 words, the answer in the first line, keyword in the title.
- Posted from Anwar's / AESS's own LinkedIn, links to the matching site page. LinkedIn is a top source for Gemini and Google AI Overviews.

- **LinkedIn → email funnel (Anwar, Nov 2 2026):** besides the SEO articles, 4 educational posts a week aimed at commercial buyers (property managers, boards, landlords, GCs, businesses), plus 1 post a week promoting the newsletter/lead magnet. Every new subscriber gets a 6-email sequence: story, problems we solve, best real results, then the pitch on the last email. Full plan: Aess-housecall-connector plans/LINKEDIN-EMAIL-FUNNEL.md.

### 13.2 Real research on Zenodo
- Only genuine studies built from real data (never a sales piece dressed as research — Zenodo removes those).
- First study: "Broken building intercoms in NYC — HPD intercom violations and 311 buzzer complaints by borough and neighborhood, 2020–2026" from NYC Open Data. Methods + data tables + charts; cite it from the intercom and door-buzzer pages. The same data doubles as the landlord lead list.

### 13.3 Reddit answers
- Answer real questions in local and niche subs (r/AskNYC, r/Brooklyn, r/Bronx, r/Queens, r/longisland, r/homesecurity, r/HomeImprovement, neighborhood subs) with a genuinely helpful answer first.
- Always disclose: "I own a security company in NYC (Abstract Enterprises Security Systems)." Approved by Anwar. Never post as a fake customer, never use multiple accounts, follow each subreddit's self-promotion rules. Link to an AESS page only when it actually answers the question.
- Use the questions found here as FAQ material for the pages (§ research table).

### 13.4 Gamma decks — lowest priority
- Allowed but last: Google demotes thin third-party-hosted pages ("site reputation abuse"). Only build a deck if it carries real, unique content and links back to the target page.

### 13.5 Social platforms
- See Anwar's social search plan (Facebook, Instagram, YouTube, TikTok) in support677/Aess-housecall-connector `plans/SOCIAL-SEARCH-PLAN.md` — same structure, same blueprint, content sized to each platform.

### 13.6 Medium articles (added Nov 4 2026, Anwar)
- AI tools (ChatGPT, Perplexity, Gemini) cite Medium often. One article per published site page, same order as the pages (comparison pages and hubs first, then borough/county, then neighborhood).
- Not a copy of the page: a 600–1,000-word original article — answer in the first line, keyword in the title, one comparison table where it fits, real AESS job photos, real AESS facts only (§12.3), link to the matching site page (§12.4 target page).
- Publish as AESS / Anwar Timothy. If an article reuses page text, set the canonical link to the site page (Medium's "Import a story" does this automatically).
- No API: Medium closed new integration tokens and Composio has no Medium toolkit. Post through Anwar's Chrome ("ABSTRACT" browser, signed in to Medium) per his Playwright/browser rule. Log each article (date, title, Medium URL, site page) in seo/MEDIUM-LOG.md.

### 13.7 Quora answers (added Nov 4 2026, Anwar)
- Answer real questions people ask about security cameras, intercoms/door buzzers, access control, alarms, cabling and TV mounting in NYC, Long Island and the Hudson Valley. Same rules as Reddit (§13.3): genuinely helpful answer first, disclose "I own a security company in NYC (Abstract Enterprises Security Systems)", link to an AESS page only when it actually answers the question, never post as a fake customer or from multiple accounts.
- Lead/DIY rule still applies: give the decision/buying answer, not step-by-step install or troubleshooting how-to.
- Also create a Quora Space for AESS and share each new comparison/hub page there with a short summary.
- Questions found on Quora feed the pages' FAQ research (§3).
- No API: Quora has no public API and no Composio toolkit. Post through Anwar's Chrome ("ABSTRACT" browser, signed in to Quora). Log each answer (date, question URL, answer URL, page linked) in seo/QUORA-LOG.md. Pace it like a person: a few answers a day, never bursts.

### 13.8 Tier 2 links (Anwar, Dec 17 2026, NEW pieces only)
- Tier 1 = our off-site copies that link to a site page (Gamma deck, Google Doc, guides-site article, Pinterest pin). Tier 2 = links pointing at those copies so they get crawled and carry weight.
- Every NEW Google Doc, Gamma deck and guide ends with a short "More on <phrase> from Abstract Enterprises Security Systems" list linking to the same site page's other copies that already exist (page-runner/tier2.py). Published pieces are never edited for this.
- Only our own properties link to each other. No bought links, link networks or PBNs — Google treats those as link spam.

### 13.9 Google entity stack (Anwar, Dec 17 2026)
- For each site page that has a Google Doc, Render builds a stack on support@'s Drive: a public folder per service, the page's Doc moved into it, a public Google Sheet "<phrase> - resources" (site page + every off-site copy + the page's real FAQ questions linked to the page), and a Google Slides deck once the Google Slides connection exists. Logged in seo/ENTITY-STACK.md, 6 a day (STACK_PER_DAY).
- New Docs and Gamma decks link the page's resource Sheet once it exists (tier 2).
- Google My Maps has no API: a service-area map (pins per county/neighborhood linking to their pages) is a Chrome step, not automated yet.

---

*End of blueprint. Edit this file directly to evolve the spec — do not rely on memory or chat history.*

## 14. Brand pages + sticky price pages (Anwar, Nov 2 2026)
- **Main brand pages rank:** `<brand>-camera-installation-<area>` for every brand we price (36). This covers the 3 hubs (NYC, Long Island, Hudson Valley) and every borough and county. Each one is a full-blueprint build, the same as any service page. Queued in PAGE-QUEUE (hubs first, partners Lorex/Luminys/Reolink first). Ask Anwar for the brand's keywords (keywords/<brand>-camera-installation.md) before its pages build.
- **Price pages are "stickies":** `<brand>-camera-installation-prices-<area>` stays at the same URL. It's the full price list and calculator where customers build their own system. It is NOT built to the blueprint. If it ranks for "<brand> prices", that's a bonus.
- **Linking, area stays in area:** each price page links up to the brand page for the same area (Brooklyn → Brooklyn, Queens → Queens). Each brand page links down to its price page, both in the content and from the sticky bar ("<Brand> prices"). tools/link_price_pages.py does this, and the page factory runs it every cycle. Until a brand's area page exists, the price page links to the brand hub, or to that area's security camera page.
- **Regional camera price pages show the region's highest price (Anwar, Dec 23 2026).** NYC = the highest borough (Manhattan), Long Island = the highest county (Suffolk), Hudson Valley = the highest county (Dutchess/Ulster). Borough and county price pages keep their own prices. This also covers the calculators' area picker, `js/brand-sticky.js`, `name-brand-cameras.html?area=` and `security-camera-pricing-<hub>`.
- **One price page per area, per brand.** Prices differ by area, so each borough/county has its own price page. Brand neighborhood pages (built later, the same as every other silo) link to their borough's price page. The Brooklyn price page covers every Brooklyn neighborhood, Queens covers Queens, and so on. The link script does this automatically.
- **Partner brands get top billing:** Lorex, Luminys and Reolink (AESS is an authorized partner) get the official partner badge and "Authorized <Brand> partner" on their brand pages and price pages, using only badges/logos from the partner portal.
- **Never put down or refuse a brand (Anwar, Dec 24 2026: "we don't have no beef with no brand").** No page may say we do not install, service or carry Ring, Nest, Arlo, Wyze, eufy, Blink or any other brand. It is fine to explain when a wired system or a multi-tenant intercom fits better.
- **Partner strip above the footer (Anwar, Dec 24 2026).** `js/mega-nav.js` shows "Brands we partner with" by page type: camera pages (Lorex, Luminys, Reolink), intercom/buzzer/doorbell pages (DoorBird), home page (all). Alarm and networking show once a program there is approved. Add a brand to `PARTNERS` in that file only when its written approval is on file, and use a logo only if the brand supplied it. Reolink declined logo/badge use (Nov 3 2026), so it stays as text.

---

## 15. AI-search items — every new page and every rebuild (Anwar, Nov 19 2026)

**Why:** the Nov 19 2026 audit found ChatGPT read 30+ of our Brooklyn pages but named us in only 2 of 25 answers, and Google AI Mode named us in 0 of 25. AI answers quote pages that state the answer plainly, carry clean structured data and show they're current. These items are required on every NEW page and on every REBUILD, on top of §4–§14. `tools/check_page.py` fails any page that misses one.

### 15.1 Answer first
- The **first sentence under the H1** (the hero subhead; a short tag line like "DVR · NVR · PoE" above it doesn't count) states the **service, the area and the starting price** from that area's price page.
  - Example: *"Security camera installation in Canarsie starts at $950 for a 4-camera system."*
  - Neighborhood pages name the neighborhood and use their borough's price page.
  - Hub pages (NYC / Long Island / Hudson Valley) show the HIGHEST starting price of their child areas (Anwar, Dec 23 2026; replaces "lowest"). Borough and county pages keep their own prices. A price that names a borough or county stays that area's price.
- Fire alarm pages (Hard Rule 13) state the service and area with no price.
- This sentence is also the opening of the §12.1 quick answer. Don't restate the question.

### 15.2 Schema: Service and BreadcrumbList
Alongside the existing `LocalBusiness`, `FAQPage` and `VideoObject` (and the rest of the DAILY-RUN schema stack):
- **`Service`**
  - `provider` = the page's `LocalBusiness`, referenced by its `@id` (the GBP routing in §8: `#brooklyn` or `#bronx`).
  - `areaServed` = the page's area (a `Place` named e.g. "Canarsie, Brooklyn, NY").
  - `offers` = an `Offer` with `price` = the starting price from the area's price page and `priceCurrency` `USD`.
  - Fire alarm pages leave out `offers` (Hard Rule 13).
- **`BreadcrumbList`**: Home > hub > borough/county > page, positions 1, 2, 3…, every `item` an absolute www URL, the last one the canonical.
  - Hub page: Home > hub.
  - Borough/county page: Home > hub > page.
  - Neighborhood page: Home > hub > borough/county page > page.
  - The visible breadcrumb shows the same trail.

```json
{"@type": "Service", "name": "Security Camera Installation in Canarsie",
 "serviceType": "Security Camera Installation",
 "provider": {"@id": "https://www.abstractenterprisessecuritysystems.com/#brooklyn"},
 "areaServed": {"@type": "Place", "name": "Canarsie, Brooklyn, NY"},
 "offers": {"@type": "Offer", "price": "950", "priceCurrency": "USD",
            "url": "https://www.abstractenterprisessecuritysystems.com/security-camera-pricing-brooklyn"}}
```

### 15.3 "Last updated" date
- Visible on the page as **"Last updated Month D, YYYY"** (e.g. "Last updated November 19, 2026"), near the top of the body or under the hero.
- The same date is `dateModified` in schema (ISO `2026-11-19`). Every `dateModified` on the page carries that one date.
- **Refresh both whenever the page changes**: content, price, photos or schema. The checker fails a changed page whose date isn't today's.

### 15.4 Open Graph and Twitter tags
One of each in `<head>`:
- `og:title`, `og:description`, `og:url` (= the canonical), `og:image` (the hero job photo used on the page, absolute www URL), `og:type` = `website`.
- `twitter:card` = `summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image` (same photo as `og:image`).
- Titles and descriptions say "Abstract Enterprises Security Systems", never "AESS" (Hard Rule 12).

### 15.5 Prices match the price page
- Every price on a page comes from that area's price page (`security-camera-pricing-<area>` for security camera and CCTV pages). **Never hard-code a different number.** When the price page changes, every page for that area changes with it.
- **Set starting prices (Anwar, Nov 19 2026):** Brooklyn security camera / CCTV starts at **$950** (the Brooklyn price page still shows $850 until the A Series decision, so the checker uses $950 via `PRICE_PAGE_OVERRIDES`). Ulster starts at **$1,299**, as its price page says.
- No "from $X" or "starts at $X" anywhere on the page, title, meta or social tags that is lower than the price page's starting price.
- A service with no price page has no starting price until Anwar sets one. Ask him, then add it to `START_PRICES` in `tools/check_page.py` (or map the service's price page in `PRICE_PAGES`). Never publish a price he hasn't set.

### 15.5a Bundles out, add-ons stay (Anwar, Nov 19 2026)
- "Bundled package" means a package that **includes extras** like a PTZ, plate-reader (LPR) cameras, POS overlay or an outbuilding link. Those extras come out of the package and are sold as add-ons.
- **Plain camera-count packages stay** (4, 6, 8, 12, 16 cameras with recorder and drive). Never remove a plain package. (Anwar, Nov 19 2026: "If it's a regular 6, 8, 12 and 16, why not?")
- **Keep** add-ons and extras: PTZ cameras, LPR / plate-reader cameras, UPS backup, LTE/cellular failover, service-call prices, and every FAQ. "If somebody wants to add a PTZ or a plate reader, why not?"
- If a package-only FAQ mentions a package, reword the one sentence; never delete the FAQ.

### 15.7 Question headings (Anwar, Dec 10 2026, NEW pages only)
- **At least 40% of the body H2s are written as the question a person types into ChatGPT or Google**, ending in "?", e.g. "How much does a 2N intercom cost in Brooklyn?", "Can you add a 2N station to an old buzzer panel?". Take the questions from the §3 research (People Also Ask, AI Overview, Answer the Public, Reddit, the 30-day pulse), not made up.
- **The first 1–2 sentences under every question H2 answer it directly** (the number, the yes/no, the who), then the detail. AI answer engines lift a heading plus the sentence under it as one answer.
- FAQ questions don't count toward the 40% (they're already questions); the rest of the H2s stay plain statements.
- Existing pages are never edited to add this (Nov 28 rule). The checker applies it only to pages that aren't in git yet.

### 15.8 Company byline + published date (Anwar, Dec 10 2026, NEW pages only)
- The page stamp (`p.pg-stamp`) reads: **"By Abstract Enterprises Security Systems · Published Month D, YYYY · Last updated Month D, YYYY"**. The byline is always the company, never Anwar's name (Nov 9 2026 rule) and never "AESS".
- Schema: a `WebPage` node with `datePublished` (ISO, same date as the visible "Published"), `dateModified` (§15.3), and `author` + `publisher` = `{"@type": "Organization", "name": "Abstract Enterprises Security Systems", "url": "https://www.abstractenterprisessecuritysystems.com/"}`.
- `datePublished` never changes after the page first ships. Only "Last updated"/`dateModified` move.

```json
{"@type": "WebPage", "@id": "https://www.abstractenterprisessecuritysystems.com/<slug>#webpage",
 "url": "https://www.abstractenterprisessecuritysystems.com/<slug>", "name": "<title>",
 "datePublished": "2026-12-10", "dateModified": "2026-12-10",
 "author": {"@type": "Organization", "name": "Abstract Enterprises Security Systems", "url": "https://www.abstractenterprisessecuritysystems.com/"},
 "publisher": {"@type": "Organization", "name": "Abstract Enterprises Security Systems", "url": "https://www.abstractenterprisessecuritysystems.com/"}}
```

### 15.9 Every image has alt text (Anwar, Dec 10 2026, NEW pages only)
- Every `<img>` on the page carries a non-empty `alt` (keyword + area, Dec 4 2026 rule), not just the 11 figure photos: hero, badges, logos, product shots, video posters.
- Only purely decorative images marked `aria-hidden="true"` or `role="presentation"` may use `alt=""` (e.g. the Google Favorites button icon).
- A page with an image missing alt doesn't ship.

### 15.10 Fact sentences / semantic triples (Anwar, Dec 17 2026, NEW pages only)
- Besides the §15.1 answer-first line, every new page carries **at least 6 plain fact sentences** spread through the body, each "who – does what – where" (plus the price or detail when the price page or research backs it): *"Abstract Enterprises Security Systems installs DoorBird video intercoms in Park Slope, Brooklyn."*
- Subject = the company name or the service, never "we" or "AESS"; one fact per sentence; only facts the brief supports — never invented.
- Why: AI answers and Google's entity understanding lift clean subject–verb–object facts about who serves what, where.
- Rebuilds and existing pages are never edited for this (Nov 28 rule). The page factory adds it to new pages only (`FACT_SENTENCES` in page-runner/factory.py).

### 15.6 Checker
- `python3 tools/check_page.py <slug>` runs all of §15 by default. §15.7–15.9 run only on new pages (files not yet in git), so existing pages are never failed or touched for them.
- `--legacy` skips §15. Use it **only** for small edits (title, meta, a link) to a page that hasn't been rebuilt yet, such as the daily GSC keyword task. Never use it for a new page or a rebuild.

