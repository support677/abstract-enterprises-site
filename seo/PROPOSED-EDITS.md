# PROPOSED EDITS — changes to existing pages held back by the Owner Freeze (Nov 28 2026)

Per DAILY-RUN.md: any job that would change an existing page stops and logs it here. Nothing below has been done. Anwar approves in chat.

## 2026-11-28 — Max daily run

1. **Back-links to the new Comelit pages** (keywords/comelit.md rule: "the builder adds one contextual link back from the area's intercom repair page"). One contextual link each:
   - intercom-repair-nyc → /comelit-intercom-nyc
   - intercom-repair-manhattan → /comelit-intercom-manhattan
   - intercom-repair-brooklyn → /comelit-intercom-brooklyn
   - intercom-repair-queens → /comelit-intercom-queens
   - intercom-repair-bronx → /comelit-intercom-bronx
2. **Unbuildable new pages while the freeze stands** — check_page.py requires the parent hub to link down and every live sibling to link back, which means editing existing pages:
   - apartment-building-security-systems-suffolk-county (needs /apartment-building-security-systems-long-island + Nassau to link to it)
   - apartment-building-security-systems-westchester/rockland/orange/putnam/dutchess/ulster-county (need /apartment-building-security-systems-hudson-valley link-downs + sibling back-links)
   - comelit-intercom-staten-island and the Long Island / Hudson Valley Comelit pages (need edits to the 5 Comelit pages shipped today)
   - Same for every other silo that already has live pages.
3. **ButterflyMX NYC hub** — /butterflymx-installation-nyc exists as a thin noindex page; the queue says rebuild it in place. That is an edit to an existing page, so the whole ButterflyMX silo (16 lines) is on hold.
4. **REBUILD lines** (179 "crawled - currently not indexed" pages, PAGE-QUEUE.md ## REBUILD) — in-place rebuilds are edits; skipped.

**Decision needed (Anwar):** should new pages be allowed to add one link-down / back-link to their own silo's hub and siblings (sitemap-style wiring only, no other change)? Without that, only brand-new silos can ship, five pages at a time.

## 2026-11-29 — Max daily run

1. **Back-links to the new Aiphone pages** (keywords/aiphone.md rule: "the builder adds one contextual link back from the area's intercom repair page"). One contextual link each:
   - intercom-repair-nyc → /aiphone-intercom-nyc
   - intercom-repair-manhattan → /aiphone-intercom-manhattan
   - intercom-repair-brooklyn → /aiphone-intercom-brooklyn
   - intercom-repair-queens → /aiphone-intercom-queens
   - intercom-repair-bronx → /aiphone-intercom-bronx
2. **Still blocked by the freeze:** aiphone-intercom-staten-island and the Long Island / Hudson Valley Aiphone pages need link-downs/back-links on today's 5 pages; REBUILD lines; partial silos (same as Nov 28 list).
3. Noticed, not changed: /intercom-repair-queens title promises "Same-Day" and lists $12,000–$28,000 ranges (conflicts with the no-same-day rule).

## 2026-11-30 — Max daily run

1. **Back-links to the new Akuvox pages** (keywords/akuvox.md rule: "the builder adds one contextual link back from the area's intercom installation page"). One contextual link each:
   - intercom-installation-nyc → /akuvox-intercom-nyc
   - intercom-installation-manhattan-ny → /akuvox-intercom-manhattan
   - intercom-installation-brooklyn-ny → /akuvox-intercom-brooklyn
   - intercom-installation-queens-ny → /akuvox-intercom-queens
   - intercom-installation-bronx-ny → /akuvox-intercom-bronx
   - /akuvox-vs-butterflymx → /akuvox-intercom-nyc (natural hub link from the comparison page)
2. **Still blocked by the freeze:** akuvox-intercom-staten-island and the Long Island / Hudson Valley Akuvox pages need link-downs/back-links on today's 5 pages; REBUILD lines; partial silos (same as Nov 28/29 lists).
3. Noticed, not changed: the intercom-installation-* borough pages list a "$150–$1,200" Repair & Upgrade range that sits below the $250 service call, and an "Akuvox Smart IP Intercom — Starting at $950" card (Manhattan's says $800). The Akuvox pages left the repair range out; NYC, Queens and Bronx repeat the area's Akuvox "starting at" figure as listed.

## 2026-12-01 — Max daily run

1. **Back-links to the new Avigilon pages** (keywords/avigilon-intercom.md rule: "the builder adds one contextual link back from the area's intercom installation page"). One contextual link each:
   - intercom-installation-nyc → /avigilon-intercom-nyc
   - intercom-installation-manhattan-ny → /avigilon-intercom-manhattan
   - intercom-installation-brooklyn-ny → /avigilon-intercom-brooklyn
   - intercom-installation-queens-ny → /avigilon-intercom-queens
   - intercom-installation-bronx-ny → /avigilon-intercom-bronx
2. **Still blocked by the freeze:** avigilon-intercom-staten-island and the Long Island / Hudson Valley Avigilon pages need link-downs on today's hub; REBUILD lines; partial silos (same as Nov 28–30 lists).
3. Noticed, not changed: /access-control-installation-manhattan shows (347) 934-8335 (the Brooklyn line), not the Manhattan number (929) 560-0737. images/low-voltage/low-voltage-installation-*.jpg (Brooklyn, Queens sets) look AI-generated/staged (branded shirts, "123 Main Street" signage, faces) and are used on live pages — Anwar may want to review.
4. For Anwar to confirm on the Avigilon pages: §50-a framing (Avigilon has no in-apartment handset; pages tell owners to check with counsel before removing apartment stations); "no promotions/Black Friday pricing" answer to deals keywords; Manhattan "resident lobby walk-through can be written into the scope".


## 2026-12-03 max-daily — 2N Intercom silo (5 new pages, nothing existing edited)
1. **Back-links wanted (blocked by the freeze):**
   - intercom-installation-nyc → /2n-intercom-nyc; intercom-installation-manhattan-ny / -brooklyn-ny / -queens-ny / -bronx-ny → their /2n-intercom-<borough> page
   - /doorbird-vs-2n → /2n-intercom-nyc (keywords/2n.md asks for the two-way link)
2. **For Anwar to confirm on the 2N pages:** Wisetack + 50% deposit payment lines (copied from the Akuvox exemplar); "2N firmware support at least eight years" (from 2N about page, research/doorbird-vs-2n.md); My2N free-licence conditions described without prices (sourced from 2N's AU page); hub and Manhattan pages cite Axis/2N case studies of other installers' jobs (Waldo Lofts Jersey City; a Lower Manhattan building) as not ours; Manhattan offers a photo/drawing package for the owner's LPC Portico filing; HPD ZIP→neighborhood labels on Brooklyn/Queens pages were matched by the builder.
3. **Factory bug noticed (not changed):** factory.py schema() writes BreadcrumbList Home > / > hub for hub pages (Home twice), which check_page fails; the 2N hub was fixed after assembly.
