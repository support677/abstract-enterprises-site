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
