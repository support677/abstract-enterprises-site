# BRAND.md: Abstract Enterprises Security Systems

**Every agent reads this file first**, before BLUEPRINT.md, DAILY-POSTS.md, ad-video scripts, quote videos,
proposals, flyer prompts or customer messages. It is the one place where the brand is written down.

This file only **collects rules Anwar already set**. Each one points to where it already lives. It adds no new
rules. If a rule here disagrees with its source, the source wins, and this file gets fixed. To change a
rule, Anwar changes it and this file is updated to match.

Compiled Dec 5 2026 from the site CSS, `ad-videos/README.md`, `webhooks/docs/make.py`,
`webhooks/brand.py`, `page-runner/factory.py` RULES, `social/DAILY-POSTS.md` and Anwar's standing rules.

---

## 1. Name and identity

| Item | Rule |
|---|---|
| Name | **Abstract Enterprises Security Systems**. The short form is "Abstract Enterprises". |
| "AESS" | **Never** in anything published or customer-facing: pages, titles, alt text, schema, posts, captions, messages. Internal shorthand only (Nov 14 2026; enforced in code by `webhooks/brand.py`). |
| Legal entity | Abstract Enterprises Security Systems, Inc. (C corporation). |
| License line | NYS license #12000287431 |
| Reviews line (web) | "4.7★" with "201 Google Reviews". Use only the figures the page exemplar shows, never your own numbers. |
| Experience | "25+ Years Experience" (in the trade since 2000, owner since 2002). |
| Main phone | (800) 486-0943 (letterhead, end cards, customer docs) |
| WhatsApp | https://wa.me/17186790359 only |
| Hours | AI answers calls and texts and books 24/7. A live person answers 8 AM–8 PM Eastern, 7 days. |
| Service area | All five NYC boroughs, Long Island (Nassau/Suffolk), Hudson Valley (Westchester, Rockland, Orange, Putnam, Dutchess, Ulster) |
| Author / byline | The company. Never Anwar's name on the website (Nov 9 2026). |
| Official partner badges | Lorex, Luminys, Reolink. Never discuss dealer tier with customers. |

## 2. Visual systems (three, each correct for its own medium)

The website, the videos and the paper documents each have their own palette. Use the one for the medium
you're building. Don't mix them.

### 2a. Website (source: `index.html` / `css/*`)
- Font: **Plus Jakarta Sans** 400/500/600/700/800 (`--f`)
- Accent red `#C8102E` (`--a`); nav red `#e53935`, hover `#c62828`
- Ink `#111827` (`--d`), body grey `#6b7280` (`--g`), secondary `#4b5563`
- Light background `#f8f9fb` (`--l`), borders `#e5e7eb` (`--b`)
- Stars and rating `#f59e0b`; Google blue `#4285F4` (Google badges only); success green `#22c55e`
- Every page: the hero form, the sticky bar and real job photos (Oct 24 2026)

### 2b. Video: kinetic house style (source: `ad-videos/README.md`, approved Oct 17 2026)
- Vertical 1080×1920, 30 fps; heavy condensed headlines (Inter Display Black at 84% width) that slam in, one idea per scene
- Black `#0A0A0C`, royal blue `#1B4AD6`, navy `#091638`, white, sky accent `#78A0FF`
- Hard color wipes on the beat (120 BPM); original synthesized music only
- **Voiceover + music on every video** (Dec 4 2026). Narration says times clearly ("eight A M").
- Real Abstract job photos with a slow push-in and a blue caption pill. **Never stock, never drawn, never generic AI text-to-video.**
- Ends on the logo on white, a black CTA pill, the phone in blue and the website
- How-to videos show real product photos of the exact model number (Firecrawl), never illustrations

### 2c. Documents: proposals, cut sheets, invoices (source: `webhooks/docs/make.py`)
- THE format is the Whitestone proposal (AESS-2026-1009-DC, Oct 9 2026). Every other format is retired.
- Plain contractor-bid look: real logo letterhead, **one navy accent `#1f3a6e`**, ink `#1d1d1f`, grey `#6b6f76`, hairline rules `#d9dce1`
- Hairline tables, numbered clarifications, no colored callout boxes
- Cut sheets use real product photos only. A product without a photo stops the build.
- Must never look generic or "made in Claude" (Nov 11 2026)

### 2d. Print (flyers, postcards)
- ChatGPT designs them; Claude writes the concept, copy and prompt only
- Always two designed sides
- The GBP version of a flyer carries no phone numbers, license numbers or websites

## 3. Voice

**Everywhere:** plain, direct, warm English. No filler ("in today's world"), no keyword stuffing, no padding.
Run `stop-slop` on any prose before it goes out.

| Surface | Voice |
|---|---|
| Website pages | Answer first: service + area + starting price in the first sentence. Specific local detail. Real sourced stats only. (ranking-principles skill, BLUEPRINT.md) |
| Social posts | First words are the exact service × area search phrase (parasite SEO rule). One area per post. Name real parts and brands. |
| Customer emails | Short. |
| Customer texts | Use psychology: lean into what they want and what they're afraid of ("psychology wins the race"). Every phone and email on file gets the message. |
| Annoyed customer | Warm, **never apologize**, reframe around their benefit, restate agreed facts, rate stays firm, door open, no pressure. Never blame the installer or the workmanship. |
| Leads (not yet paid) | "We can take care of that," the price and a push to book. No wiring, troubleshooting or how-to detail. |
| Public answer content | Full, detailed DIY answers are fine, then "don't feel like doing it, hire a pro, give us a call." |

## 4. Claims: what can and can't be said

- Never invent a stat, review, rating, price, landmark, quote, timeline or promo
- Prices only from Anwar's price files. Never quote a price he hasn't set.
- Warranty wording only from `aess-warranty` / the `{{WARRANTY}}` line: 30-day parts. Longer warranties are paid add-ons and **never cover labor** unless sold as an extended plan.
- Never compare equipment prices to a retail or manufacturer store
- Never say how many jobs are booked per day
- No same-day promises in ads (the existing website wording stays)
- Never give out client references or contact info. Send people to the Google reviews.
- Never tell a lead "we don't do video walls"
- No monitoring, central station or OCM details before the customer signs
- Camera quotes: the non-branded system by default. Name brands only if asked, and then name every brand carried.
- Appointments: 2-hour arrival windows only

## 5. Photos

- Anwar's real job photos only (CompanyCam / Drive / tech texts). No stock, no borrowing photos from another service.
- Exception: the branded installer images he supplied for CCTV pages, until real CCTV photos arrive (Nov 17 2026)
- Website alt text = a keyword from his list + the neighborhood. Never a description of the picture.
- Pages in the same area each show a different photo stack
- GBP photos are geotagged JPGs with keyword file names (DAILY-POSTS.md)

## 6. Where each agent loads this

| Agent | Loads BRAND.md via |
|---|---|
| Render page factory | `page-runner/factory.py` → `build_request()` puts BRAND.md ahead of BLUEPRINT.md |
| Daily posts / carousels / flyer drip | `social/DAILY-POSTS.md` step 0 |
| Content factory scripts | `social/SHOOT-LIST.md` generator (`social/shoot_list.py`) |
| Ad, quote and how-to videos | `ad-videos/README.md` points here |
| Proposals and invoices | `webhooks/docs/make.py` (this file mirrors its constants) |
