# Avigilon Intercom — silo research (max-daily 2026-12-01)

## NYC


## NYC

Page: /avigilon-intercom-nyc (hub, up-link /, phone (800) 486-0943 only, Brooklyn GBP 1282 Troy Ave). Built 2026-12-01. Angle: citywide buyer's guide — Avigilon lineup in plain language, which Avigilon intercom fits which NYC building type (multi-tenant office, small office/medical, mixed-use walk-up, post-1968 elevator rentals/co-ops/condos, prewar buildings, garages/docks/gates), Alta (cloud) vs Unity (on-premise) decision, replacing buzzers / telephone-entry panels / stand-alone keypads, planning decisions, AI myth check, NYC rules, survey-to-handover process, cost from site prices only, repair/troubleshooting layers, seasons, borough pointer (links down to /avigilon-intercom-manhattan, -brooklyn, -queens, -bronx).

### Avigilon (all via Firecrawl, 2026-12-01)
- https://www.avigilon.com/access-control/h4-video-intercom — H4 Video Intercom: "Video Management Software: Unity On-Premise"; 3MP fisheye; echo-canceling + noise reduction; 15 ft max IR; IK10; IP66; bi-directional communication, Appearance Search support, SIP protocol support, ONVIF S & G; WDR + adaptive IR; related products list Unity Access, Video Intercom Reader Pro, Video Reader Pro. Used: lineup, building-type (docks/gates), Alta vs Unity, myths, FAQ 3, table.
- https://assets.avigilon.com/documents/avigilon-h4-video-intercom-datasheet-en.pdf (Firecrawl query) — PoE IEEE802.3af Class 3 or 12 VDC; Alarm In (1), Alarm Out (2), Tamper Out (1); two-way full duplex; echo cancellation, noise reduction; "SIP support for peer to peer and PBX voice calls"; recessed or surface mount; -40 °F to 140 °F; IK10 enclosure / IK08 bubble; IP66; 3.0 MP sensor; ONVIF Profile S, G; single button communicates with Avigilon Control Center client. NDAA/TAA: NOT on the page. Used: lineup, network/PoE, seasons, FAQ 3.
- https://www.avigilon.com/access-control/video-intercom-reader-pro — "Alta Cloud-Native"; 5MP; AI-powered call routing; Triple Unlock (wave, phone, key card, remote); Virtual Directory; voice interface (say a name, speak to receptionist, voicemail); hands-free voice activation; mobile video and unlock; answer/unlock from mobile device or Alta Access dashboard; mullion design, PoE, snap-in camera angle; standalone integrates with legacy systems; ONVIF; page title "Openpath Video Intercom Reader Pro | Avigilon Alta Access"; meta "Avigilon Alta Access (formerly Openpath)". Used: lineup, building types, myths, FAQ 1/8.
- https://docs.avigilon.com/bundle/op-vid-pro-int-install/page/hardware/op-vid-pro-int/video-intercom-reader.htm — "powered using Power over Ethernet (PoE) and does not need to be wired back to an Avigilon access control unit (ACU). However, an ACU or third-party panel is required to support locking hardware." TOC: conducting site surveys, network requirements, selecting a backup battery, wiring to legacy panels and mobile gateway, wiring a REX. Used: lineup, lock side, myths, process (site survey), Alta migration.
- https://docs.avigilon.com/bundle/op-vid-pro-int-install/page/hardware/troubleshooting-readers-virp.htm — "go to Alta Access to diagnose the issue and restart the device, if necessary." Used: repair section ("what an administrator can safely check"), FAQ 10.
- https://www.avigilon.com/access-control/video-reader-pro — Alta Cloud-Native; 5MP; ONVIF Profile S and T; Triple Unlock; standalone mode for legacy systems; mullion reader; video associated with access events; Wave to Unlock, mobile/watch app, HF/LF cards, fobs, Cloud Key; Mobile Gateway. No two-way audio/call button listed. Used: "Video Reader Pro, and why it is not an intercom", myths, table.
- https://www.avigilon.com/access-control/intercom-touch — Alta Cloud-Native; touchscreen directory; 5MP wide-angle IR camera; 3 W speaker; radar-powered door reader; built-in controller; PoE+ with 12/24V backup; IK08 and IP65; single PoE+ cable; surface and flush mount; keycards, Apple Wallet, guest passes, QR codes with Alta Visitor, Wave to Unlock; syncs with people and property management systems; AI analytics. Avigilon FAQ on that page names residential/apartment, offices, education, healthcare, logistics as benefiting industries. Used: lineup, building types, replacement, credentials, seasons, table. (Avigilon's "$100 to over $5,000" smart-intercom cost FAQ NOT used — manufacturer price comparison rule.)
- https://www.avigilon.com/access-control/cloud — Alta Access: no servers, unlimited users & locations; remote lockdowns; Alta Video unification; built-in video & intercom; "remains operational even without internet connection" / "Uninterrupted security during outages"; automatic over-the-air updates; 100+ integration apps & open API; "Easy cloud migration with Mercury hardware"; Alta Open app, Wave to Unlock, Triple Unlock; Alta Mailroom; Schlage wireless locks for interior doors; plans via "Get pricing" (no public prices). Used: lineup, Alta vs Unity, myths, FAQ 4, seasons.
- https://www.avigilon.com/access-control/on-premise — Unity Access "formerly Avigilon Access Control Manager (ACM)"; hardened Linux appliances: Enterprise & Enterprise Plus, Professional, Virtual; up to 4,000 doors (Enterprise Plus and Virtual); replication and hot standby auto-failover; wireless lock integrations; Unity Video integration; Unity Access mobile app; browser-based management. Used: lineup, Alta vs Unity, myths.
- https://www.avigilon.com/about (search result title "About Avigilon, a Motorola Solutions Company") and https://www.avigilon.com/offices ("Global Offices for Avigilon, a Motorola Solutions company"). Company record (thecompaniesapi via Firecrawl): "Avigilon Unity (ACC and ACM) and Alta (formerly Openpath and Ava)". Used: "Avigilon, a Motorola Solutions company"; ACC within Unity (also confirmed by docs.avigilon.com filter tree listing "Avigilon Control Center — ACC 7.14" under Unity Video).

### NOT used / not confirmed
- NDAA / TAA compliance or any cybersecurity certification (not on the pages read).
- "Alta Video Intercom" as an official product name (Avigilon's product is the Video Intercom Reader Pro; the phrase is used only as what buyers search).
- Video Intercom Reader Pro IP/IK rating, temperature range, OSDP/Wiegand specifics (datasheet PDF would not render via Firecrawl).
- Any Avigilon in-apartment indoor monitor (none found on pages reviewed; page says so explicitly).
- Avigilon prices, licence/subscription prices, warranty terms (warranty is "Avigilon's terms").
- Avigilon's own "$100 to over $5,000" smart-intercom cost range (not used — no manufacturer price comparison).
- Landmarks Preservation Commission review: general statement only, no LPC source fetched this run (Manhattan research in research/akuvox-intercom.md has the LPC rules if needed).

### NYC local facts (different angles from the Akuvox NYC page)
- NYC Open Data PLUTO (64uk-42ks) via Firecrawl of SODA, 2026-12-01:
  - Office classes (bldgclass starts with O): QN 1,611 lots / 25,599,179 office sf; SI 698 / 5,686,750; MN 2,467 / 353,930,223; BK 1,771 / 32,517,488; BX 597 / 9,050,990. Total 7,144 lots. URL: https://data.cityofnewyork.us/resource/64uk-42ks.json?$query=SELECT borough, count(*) as lots, sum(officearea) as office_sf, sum(bldgarea) as bldg_sf WHERE starts_with(bldgclass,'O') GROUP BY borough. Used: facts list, office building type, borough section + table.
  - unitsres>=8 AND yearbuilt>=1968: QN 2,217 / 124,351 units; SI 270 / 17,079; MN 2,205 / 276,860; BK 4,773 / 220,560; BX 1,871 / 134,541. Total 11,336 lots / 773,391 units. Used: facts, post-1968 section, borough section + table.
  - unitsres>=8 AND 0<yearbuilt<1968: QN 4,204 / 281,562; SI 193 / 11,710; MN 17,326 / 641,470; BK 11,563 / 380,633; BX 6,630 / 315,434. Total 39,916 lots / 1,630,809 units (~78% of 8+ unit lots). Used: facts, prewar section, borough section + table.
  - unitsres>=3 AND comarea>0 (mixed-use): QN 5,307 / 199,190; SI 281 / 6,562; MN 13,154 / 631,815; BK 11,569 / 258,817; BX 3,298 / 184,224. Total 33,609 lots / 1,280,608 units. Used: facts, mixed-use section, borough section + table.
- NYC Open Data HPD Housing Maintenance Code Violations (wvxf-dwi5), upper(novdescription) like '%INTERCOM%', by year of novissueddate, queried 2026-12-01: 2021 2,972 (2,070 bldgs); 2022 3,133 (2,131); 2023 3,326 (2,320); 2024 4,407 (2,773); 2025 4,180 (2,704); 2026 through Dec 1 4,929 (2,955). 2026 by currentstatus: NOV SENT OUT 2,427; VIOLATION DISMISSED 817; VIOLATION CLOSED 569; NOT COMPLIED WITH 382; CIV14 MAILED 350; FIRST NO ACCESS TO RE-INSPECT 145; others small. Used: facts list, rules section (repair first under a correction deadline).
- NYS MDL §50-a — https://www.nysenate.gov/legislation/laws/MDW/50-A (as verified in research/aiphone-intercom.md and research/akuvox-intercom.md). Used: facts, post-1968 section, rules, borough note.
- NYC Local Law 63 of 2021 — https://www.nyc.gov/site/hpd/services-and-information/tenant-data-privacy-law.page (as verified in research/akuvox-intercom.md Manhattan section). Used: facts, mixed-use, credentials, rules.

### Prices used (own site only)
- /intercom-installation-nyc (read 2026-12-01): video intercom home/small 2–4 unit $700–$1,800; multi-unit 5–30 units $1,200–$5,000+; commercial $800–$4,000+; elevator access control $1,500–$6,000+; $250 book & pay service call.
- /access-control-installation-nyc (read 2026-12-01): single door / small business "$1,500 starting per door"; enterprise / upgrade "$8,000 starting" (10+ doors).
- /intercom-pricing: $250 service call. START_PRICES avigilon-intercom = $250.
- Warranty: Avigilon's manufacturer warranty is Avigilon's; 30-day labor; 1-year+ paid add-on; exact WARRANTY sentence. Financing one line (Wisetack, subject to approval).

### Links in body (each once in context)
/intercom-installation-nyc, /access-control-installation-nyc, /intercom-repair-nyc, /intercom-pricing, /avigilon-intercom-manhattan, /avigilon-intercom-brooklyn, /avigilon-intercom-queens, /avigilon-intercom-bronx, / (home). /akuvox-vs-butterflymx not linked (not natural for Avigilon).

### First-hand
- None. keywords/avigilon-intercom.md has no first-hand proof lines; no field notes, testimonials or case studies on the page.

### Images (images/avigilon-intercom/, 11 WebP)
- avigilon-intercom-nyc-alta-video-reader-product-photo.webp ← images/avigilon-video-door-entry.jpg (Openpath-branded Avigilon product photo; hero, og:image; labeled product photo, no exact model named)
- avigilon-intercom-nyc-tiled-lobby-to-glass-vestibule-door.webp ← images/door-buzzer-repair/door-buzzer-repair-brooklyn-heights-glass-door-at-end-of-tiled-lobby.webp
- avigilon-intercom-nyc-office-drop-ceiling-with-lit-exit-sign.webp ← images/door-buzzer-repair/door-buzzer-repair-allerton-drop-ceiling-with-lit-exit-sign-and-small-camera.webp
- avigilon-intercom-nyc-shop-ceiling-cable-runs-over-wood-slat-wall.webp ← images/door-buzzer-repair/door-buzzer-repair-bushwick-mini-dome-and-cable-runs-over-wood-slat-wall.webp
- avigilon-intercom-nyc-stone-facade-with-greek-key-band-and-wall-arm.webp ← images/door-buzzer-repair/door-buzzer-repair-highbridge-camera-arm-below-greek-key-cornice.webp
- avigilon-intercom-nyc-small-camera-on-pale-wall-above-drop-ceiling.webp ← images/door-buzzer-repair/door-buzzer-repair-brooklyn-navy-yard-black-camera-on-blue-wall-above-motion-sensor.webp
- avigilon-intercom-nyc-night-camera-view-of-storeroom-doorway.webp ← images/door-buzzer-repair/door-buzzer-repair-allerton-night-camera-view-of-open-storeroom-doorway.webp
- avigilon-intercom-nyc-storefront-ceiling-with-camera-monitor-by-window.webp ← images/door-buzzer-repair/door-buzzer-repair-homecrest-shop-ceiling-monitor-by-front-window.webp
- avigilon-intercom-nyc-office-drop-ceiling-over-dark-framed-window.webp ← images/door-buzzer-repair/door-buzzer-repair-madison-drop-ceiling-over-wide-dark-framed-window.webp
- avigilon-intercom-nyc-office-drop-ceiling-with-light-panels.webp ← images/access-control-installation/access-control-installation-dumbo-small-domes-in-office-drop-ceiling-with-light-panels.webp
- avigilon-intercom-nyc-cables-down-rack-beside-monitor.webp ← images/door-buzzer-repair/door-buzzer-repair-bay-ridge-cables-hanging-down-rack-beside-monitor-edge.webp
- Collision check (16x16 average-hash vs every other images/avigilon-intercom/ file, 2026-12-01 after siblings finished): no match under distance 45. Six first picks (glass doors with closer, grey steel keypad door, white corridor, cable bundles under beams, lobby soffit, open ceiling grid) were swapped out because the Manhattan/Brooklyn/Bronx siblings used the same source photos.
- Scene photos are captioned as job-library photos, not Avigilon installs, not tied to an NYC address. Skipped: AI-looking branded-technician images in images/buzzer-repair/, images/commercial-security/, images/network*/ (faces, generated); photos the Queens sibling already used (tangled cable closet, terminal wiring, prewar facade, glass entrance under dome, stone facade).

### Question register (this page)
Which Avigilon intercom should a New York office building start with? · Can residents of an NYC apartment building answer an Avigilon intercom without a smartphone? · Is the Avigilon H4 Video Intercom a cloud product? · Do Avigilon Alta doors keep working during an internet outage? · Will an Avigilon intercom reuse the wiring from our old buzzer or telephone-entry panel? · Can you tell us the Avigilon licence or subscription price for our building? · Are you an Avigilon authorized dealer or certified installer? · Can we keep our Openpath readers when we add an Avigilon video intercom? · Who works on the elevator when an Avigilon reader controls the floors? · How quickly can you come out when an Avigilon intercom goes offline? · What warranty comes with an Avigilon intercom installation? · Can we buy the Avigilon hardware ourselves and have you install it?

### For Anwar to confirm
- MDL §50-a wording on app-answered systems is framed as "confirm with counsel" — no legal claim made.
- Whether to keep "We do not run promotions, holiday deals or Black Friday pricing" (answers the deals keywords honestly).

## MANHATTAN

## Manhattan

_avigilon-intercom-manhattan — research 2026-12-01 (max-daily run). Page: /avigilon-intercom-manhattan (child, up-link /avigilon-intercom-nyc, phone (929) 560-0737 with (800) 486-0943 in header chrome, Bronx GBP 460 E Fordham Rd). Angle: Manhattan office towers and multi-tenant floors, lobbies with a front desk or concierge, doorman and non-doorman co-ops/condos, loft conversions and mixed-use walk-ups with ground-floor retail. Local facts deliberately differ from akuvox-intercom-manhattan (that page used HPD by year + community board and PLUTO residential/landmark totals; this page uses PLUTO office/co-op/loft-conversion/mixed-use classes, office floor area by community district, and HPD 2026 open/closed status + ZIP codes). Format: query/action · platform · URL · finding · section used._

### A. Avigilon product facts (all via Firecrawl, 2026-12-01)
- scrape · avigilon.com · https://www.avigilon.com/access-control/h4-video-intercom · H4 Video Intercom: 3 MP fisheye camera + intercom, echo-cancelling and noise reduction, 15 ft max IR range, IK10, IP66; listed under "Video Management Software: Unity On-Premise"; SIP protocol support; ONVIF S & G conformant; Appearance Search support; "remotely granting access" with VMS; related products Unity Access, Video Intercom Reader Pro, Video Reader Pro. · Used: lineup, office towers, front-desk lobbies, FAQ.
- scrape · avigilon.com datasheet PDF · https://assets.avigilon.com/documents/avigilon-h4-video-intercom-datasheet-en.pdf (May 2023 Rev 9) · 3.0 MP 1/2.8" CMOS, 170° x 120° angle of view, 30 fps; full-duplex two-way audio, Opus/G.711, 90 dB at 1 m, built-in mic with hardware disable; 100BASE-TX, CAT5, RJ-45; SIP "integration support for Peer to Peer and PBX voice only calls"; I/O: Alarm In (1), Alarm Out (2), Tamper Out (1); microSD slot; PoE IEEE 802.3af Class 3 or 12 VDC, 10 W; -40 °C to 60 °C; IK10 enclosure / IK08 bubble, IP66; recessed and surface mount (surface mount adapter H4VI-MT-SURF1), safety relay H4VI-AC-RELY1, replacement dome cover pack of 5 H4VI-RO-CVER1; door grant via ACC, ACC Mobile 3 app and ACM integration; Avigilon Facial Recognition "to help with caller verification"; ACC minimum 6.10.2.8 / 7.0.0.28, recommended 7.8.0.32 adds intercom call workflow with ACC Mobile; Standard or Enterprise edition required. · Used: lineup, office towers, lobbies, cabling, door hardware, maintenance, FAQ.
- scrape · avigilon.com · https://www.avigilon.com/access-control/video-intercom-reader-pro · Video Intercom Reader Pro, "Access Control Software: Alta Cloud-Native"; 5MP camera, AI-powered call routing, Triple Unlock, Virtual Directory; hands-free voice activation; answer calls / live video / unlock remotely from mobile or Alta Access dashboard; mullion design, PoE, snap-in camera angle; connects to video platforms via ONVIF; meta description: "Avigilon Alta Access (formerly Openpath)". · Used: lineup, office floors, co-ops, myths.
- scrape · docs-be.avigilon.com PDF · https://docs-be.avigilon.com/bundle/avigilon-video-intercom-reader-datasheet/raw/resource/enus/avigilon-video-intercom-reader-datasheet.pdf (20261117 Rev 1, Motorola Solutions) · OP-VID-PRO-INT: 5MP 2592x1944, 25 fps, IR 9 m, 109° H FOV; 2 W speaker, two mics, noise + echo cancellation; call routing Direct Connect (say a name), Front Desk Connect, Unit Connect (unit/apartment number), Visual Voicemail; priority ranking, schedules, fallback routing; connection methods: phone number via PSTN, Alta Open app notification, video call to Alta Open app (iOS only); per-user intercom profile, nicknames; Virtual Directory QR codes; motion detection; 10 GB eMMC failover recording; cloud video storage 30/60/90/180-day plans; SIP mode for VoIP on legacy systems; greetings/voicemail languages EN-US, ES-ES, ES-MX, FR, IT, DE, PL; free licenses for 10 call recipients, voice assistant packs of 50/100/500 purchased in Alta Access Admin; QR reading needs Enterprise or Premium subscription; credentials: Triple Unlock (BLE, auto proximity, Wave to Unlock), Alta Open app iOS/Android, Apple Wallet (marketplace, purchased licence), 13.56 MHz MIFARE Classic/DESFire/Ultralight CSN, 125 kHz HID Proximity/ProxCard/LenelProx; wiring: Ethernet, "does not require a controller, however, a Smart Hub is required to support locking hardware", Wiegand in/out, relay 100 mA max for a powered chime relay; TLS 1.2+; accelerometer tamper; power 802.3af/at PoE 10.8 W; surface mount or US gang box; -40 °C to 50 °C, cold start -25 °C; IP65; UL 294, NDAA and TAA compliance listed; Alta Access warranty 5 years. · Used: lineup, office, lobbies, co-ops, cabling, door hardware, programming, cost, FAQ.
- scrape · avigilon.com · https://www.avigilon.com/access-control/cloud · Alta Access cloud access control: no servers, unlimited users/locations; unlock from browser/mobile/tablet; built-in video and intercom capabilities; "remains operational even without internet connection"; FAQ: "Doors and credentials will still operate even if internet access is temporarily lost. Once the connection is restored, the system syncs automatically"; automatic over-the-air updates; Basic/Premium/Enterprise tiers (VMS integration on Premium/Enterprise); Alta Mailroom; easy cloud migration with Mercury hardware. · Used: lineup, outages, firmware, FAQ. (Mailroom and Mercury migration NOT used on page.)
- scrape · avigilon.com · https://www.avigilon.com/access-control/on-premise · Avigilon Unity Access, "formerly Avigilon Access Control Manager (ACM)", on-premise, Linux appliances (Enterprise/Enterprise Plus, Professional, Virtual), unifies with Unity Video; Unity Access mobile app. · Used: lineup, office towers.
- search · avigilon.com · https://www.avigilon.com/about ("About Avigilon, a Motorola Solutions Company"), https://www.avigilon.com/offices ("Avigilon, a Motorola Solutions company") · wording confirmed. · Used: our-role paragraph, FAQ.
- NOT used / not confirmed: any Avigilon hardware/licence/subscription price; "Alta Video Intercom" as a separate product name (avigilon.com shows "Video Intercom Reader Pro"; page uses that name and notes Openpath as former name); touchscreen Avigilon intercom; Avigilon audio-only intercom; elevator integration specifics; Unity Access door counts (4,000 doors, not needed); Alta Mailroom; Mercury migration; cybersecurity certifications beyond the datasheet's NDAA/TAA line for the Reader Pro (H4 NDAA not stated in datasheet, so not claimed); any dealer/partner programme.

### B. Manhattan local facts
- query · NYC Open Data PLUTO (64uk-42ks) via Firecrawl of SODA `$select=substring(bldgclass,1,1) as c, count(*), sum(unitsres), sum(officearea) WHERE borough='MN' GROUP BY c` · https://data.cityofnewyork.us/City-Government/Primary-Land-Use-Tax-Lot-Output-PLUTO-/64uk-42ks · class O (office) 2,467 lots with 353,930,223 sq ft of office area; class R (condo lots) 3,406. · Used: borough section, office section.
- query · same, by bldgclass · O4 (office, 20+ stories) 390 lots / 227,571,736 sq ft office area; O6 (office with commercial 7–19 stories) 855 lots / 89,830,152; O3 79 lots / 11,447,816; O5 731 lots; D4 (elevator cooperative) 1,897 lots / 169,899 units; D8 (elevator apt luxury type) 101 lots / 25,364 units; D0 (elevator co-op, conversion from loft/warehouse) 278 lots / 4,844 units; S classes (primarily residential mixed use) total 2,681 lots / 9,720 units, S9 596 lots. No L (loft) class lots returned for Manhattan in this version — loft count NOT stated. · Used: office, co-op, loft/mixed-use sections, facts list.
- query · same, office class by community district · CD5 (Midtown) 1,109 lots / 187,451,189 sq ft; CD1 (Financial District) 230 / 73,457,034; CD4 208 / 32,562,342; CD6 160 / 27,914,555; CD2 315 / 20,787,026. · Used: office section, neighborhoods.
- scrape · NYC DOF building class glossary · https://www.nyc.gov/assets/finance/jump/hlpbldgcode.html · O4 "Office only with or without comm - 20 stories or more"; D4 "Elevator cooperative"; D0 "Elevator co-op; conversion from loft/warehouse"; D8 "Elevator apt; luxury type"; S "Primarily res. - mixed use"; S9 "Single or multiple dwelling with stores or offices". · Used: definitions wherever classes are cited.
- query · NYC Open Data HPD Housing Maintenance Code Violations (wvxf-dwi5) via Firecrawl of SODA, boro=MANHATTAN, upper(novdescription) like %INTERCOM%, novissueddate >= 2026-01-01, fetched 2026-12-01 · 1,315 violations in 724 buildings; 947 still Open; by class: A 310 (221 open), B 1,002 (726 open), C 3 (all closed). Top ZIPs: 10031 171 (84 bldgs), 10027 124 (60), 10032 112 (53), 10030 98 (60), 10039 97 (36), 10040 87 (42), 10035 82 (44), 10029 81 (49). https://data.cityofnewyork.us/Housing-Development/Housing-Maintenance-Code-Violations/wvxf-dwi5 · Used: borough section, neighborhoods section, facts list. Data does not name brands — page says so.
- NYS MDL §50-a https://www.nysenate.gov/legislation/laws/MDW/50-A (as verified in research/aiphone-intercom.md and re-verified in research/akuvox-intercom.md 2026-11-30, not re-scraped). Used: co-op section.
- NYC Local Law 63 of 2021 / HPD Tenant Data Privacy Law https://www.nyc.gov/site/hpd/services-and-information/tenant-data-privacy-law.page (as verified in research/akuvox-intercom.md). Used: co-op section, FAQ.

### C. Prices used (own site only)
- $250 service call = START_PRICES avigilon-intercom (tools/check_page.py) and /intercom-pricing ("$250 Service call").
- /intercom-installation-manhattan-ny (read 2026-12-01): Residential $400–$1,800; Multi-unit (5–20 units) $1,200–$4,500+; Commercial $800–$3,500.
- /access-control-installation-manhattan (read 2026-12-01): Single door $1,500–$2,500; Multi-door commercial (3–10 doors) $6,000–$20,000; Full building retrofit $20,000–$50,000+.
- NOT used: intercom-repair-manhattan diagnostic "$150–$300" (below $250 start), brand "Starting at" cards, any Avigilon equipment/licence price.
- Warranty: exact WARRANTY sentence; 30-day labor; 1-year+ paid add-ons; Avigilon's warranty is Avigilon's (Reader Pro datasheet lists 5-year Alta Access warranty — attributed to Avigilon).
- Financing: one line, Wisetack, subject to approval.

### D. First-hand
- keywords/avigilon-intercom.md has no first-hand Avigilon job notes; no DAILY-LOG CONFIRM lines for Avigilon found. Page makes no claim of past Avigilon jobs in Manhattan.

### E. Images (11, images/avigilon-intercom/, WebP, copied not moved)
1. avigilon-intercom-manhattan-glass-entry-doors-with-exit-button-and-keypad.webp ← images/property-management-security/property-management-security-manhattan-job-photo-glass-vestibule-with-exit-buttons-and-reader.webp (hero / og)
2. avigilon-intercom-manhattan-old-telephone-entry-panel-in-stone-wall.webp ← images/condo-intercom-replacement/condo-intercom-replacement-job-photo-telephone-entry-panel-in-stone-wall.webp
3. avigilon-intercom-manhattan-overcrowded-network-closet.webp ← images/aiphone-intercom/aiphone-intercom-manhattan-crowded-network-closet-with-switches-and-ups.webp
4. avigilon-intercom-manhattan-blue-cable-from-box-on-steel-studs.webp ← images/aiphone-intercom/aiphone-intercom-manhattan-blue-cable-from-wall-box-on-steel-studs.webp
5. avigilon-intercom-manhattan-double-height-office-hall-with-exit-sign.webp ← images/aiphone-intercom/aiphone-intercom-manhattan-double-height-hall-with-exit-sign.webp
6. avigilon-intercom-manhattan-glass-office-doors-with-overhead-closer.webp ← images/aiphone-intercom/aiphone-intercom-manhattan-glass-doors-with-overhead-closer.webp
7. avigilon-intercom-manhattan-tiled-corridor-to-grey-door-with-keypad-lever.webp ← images/aiphone-intercom/aiphone-intercom-manhattan-tiled-hall-to-grey-door-with-keypad-lever.webp
8. avigilon-intercom-manhattan-glass-storefront-entrance-under-drop-ceiling.webp ← images/comelit-intercom/comelit-intercom-manhattan-lobby-glass-entrance-ceiling-dome.webp
9. avigilon-intercom-manhattan-cable-bundles-above-equipment-rack.webp ← images/comelit-intercom/comelit-intercom-manhattan-cable-bundles-along-pipe-above-rack.webp
10. avigilon-intercom-manhattan-lobby-soffit-with-recessed-lights.webp ← images/aiphone-intercom/aiphone-intercom-manhattan-lobby-soffit-with-recessed-lights.webp
11. avigilon-intercom-manhattan-masonry-facade-with-cornice-and-fire-escapes.webp ← images/aiphone-intercom/aiphone-intercom-manhattan-masonry-walk-up-with-fire-escapes.webp
- All are job-library photos (not Avigilon equipment, not taken at a named Manhattan address); captions say so. No faces. No Avigilon product photo used (hub only).

### F. Question register (this page)
1. Our Midtown office tower already runs Avigilon cameras at the security desk. Can an Avigilon H4 Video Intercom at the side entrance ring that desk?
2. Can the Avigilon reader on our Manhattan office suite send visitors to reception first and to someone else when reception is out?
3. Some shareholders in our Upper West Side co-op do not use smartphones. How would they answer an Avigilon intercom?
4. Does an Avigilon Alta entrance in our Manhattan building still unlock if the internet goes out?
5. We have an old telephone entry panel on our Manhattan mixed-use building. Can an Avigilon reader reuse its wiring?
6. Our Manhattan property manager asked whether you are an authorized Avigilon dealer. Are you?
7. What will a Manhattan office suite or co-op lobby pay for an Avigilon intercom, and what is billed separately?
8. Our Avigilon intercom in Manhattan calls through but the door will not open. What is usually wrong?
9. Our Manhattan loft building's elevator opens into apartments. Can the Avigilon intercom control it?
10. Does a Manhattan landmark building need approval before an Avigilon reader goes on the front door?
11. After the Avigilon reader is installed on our Manhattan suite, who keeps its firmware current and who controls the Alta account?
12. How long is a pre-war Manhattan lobby without its old entrance panel when it changes over to Avigilon?
- Question-style H2: Avigilon Intercom Not Working in a Manhattan Building? What to Check, and When to Call; Comparing Avigilon Bids for a Manhattan Board or Landlord?

### G. Internal links (each once in context)
- Up: /avigilon-intercom-nyc; across: /avigilon-intercom-brooklyn, /avigilon-intercom-queens, /avigilon-intercom-bronx; area pages: /intercom-installation-manhattan-ny (cost section), /access-control-installation-manhattan (cost section), /intercom-repair-manhattan (troubleshooting section); related: /co-op-board-intercom-upgrade, /condo-intercom-replacement, /intercom-pricing, /free-quote.
- Builder TODO for main run: one contextual link back from /intercom-installation-manhattan-ny is blocked by the OWNER FREEZE (existing page) — log in seo/PROPOSED-EDITS.md instead.

## BROOKLYN

## Brooklyn

### avigilon-intercom-brooklyn — research 2026-12-01 (max-daily run)

Page: /avigilon-intercom-brooklyn (child, up-link /avigilon-intercom-nyc, phone (347) 934-8335, Brooklyn GBP 1282 Troy Ave). Angle: Brooklyn's newer rental and condo buildings (Downtown Brooklyn, Williamsburg/Greenpoint, Gowanus rezoning), office and industrial conversions (Navy Yard, DUMBO, Sunset Park / Industry City), and when Avigilon does or doesn't fit a small walk-up or mixed-use building. Local facts deliberately different from akuvox-intercom-brooklyn (that page used small 2–6 unit lots, prewar share, HPD by story and LPC rowhouse rules; this page uses post-2010 20+ unit buildings, office floor area by community district, HPD by community board since 2024, Gowanus plan). All fetches via Firecrawl on 2026-12-01.

#### A. Avigilon product facts (avigilon.com / docs.avigilon.com / assets.avigilon.com)

| URL | What we took | Section used |
|---|---|---|
| https://www.avigilon.com/access-control/h4-video-intercom | H4 Video Intercom: "integrates a 3MP fisheye camera with a high-performance intercom, featuring echo-canceling and noise reduction technologies"; video management software listed as "Unity On-Premise"; 15 ft max IR range; IK10; IP66; bi-directional communication; Appearance Search support; SIP protocol support; ONVIF S & G conformant; "operators ... quickly identify and talk with a visitor before remotely granting access"; can "audibly warn an intruder to leave the site"; related products: Unity Access, Video Intercom Reader Pro, Video Reader Pro | Product section, cloud vs on-prem, weather, FAQ |
| https://assets.avigilon.com/documents/avigilon-h4-video-intercom-datasheet-en.pdf | PoE IEEE802.3af Class 3 or 12 VDC; Alarm In (1), Alarm Out (2), tamper; recessed mount and surface mount; two-way full-duplex audio, echo cancellation, noise reduction, built-in mic with hardware disable; 3.0 MP, 1.83 mm lens, 170° x 120° view; IR 5 m (15 ft) at 0 lux; IK10 enclosure / IK08 bubble; IP66; -40 °C to 60 °C; SIP for peer-to-peer and PBX voice-only calls; ONVIF Profile S and G; ACC 6.10.2.8+/7.0.0.28+ minimum, 7.8 recommended (Standard or Enterprise); part numbers 3.0C-H4VI-RO1-IR, H4VI-AC-RELY1, H4VI-MT-SURF1, H4VI-RO-CVER1 | Product table, door hardware/power, cloud vs on-prem, weather, repair |
| https://www.avigilon.com/access-control/video-intercom-reader-pro (+ og:description) | "Avigilon Alta Access (formerly Openpath)"; Video Intercom Reader Pro: live video, two-way audio, smart call routing, Virtual Directory, touchless access; 5MP camera; AI-powered call routing; Triple Unlock (wave, phone, key card or remotely); visitors can say a person's name, speak to a receptionist or leave a voicemail; mullion design, PoE, snap-in camera angle; integrates with legacy systems, ONVIF; Alta Access cloud software, remote and mobile management; voice assistant regional language support | Product section, offices, FAQ, myths |
| https://docs.avigilon.com/bundle/op-vid-pro-int-install/page/hardware/op-vid-pro-int/video-intercom-reader.htm | OP-VID-PRO-INT; powered by PoE; "does not need to be wired back to an Avigilon access control unit (ACU). However, an ACU or third-party panel is required to support locking hardware." | Door hardware, AI check, FAQ |
| https://docs.avigilon.com/bundle/op-vid-pro-int-install/page/hardware/troubleshooting-readers-virp.htm | Troubleshooting: go to Alta Access to diagnose and restart the device if necessary | Repair (what an admin can safely check) |
| https://docs.avigilon.com/bundle/alta-access-admin/page/alta-access/devices/register-video-intercom-reader.htm (search snippet) | Video Intercom Reader Pro registered as an ACU during provisioning; Intercoms page in Alta Access | Process (programming), not quoted |
| https://support.avigilon.com/s/article/How-to-add-video-intercom-from-Alta-Access-to-Alta-Video-platform (search snippet) | Video intercom can be added from Alta Access to the Alta Video platform | Cloud section (Alta Video mention) |
| https://www.avigilon.com/access-control/intercom-touch | Intercom Touch: video, audio and door reader with touchscreen directory; 5MP wide-angle IR camera with front LED; keycards, mobile credentials like Apple Wallet, guest passes and QR codes with Alta Visitor, Wave to Unlock; syncs users from people/property management systems; Alta Cloud-Native; single PoE+ cable with 12/24V backup; IK08 and IP65; uses incl. residential and apartment complexes, offices | Product table, rentals/condos, weather |
| https://www.avigilon.com/access-control/video-reader-pro | Video Reader Pro: 5MP camera in mullion reader form; Wave to Unlock, mobile/watch app, HF/LF cards, fobs, Cloud Key; standalone mode compatible with legacy systems; ONVIF Profile S and T; no two-way audio listed (so page calls it a camera reader, not an intercom) | Product table, myths |
| https://www.avigilon.com/access-control/on-premise (og:description) | "Avigilon Unity Access, formerly Avigilon Access Control Manager (ACM), is an on-premise access control system with smart features for browser-based management"; H4 page: "unifies alarm, identity, video and response management" | Cloud vs on-prem, myths |
| https://www.avigilon.com/access-control/cloud (meta) | Avigilon Alta: cloud-based access control; manage doors, users and sites remotely | Cloud section |
| https://www.avigilon.com/industry/multi-family-residential (search excerpt) | Avigilon lists cloud access control, smart video intercoms and visitor management for multifamily buildings, condos and complexes | Rentals/condos section |
| https://www.avigilon.com/about ; /offices ; /intellectual-property (titles) | "Avigilon, a Motorola Solutions company" | Hero stamp, myths, FAQ (we are not Avigilon) |

NOT used / not confirmed: Avigilon warranty terms (page says only that Avigilon's warranty is Avigilon's); any Avigilon prices, licence or subscription amounts ("Get pricing" links only); NDAA/TAA statements (not on the H4 datasheet); Video Intercom Reader Pro datasheet specs (PDF did not render: IP rating, temperature, exact PoE class, OSDP/Wiegand) — page does not state them; Intercom Touch screen size (not on page); OSDP/Wiegand support for any model (not confirmed, not stated); Avigilon partner/dealer program details. The hub-only product photo images/avigilon-video-door-entry.jpg was NOT used. images/access-control-installation/*-openpath-video-reader.webp (an Openpath product shot) NOT used (product photos reserved for the hub).

#### B. Brooklyn local facts

| Query / action | URL | Finding | Section used |
|---|---|---|---|
| SoQL `cd, count(*), sum(unitsres) WHERE borough='BK' AND yearbuilt>=2010 AND unitsres>=20 GROUP BY cd` | https://data.cityofnewyork.us/resource/64uk-42ks.json (MapPLUTO) | CD2 151 lots / 26,557 units; CD1 220 / 22,078; CD6 67 / 11,189; CD5 84 / 10,648; CD3 132 / 7,775; CD16 55 / 5,530; CD14 83 / 5,394; CD8 50 / 5,147; CD9 53 / 4,957; CD4 72 / 4,856; CD17 80 / 4,471; CD13 30 / 3,643; CD7 32 / 2,282; CD15 36 / 1,586; CD11 15 / 972; CD12 20 / 879; CD10 5 / 269; CD18 4 / 195; no CD 6 / 602 | Borough section + table, rentals section, coverage |
| same filter grouped by size | same | 20–49 units 591 lots / 18,582 units; 50–99 290 / 20,386; 100–199 167 / 23,393; 200+ 147 / 56,669 → total 1,195 lots / 119,030 units | Borough section, facts list |
| SoQL `cd, count(*), sum(officearea) WHERE borough='BK' AND officearea>=10000 GROUP BY cd` | same | CD2 193 lots / 25,258,189 sq ft; CD5 103 / 5,939,370; CD3 86 / 5,912,156; CD1 145 / 5,082,584; CD7 56 / 4,025,598; CD6 69 / 3,250,034 … total 1,269 lots / 75,116,280 sq ft (CD2 ≈ 34%) | Offices section, facts list |
| top office-area lots in CD2 and CD7 | same | CD7's largest office-area lot: a six-story building built 1907 with 566,847 sq ft of office area; another CD7 lot built 1920, eight floors, 390,854 sq ft; CD2 includes 1909–1915 industrial-era lots of 418,182–661,850 sq ft. No addresses or owners printed on the page. | Offices section |
| SoQL `communityboard, count(*), count(distinct buildingid) WHERE boro='BROOKLYN' AND upper(novdescription) like '%INTERCOM%' AND inspectiondate>='2024-01-01'` | https://data.cityofnewyork.us/resource/wvxf-dwi5.json (HPD Housing Maintenance Code Violations) | Total 3,414. CB17 409 / 209 bldgs; CB14 407 / 209; CB3 367 / 208; CB9 334 / 155; CB5 268 / 167; CB8 258 / 167; CB4 236 / 153; CB16 225 / 124; CB12 160 / 68; CB1 133 / 81; CB7 100 / 62; CB2 88 / 48; CB6 87 / 53; CB11 82 / 52; CB15 79 / 46; CB10 76 / 41; CB13 65 / 41; CB18 40 / 25 | Borough section + table, walk-ups section |
| "Gowanus Neighborhood Plan rezoning approved 2021" | https://www.nyc.gov/content/planning/pages/our-work/plans/brooklyn/gowanus ; https://www.nyc.gov/assets/planning/downloads/pdf/our-work/plans/brooklyn/gowanus/cpc-certification-presentation-041921.pdf | City Council approved the plan with modifications on November 23, 2021; DCP certification presentation: "Over 8,500 new homes (3,000 affordable)" | Rentals section, coverage |
| Brooklyn Navy Yard | https://www.brooklynnavyyard.org/ ; https://www.brooklynnavyyard.org/meet-our-businesses/ | BNYDC mission: create and preserve quality jobs, grow the modern industrial sector; tenants listed by numbered building (e.g. BLDG 303) | Offices section |
| NYS MDL §50-a | https://www.nysenate.gov/legislation/laws/MDW/50-A (verified in research/aiphone-intercom.md and research/akuvox-intercom.md) | Class A multiple dwellings built/converted after Jan 1 1968 with 8+ apartments need an intercom at the self-locking door with voice to each apartment and release from the apartment | Rentals section, walk-ups, AI check |
| NYC Local Law 63 of 2021 | https://www.nyc.gov/site/hpd/services-and-information/tenant-data-privacy-law.page ; https://intro.nyc/local-laws/2021-63 (verified in research/aiphone-intercom.md, research/akuvox-intercom.md) | Smart access (fobs, apps, biometrics) in class A multiple dwellings: privacy policy, consent, minimum data, destroy authentication data within 90 days, no requirement to use smart access to enter own unit | Rentals section, cloud section, FAQ |
| Community district names (CD1 Greenpoint/Williamsburg, CD2 Downtown Brooklyn/Fort Greene/DUMBO/Navy Yard, CD6 Park Slope/Gowanus/Carroll Gardens/Red Hook, CD7 Sunset Park/Windsor Terrace, CD5 East New York) | general knowledge, not re-queried | Names only | Table labels, coverage |
| Reddit / PAA / AI Overview / Bing | — | EMPTY (not run this build) | — |

#### C. Prices (own site only)
- /intercom-installation-brooklyn-ny pricing block: Brownstone/townhouse $600 – $1,800; Walk-up (4–20 units) $1,200 – $4,500; Commercial $800 – $3,500; free on-site assessment; $250 service call. "Repair & Upgrade $150 – $1,200" NOT used (below $250 START_PRICES); brand cards NOT used.
- /access-control-installation-brooklyn pricing block: Single door $1,500 – $2,500; Multi-door building $4,000 – $15,000; Full building $15,000 – $40,000+. Used as published. Its $195/hr callback line NOT used.
- /intercom-pricing: $250 service call. START_PRICES avigilon-intercom = $250 (tools/check_page.py).
- No Avigilon hardware/licence/subscription prices. Financing: one line, Wisetack, subject to approval.

#### D. First-hand proof
- keywords/avigilon-intercom.md has no first-hand Avigilon notes; DAILY-LOG has no Avigilon CONFIRM lines. Page claims no Avigilon jobs, no customers, no case studies.

#### E. Images (images/avigilon-intercom/, 11 WebP, all scene/library photos; none is an Avigilon product or Avigilon install; no faces)
1. avigilon-intercom-brooklyn-card-reader-fitted-beside-glass-office-door.webp (hero, og) <- low-voltage/low-voltage-installation-brooklyn-14-access-control-reader-wiring.jpg (cropped to remove the technician's head)
2. …-network-rack-patching-for-poe-door-devices.webp <- low-voltage/low-voltage-installation-brooklyn-06-idf-rack-patching.jpg
3. …-cable-bundle-on-j-hooks-above-open-office.webp <- low-voltage/low-voltage-installation-brooklyn-02-jhook-pathway-bundle.jpg
4. …-cable-pull-through-ceiling-grid-in-glass-walled-office.webp <- low-voltage/low-voltage-installation-brooklyn-04-ceiling-grid-bundle-pull.jpg
5. …-back-corridor-to-grey-door-with-lever.webp <- access-control-installation/access-control-installation-williamsburg-grey-back-corridor-door-with-lever-lock.webp
6. …-lobby-soffit-with-dark-coffered-ceiling.webp <- access-control-installation/access-control-installation-williamsburg-lobby-soffit-with-camera-and-recessed-lights.webp
7. …-glass-entrance-wall-with-exit-sign.webp <- access-control-installation/access-control-installation-williamsburg-glass-entrance-wall-below-turret-camera.webp
8. …-cable-bundles-under-beams-above-rack.webp <- access-control-installation/access-control-installation-williamsburg-cable-bundles-under-beams-above-rack.webp
9. …-stone-facade-with-greek-key-cornice.webp <- access-control-installation/access-control-installation-south-williamsburg-stone-facade-with-camera-on-steel-arm.webp
10. …-office-ceiling-above-tall-glass-doors.webp <- alarm-installation/alarm-installation-brooklyn-navy-yard-ceiling-fan-and-vents-above-tall-glass-doors.webp
11. …-drop-ceiling-with-lit-exit-sign.webp <- access-control-installation/access-control-installation-williamsburg-lit-exit-sign-and-small-ceiling-camera.webp
Skipped: staged images showing faces or a printed 844 number on shirts (network-installation Navy Yard set, commercial-security Brooklyn set), the Aiphone panel shot (other brand), product photos of other brands.

#### F. Links
Up /avigilon-intercom-nyc; across /avigilon-intercom-manhattan, /avigilon-intercom-queens, /avigilon-intercom-bronx; once each in context: /intercom-installation-brooklyn-ny, /access-control-installation-brooklyn, /intercom-repair-brooklyn; /intercom-pricing, /warranty.

## QUEENS

## Queens

### avigilon-intercom-queens — research 2026-12-01

Page: /avigilon-intercom-queens (child, up /avigilon-intercom-nyc, phone (347) 434-6392, Bronx GBP 460 E Fordham Rd copied from akuvox-intercom-queens). Angle: Queens buildings run like businesses — Long Island City office towers, loft/office conversions and residential towers; garden co-ops and courtyard buildings on one Alta account; Flushing/Jamaica storefronts with offices/clinics/apartments upstairs; warehouse gates and loading doors (LIC, Maspeth, around JFK, near LaGuardia). Local facts deliberately different from the Akuvox Queens page (PLUTO office/warehouse/co-op classes and HPD by ZIP since 2025, instead of Akuvox's NTA counts, Census language stat, Sunnyside Gardens/Glen Oaks/Bell Park).

#### A. Avigilon product facts (all via Firecrawl, 2026-12-01)

| URL | What we took | Section used |
|---|---|---|
| https://www.avigilon.com/access-control/video-intercom-reader-pro | Video Intercom Reader Pro: "Alta Cloud-Native"; 5MP built-in camera; AI-powered call routing; Triple Unlock; Virtual Directory; "provides live video, two-way audio, smart call routing, a Virtual Directory feature and reliable touchless access"; visitors "can say a person's name, speak to a receptionist or leave a voicemail"; unlock "with a wave, phone, key card or remotely"; mullion design, PoE, snap-in camera angle; "integrates with legacy systems and connects to video platforms via ONVIF"; voice assistant regional language support; og:description "Avigilon Alta Access (formerly Openpath)". Related products blurb: Video Reader Pro "multi-technology reader with a built-in HD camera, providing secure entry with visual verification. Also works in offline environments." | Hardware section + table, LIC, Flushing/Jamaica, upgrades, AI check, Q&A, FAQ 1/5/6 |
| https://docs.avigilon.com/bundle/op-vid-pro-int-install/page/hardware/op-vid-pro-int/video-intercom-reader.htm | OP-VID-PRO-INT: PoE; "does not need to be wired back to an Avigilon access control unit (ACU). However, an ACU or third-party panel is required to support locking hardware." | Hardware, LIC list, network/door hardware, AI check, cost drivers, FAQ 2 |
| https://docs.avigilon.com/bundle/op-vid-pro-int-install/page/hardware/troubleshooting-readers-virp.htm | "go to Alta Access to diagnose the issue and restart the device, if necessary" | Repair section (what an admin can safely check) |
| https://www.avigilon.com/access-control/intercom-touch | Intercom Touch: Alta Cloud-Native; touchscreen directory; 5MP wide-angle IR camera (front LED + IR night vision); 3 Watt speaker; radar-powered door reader; built-in controller; PoE (single PoE+ cable); IK08 and IP65; keycards, mobile credentials like Apple Wallet, guest passes, QR codes with Alta Visitor; Wave to Unlock; surface and flush; "connect to popular people and property management systems to synchronize users" | Hardware + table, LIC, co-ops, warehouses, AI check, FAQ 3 |
| https://www.avigilon.com/access-control/h4-video-intercom | H4 Video Intercom (Unity On-Premise): 3MP fisheye, WDR, adaptive IR, 15 ft max IR range, IK10, IP66, SIP protocol support, ONVIF S & G conformant, echo-canceling and noise reduction | Hardware + table, warehouses, AI check, FAQ 3/12 |
| https://www.avigilon.com/alta | Alta = cloud-native, remote management, AI insights; Unity = "on-premise system that gives full control over data and infrastructure for organizations with dedicated IT resources"; Alta Access "reliable mobile and 100% remote cloud capabilities"; Cloud Connectors for existing video hardware; remote management across multiple sites | Hardware intro, Alta vs Unity section, Q&A |
| https://www.avigilon.com/access-control/on-premise (search excerpt) | Unity Access: "on-premise access control system unifies alarm, identity, video and response management"; "unifies with Unity Video software" | Alta vs Unity |
| https://docs.avigilon.com/bundle/unity-video-client-8-6/page/system-management/video-intercom.htm (search excerpt) | Before a Video Intercom can start a call session, enable microphone and speaker on the device in the Unity client | Warehouses, FAQ 12 |
| https://support.avigilon.com/s/article/How-to-add-video-intercom-from-Alta-Access-to-Alta-Video-platform (search excerpt) | How to add video intercom from Alta Access to Alta Video | Warehouses |
| https://www.avigilon.com/about (search excerpt, title "About Avigilon, a Motorola Solutions Company") | Avigilon is a Motorola Solutions company | Quick answer, ownership section, FAQ 8 |

NOT used / not confirmed: VIRP datasheet specs (PDF did not load — no IP/IK rating, temperature, Wiegand/OSDP claims for VIRP); H4 datasheet (PDF did not load — no H4 PoE/power claim); NDAA, any cybersecurity certifications; "ACM" naming; SIP on Alta devices; any Avigilon prices, licence/subscription amounts, warranty terms; "Alta Video Intercom" used only as the search phrase people use, the page names the product "Video Intercom Reader Pro". Avigilon "24/7 visibility" wording on about page deliberately not reused. No firmware, manuals, wiring diagrams, reset or IP/SIP/VLAN steps.

#### B. Queens local facts

| URL / query | What we took | Section used |
|---|---|---|
| NYC Open Data MapPLUTO (64uk-42ks), SODA via Firecrawl 2026-12-01: `SELECT substring(bldgclass,1,1) c, count(*), sum(unitsres), sum(officearea), sum(retailarea) WHERE borough='QN' GROUP BY c` — https://data.cityofnewyork.us/City-Government/Primary-Land-Use-Tax-Lot-Output-PLUTO-/64uk-42ks | O (office) 1,611 lots, 25,599,179 sq ft office area; E (warehouse) 2,168 lots; S (mixed res/store) 9,318 lots / 21,294 units; K (store) 6,264 lots; D (elevator apts) 2,320 lots / 250,593 units | Borough section, facts list |
| same, class O by ZIP ordered by officearea | 11101 156 lots / 9,742,014 sq ft; 11433 11 / 1,491,636; 11354 75 / 1,027,344; 11432 65 / 1,024,318 | Borough, LIC, Flushing/Jamaica, coverage cards |
| same, class E by ZIP ordered by bldgarea | 11101 389 lots / 12,173,197; 11378 312 / 8,929,662; 11385 130 / 3,428,298; 11434 125 / 2,364,562; 11377 161 / 2,125,228; 11354 125 / 2,005,411; 11413 43 / 1,925,410 | Borough, warehouses, coverage |
| same, class D by ZIP ordered by units | 11375 219 lots / 23,730 units; 11101 113 / 23,096; 11372 188 / 15,837; 11355 161 / 14,213 | Facts list, LIC, coverage |
| same, bldgclass IN (D4, C6, …) | D4 elevator co-ops 692 lots / 95,578 units; C6 walk-up co-ops 317 / 23,760 (≈119,000 co-op units) | Borough, co-op section |
| https://www.nyc.gov/assets/finance/jump/hlpbldgcode.html | DOF building class definitions (D4 elevator cooperative, C6 walk-up cooperative, O office, E warehouse, K store, S mixed) — cited, not re-scraped today | Borough section |
| NYC Open Data HPD Housing Maintenance Code Violations (wvxf-dwi5), SODA via Firecrawl 2026-12-01: boro='QUEENS', upper(novdescription) like '%INTERCOM%', inspectiondate >= 2025-01-01, grouped by zip | 11372 105 viol / 38 bldgs; 11367 66 / 38; 11373 48 / 28; 11354 44 / 19; 11435 41 / 20; 11355 38 / 25; 11377 36 / 26; 11691 33 / 17 | Facts list, coverage card |
| https://www.nysenate.gov/legislation/laws/MDW/50-A (as verified in research/aiphone-intercom.md and research/akuvox-intercom.md) | class A, 8+ apartments, built/converted after Jan 1 1968 must have intercom with door release; majority-tenant written request for older | Co-op section |
| https://www.nyc.gov/site/hpd/services-and-information/tenant-data-privacy-law.page (as verified in research/akuvox-intercom.md Manhattan) | LL63 of 2021: smart access incl. fobs, apps, biometrics; privacy policy; consent; minimum data; can't require smart access to enter own unit | Co-op section, ownership, FAQ 7 |

Note for Anwar: "Flushing and Jamaica Center are the commercial hearts of eastern Queens" and "freight and logistics buildings around JFK in Springfield Gardens and South Jamaica" are general geography, not sourced statistics; the JFK proximity of 11434/11413 is described, not quoted.

#### C. Prices (own site only)
- $250 service call: START_PRICES (avigilon-intercom) in tools/check_page.py; /intercom-pricing.
- /intercom-installation-queens-ny: Commercial $800–$3,500; Multi-unit $1,200–$4,500+ (5–20 units). (Residential $400–$1,800 not used; "Repair & Upgrade $150–$1,200" NOT used — below the $250 call; Akuvox "Starting at $950" NOT used.)
- /access-control-installation-queens: Single door $1,500–$2,500; Multi-door/warehouse $4,000–$15,000; Full building/campus $15,000–$40,000+.
- Avigilon subscriptions/licences: set by Avigilon, listed separately, no numbers.
- Warranty: exact WARRANTY sentence; 30-day labor; 1-year+ paid add-on; Avigilon manufacturer warranty is Avigilon's. Financing one line (Wisetack, subject to approval).

#### D. First-hand proof
- None used. keywords/avigilon-intercom.md has no first-hand Avigilon job notes; no Avigilon CONFIRM lines found. No case studies, reviews or client buildings.

#### E. Images (11, images/avigilon-intercom/, all copied + converted to WebP, originals untouched; all scene/job-library photos, none are Avigilon products, captions say so)
| New file | Source |
|---|---|
| avigilon-intercom-queens-door-station-back-box-terminal-wiring.webp (hero, og:image) | images/apartment-building-security-systems/apartment-building-security-systems-queens-door-station-back-box-terminal-wiring.webp |
| avigilon-intercom-queens-office-lobby-ceiling-above-glass-entrance.webp | images/co-op-security-systems/co-op-security-systems-queens-turret-camera-above-glass-lobby-vestibule.webp |
| avigilon-intercom-queens-network-cable-from-wall-box-on-steel-studs.webp | images/apartment-building-security-systems/apartment-building-security-systems-queens-blue-cable-from-wall-box-on-steel-studs.webp |
| avigilon-intercom-queens-prewar-masonry-facade-with-fire-escapes.webp | images/apartment-building-security-systems/apartment-building-security-systems-queens-prewar-masonry-facade-with-fire-escapes.webp |
| avigilon-intercom-queens-mixed-use-stone-facade-above-storefront.webp | images/apartment-building-security-systems/apartment-building-security-systems-queens-stone-facade-camera-on-steel-arm-above-storefront.webp |
| avigilon-intercom-queens-ground-floor-shop-ceiling-over-shelves.webp | images/condo-security-systems/condo-security-systems-queens-ground-floor-shop-ceiling-over-shelves.webp |
| avigilon-intercom-queens-camera-view-of-walkway-and-parking-lot.webp | images/co-op-security-systems/co-op-security-systems-queens-camera-view-of-brick-wall-walkway-and-parking-lot.webp |
| avigilon-intercom-queens-exterior-fascia-against-winter-sky.webp | images/condo-security-systems/condo-security-systems-queens-exterior-dome-under-fascia-against-winter-sky.webp |
| avigilon-intercom-queens-legacy-telephone-entry-keypad-panel.webp | images/condo-intercom-replacement/condo-intercom-replacement-job-photo-telephone-entry-panel-in-stone-wall.webp |
| avigilon-intercom-queens-old-audio-apartment-station-talk-listen-door.webp | images/property-management-security/property-management-security-queens-job-photo-apartment-intercom-station-talk-listen-door.webp |
| avigilon-intercom-queens-crowded-network-cabinet-over-switches.webp | images/apartment-building-security-systems/apartment-building-security-systems-queens-tangled-cable-cabinet-over-network-switches.webp |

Rejected: images/low-voltage/low-voltage-installation-queens-*.jpg and smart-lock/fiber-optic LIC/Flushing intercom images (look AI-generated/staged, several show technicians' faces); comelit/akuvox Queens scene photos already used on akuvox-intercom-queens (corridor, cable over beam, rack, lobby ceiling, exit-sign ceiling); a rack photo with an identifiable technician face. images/avigilon-video-door-entry.jpg left for the hub only.

#### F. Links (each once in context)
/intercom-repair-queens, /intercom-installation-queens-ny, /access-control-installation-queens, /intercom-pricing, /warranty, /free-quote, /akuvox-vs-butterflymx (related card), /, /avigilon-intercom-nyc (breadcrumb, related card, footer block), /avigilon-intercom-manhattan, /avigilon-intercom-brooklyn, /avigilon-intercom-bronx.

#### G. Question register (this page)
FAQ: (1) Can an Avigilon video intercom in a Long Island City office lobby route visitors to the right company without a front desk? (2) Does an Avigilon intercom reader need a separate controller to unlock a Queens building's door? (3) Which Avigilon intercom holds up at an exposed warehouse gate near JFK? (4) Can a Queens garden co-op manage every courtyard door and gate from one Alta Access account? (5) Our Queens building still has readers marked Openpath; can you add an Avigilon video intercom to them? (6) What does a Queens Avigilon system do when the building's internet goes down? (7) Do tenants in a Queens rental building have to use the Avigilon app to get in? (8) Is Abstract Enterprises Security Systems an authorized Avigilon dealer in Queens? (9) Who pays for Avigilon software on a Queens project, and is it in your quote? (10) Can the Avigilon intercom at a Flushing mixed-use building call the upstairs clinic and the apartments separately? (11) How soon can someone look at an Avigilon intercom that stopped unlocking our Queens door? (12) Can an H4 Video Intercom at our Queens site show up in the Avigilon Unity system we already use? (13) Will you replace the mortise lock or add a new power circuit for an Avigilon door in Queens?
Q&A: Can visitors at our Queens office say a company name instead of looking for a button? / Can a Queens managing agent run several buildings from one Avigilon login? / What happens to the apartment handsets when a Queens building moves to Avigilon? / Can the intercom at our Queens warehouse gate ring several people at once? / Does a Queens tenant leaving the building mean a locksmith visit? / Can our Queens building keep a different brand at one door and Avigilon at the others?

## BRONX

## Bronx

### avigilon-intercom-bronx (2026-12-01)

Page: /avigilon-intercom-bronx (child, up-link /avigilon-intercom-nyc, phone (646) 490-0629, Bronx GBP 460 E Fordham Rd). Angle: Bronx housing stock by era (mid-century elevator buildings hold the most units), large rental portfolios and managing agents (multi-building cloud management), Co-op City / Parkchester-scale complexes, Hunts Point and Port Morris industrial and commercial doors, institutional and nonprofit buildings, Spanish-language greetings, phone-number calling for residents without smartphones. Different local facts from akuvox-intercom-bronx (which used HPD 2026 totals, Grand Concourse district, prewar walk-ups). All pulls via Firecrawl on 2026-12-01.

#### Avigilon products and features confirmed (avigilon.com / docs.avigilon.com)
- query: site:avigilon.com H4 Video Intercom · https://www.avigilon.com/access-control/h4-video-intercom · "Video Management Software: Unity On-Premise"; integrates a 3MP fisheye camera with intercom, echo-canceling and noise reduction; 3 MP, 15 ft max IR range, IK10, IP66; Appearance Search support; SIP protocol support; ONVIF S & G conformant; WDR and adaptive IR; "remotely identify, communicate and authorize access" · used: products section, comparison table, Hunts Point section, FAQ.
- https://assets.avigilon.com/documents/avigilon-h4-video-intercom-datasheet-en.pdf (directQuote) · single network connection for video and audio using PoE; SIP support for peer to peer and PBX voice calls; two-way full duplex audio; 90 dB at 1 m output; built-in microphone with hardware disable; 100BASE-TX, CAT5, RJ-45; ONVIF Profile S and G; Alarm In (1), Alarm Out (2), Tamper Out (1); microSD slot; recessed and surface mount; PoE IEEE802.3af Class 3 or 12 VDC; operating temp -40 °C to 60 °C (-40 °F to 140 °F); IK10 enclosure / IK08 bubble; IP66 · used: comparison table, installation section, troubleshooting (mic hardware disable), seasonal section.
- query: site:avigilon.com Alta Video Intercom Reader · https://www.avigilon.com/access-control/video-intercom-reader-pro (page title "Openpath Video Intercom Reader Pro | Avigilon Alta Access"; og description "Avigilon Alta Access (formerly Openpath)") · Alta Cloud-Native; live video, two-way audio, smart call routing, Virtual Directory, touchless access; 5MP camera; AI-powered call routing; Triple Unlock (wave, phone, key card, remote); voice interface: say a name, speak to receptionist, leave a voicemail; mullion design, PoE, snap-in camera angle; integrates with legacy systems, ONVIF; Alta Access dashboard and mobile · used: products, upgrade, programming, comparison.
- https://docs.avigilon.com/bundle/op-vid-pro-int-install/page/hardware/op-vid-pro-int/video-intercom-reader.htm · VIRP powered by PoE, does not need to be wired back to an ACU; "an ACU or third-party panel is required to support locking hardware" · used: installation section, FAQ.
- https://docs.avigilon.com/bundle/op-vid-pro-int-install/page/hardware/op-vid-pro-int/specifications.htm · OP-VID-PRO-INT: 5MP 2592x1944, IR 9 m (29.53 ft), FOV 109° H; one 2 W speaker, two microphones, noise and echo cancellation; call routing: Direct Connect (state name), Front Desk Connect, Unit Connect (state unit or apartment number), Visual Voicemail; priority ranking, schedules, fallback routing; connection methods: phone number via PSTN, Alta Open app notification, video call to Alta Open app (iOS only); intercom profile per user, nicknames; Virtual Directory QR codes; motion detection; 10GB eMMC failover recording; cloud video storage plans 30/60/90/180 days; SIP mode for VoIP calling on legacy systems; greeting/voicemail languages incl. English (US), Spanish (ES), Spanish (MX); free licenses for 10 unique call recipients, voice assistant packs 50/100/500 purchased in Alta Access; QR code support needs Enterprise or Premium subscription; Smart Hub required for locking hardware; Wiegand in/out to third-party controller; 100 mA relay for doorbell chime; TLS 1.2+; accelerometer tamper; 802.3af/at PoE, 10.8 W; surface mount or US gang box; credentials: Bluetooth LE, Auto Proximity Unlock, Wave to Unlock, Apple Wallet (licensed), 13.56 MHz MIFARE Classic/DESFire/Ultralight CSN, 125 kHz HID Prox/ProxCard/LenelProx; operating -40 °F to 122 °F, cold start -13 °F; IP65 indoor and outdoor; UL 294; NDAA, TAA compliance listed · used: programming, institutional, comparison, seasonal, FAQ, upgrade.
- https://docs.avigilon.com/bundle/op-vid-pro-int-install/page/hardware/troubleshooting-readers-virp.htm · go to Alta Access to diagnose and restart the device; "Disconnect power before servicing" · used: not-working section.
- https://docs.avigilon.com/bundle/op-vid-pro-int-install/page/hardware/issues-virp-vrp.htm · common issues: unlock not triggering (entry configuration / managing ACU), card reads (placement), false touches (wave sensitivity setting), name not found with Direct Connect (linked intercom profiles / access groups), no call notifications (access groups, unit assignment, notification toggle, phone permissions), video not streaming or disconnects (bandwidth, blocked ports, NAT, MTU) · used: not-working section (described, no step-by-step).
- https://docs.avigilon.com/bundle/op-vid-pro-int-install/page/hardware/reset-acu-virp.htm · offline usually means not connected to the Avigilon Alta VPN; check outbound ports (port numbers NOT put on the page) · used: not-working section, FAQ.
- https://docs.avigilon.com/bundle/op-vid-pro-int-install/page/hardware/op-vid-pro-int/backup-battery.htm · backup battery for PoE switch or injector recommended; device must be continuously powered; life-safety concern · used: installation, seasonal/power outage.
- https://www.avigilon.com/access-control/intercom-touch · Alta Cloud-Native; touchscreen directory; 5MP wide-angle IR camera; 3 W speaker; radar-powered door reader; built-in controller; PoE+ with 12/24V backup; IK08 and IP65; keycards, mobile credentials incl. Apple Wallet, guest passes and QR codes with Alta Visitor; Wave to Unlock; single PoE+ cable; surface and flush mounting · used: products, Co-op City/Parkchester, comparison.
- https://www.avigilon.com/access-control/cloud · Alta Access cloud-based; no servers; mobile credentials, guest passes, emergency lockdowns; unlock from browser/mobile/tablet; "doors and credentials will still operate even if internet access is temporarily lost"; manage multiple sites, users and credentials through one platform · used: portfolio section, FAQ.
- https://www.avigilon.com/access-control/on-premise · Unity Access, "formerly Avigilon Access Control Manager (ACM)", on-premise, browser-based; Linux-based appliances; up to 4,000 doors (Enterprise Plus and Virtual only); unifies with Unity Video · used: Co-op City section, products, institutional.
- https://www.avigilon.com/about · "About Avigilon, a Motorola Solutions Company"; "part of the growing Motorola Solutions safety and security ecosystem" · used: who-we-are section.
- Search result only: https://www.avigilon.com/access-control/video-reader-pro (mullion reader with HD camera, "also works in offline environments") · mentioned once as a related product.

#### NOT used / not confirmed
- Any Avigilon hardware, licence or subscription price; Alta tier names beyond "Enterprise or Premium subscription" as printed in the spec footnote.
- ACC intercom configuration specifics, OSDP support for H4 or VIRP (not found on pages read), Bluetooth on H4, keypad on H4, Alta Video Intercom (exact product name "Alta Video Intercom" not found as a product page; Avigilon uses "Video Intercom Reader Pro" and "Intercom Touch").
- VIRP IK rating (not listed in spec table), Avigilon warranty terms, firmware version details, port numbers (kept off the page as DIY network config).
- Video Reader Pro specs (search snippet only).

#### Bronx local facts (NYC Open Data via Firecrawl, 2026-12-01)
- PLUTO 64uk-42ks, `SELECT case(yearbuilt<1940,'pre1940',yearbuilt<1975,'1940-1974',yearbuilt<2000,'1975-1999',true,'2000+') as era, count(*), sum(unitsres) WHERE borough='BX' AND starts_with(bldgclass,'D') AND yearbuilt>0 GROUP BY era` · pre-1940 1,503 lots / 85,916 units; 1940-1974 690 / 134,511; 1975-1999 76 / 10,137; 2000+ 866 / 57,607 (total 3,135 lots / 288,171 units) · used: housing-by-era section + table.
- PLUTO, `borough='BX' AND unitsres>=100` · 694 lots, 192,430 units · used: housing section, portfolio section.
- PLUTO, warehouse/factory classes (E or F) by zip, Bronx · 10474 322 lots; 10454 177; 10457 85; 10461 82; 10451 65; 10466 50 · used: Hunts Point / Port Morris section.
- PLUTO, zip 10475 by class · D: 8 lots, 16,281 units, max 33 floors; 10475 lots with 100+ units: 7 lots / 16,398 units · used: Co-op City section.
- PLUTO, zip 10462 lots with 100+ units · 34 lots / 16,429 units · used: Parkchester section (zip-level, not Parkchester only — page says "in the 10462 ZIP code").
- HPD Housing Maintenance Code Violations wvxf-dwi5, Bronx, novdescription like %INTERCOM%, inspectiondate >= 2026-01-01, grouped by zip, top 8 · 10452 184; 10456 176; 10458 176; 10453 170; 10457 160; 10467 146; 10468 130; 10459 113 · used: portfolio section (by ZIP; the Akuvox page used borough totals and class splits, not ZIPs).
- https://www.coopcity.com/ (search snippet) · "New York State Mitchell-Lama housing cooperative in the northeast Bronx with 15,372 residential units in 35 high-rise buildings and seven (7) townhouse clusters" · used: Co-op City section.
- https://www.parkchesternyc.com/about-us/ (search snippet) · "171 buildings located on 129 landscaped acres" · used: Parkchester section.
- https://edc.nyc/project/hunts-point-peninsula (search snippet) · over 12,600 residents, an Industrial Business Zone, and the Hunts Point Food Distribution Center, "one of the largest wholesale distribution centers in the world" · used: Hunts Point section.
- Rules reused from research/akuvox-intercom.md and research/aiphone-intercom.md (verified there): NYS MDL §50-a (https://www.nysenate.gov/legislation/laws/MDW/50-A); NYC Local Law 63 of 2021 tenant data privacy (https://www.nyc.gov/site/hpd/services-and-information/tenant-data-privacy-law.page) · used: rules section, FAQ (no legal advice).

#### Prices (site only)
- /intercom-installation-bronx-ny "Intercom Installation Cost in Bronx": Residential $400–$1,800; Multi-unit $1,200–$4,500+ (5–20 units); Commercial $800–$3,500. Repair range $150–$1,200 NOT used (below $250 START_PRICES).
- /access-control-installation-bronx "Access Control Installation Cost in the Bronx": Single door $1,500–$2,500; Multi-door / industrial $4,000–$15,000; Full building $15,000–$40,000+.
- /intercom-pricing: $250 service call. START_PRICES avigilon-intercom = $250.
- Warranty: 30-day labor (/warranty), 1-year+ paid add-ons; Avigilon's manufacturer warranty is Avigilon's; exact WARRANTY sentence. Wisetack one line.

#### Images (images/avigilon-intercom/avigilon-intercom-bronx-*.webp, 11, copied not moved)
All real job-library photos from images/door-buzzer-repair/ (Bronx-neighborhood filenames), none show Avigilon equipment; captions say so.
1. glass-entrance-wall-under-drop-ceiling <- door-buzzer-repair-bronxdale-glass-entrance-wall-under-drop-ceiling.webp (hero, og:image)
2. prewar-masonry-front-with-fire-escapes <- door-buzzer-repair-mount-hope-masonry-apartment-front-with-fire-escapes.webp
3. stone-facade-greek-key-band-wall-arm <- door-buzzer-repair-belmont-stone-facade-with-steel-wall-arm.webp
4. tangled-cable-closet-before-cleanup <- door-buzzer-repair-mount-hope-tangled-cable-closet-over-network-switches.webp
5. cable-bundles-dropping-into-rack <- door-buzzer-repair-morrisania-cable-bundles-dropping-into-equipment-rack.webp
6. blue-cable-wall-box-on-steel-studs <- door-buzzer-repair-crotona-park-east-blue-cable-and-wall-box-on-steel-studs.webp
7. white-hall-to-grey-steel-door <- door-buzzer-repair-morrisania-white-hall-ending-at-grey-steel-door.webp
8. tiled-lobby-glass-vestibule-door <- door-buzzer-repair-mott-haven-tiled-lobby-with-glass-vestibule-door-and-exit-sign.webp
9. junction-box-on-storefront-fascia <- door-buzzer-repair-east-tremont-small-black-box-and-junction-box-on-yellow-fascia.webp
10. low-voltage-cable-over-ceiling-beam <- door-buzzer-repair-country-club-low-voltage-cable-bundles-over-ceiling-beam.webp
11. open-ceiling-grid-cable-bundles <- door-buzzer-repair-edenwald-open-ceiling-grid-with-cable-bundles.webp
Skipped: images/intercom-installation/*-network-installation-bronx-* (AI-generated, faces, 844 number on shirts); bronx-river long-ceiling-run (collage artifact); other-brand door-station product photos.
Note: the Queens Avigilon page appears to use different crops/files of some of the same underlying job scenes (cable closet, steel studs, masonry facade); no identical files.

#### First-hand
- None for Avigilon in keywords/avigilon-intercom.md or DAILY-LOG; page makes no first-hand Avigilon job claims.

#### Question register (this page's FAQ)
- Can one Avigilon account cover every building in our Bronx rental portfolio? (FAQ)
- Can Bronx residents without a smartphone still answer an Avigilon lobby call? (FAQ)
- Which Avigilon intercom holds up best at a Hunts Point truck gate or loading dock? (FAQ)
- How many residents can the Avigilon voice directory handle in a large Bronx building? (FAQ)
- Can the lobby greeting on an Avigilon intercom be set in Spanish? (FAQ)
- Our Openpath readers are several years old. Do we need a whole new system to add an Avigilon intercom? (FAQ)
- Do Avigilon intercoms replace the handsets in each Bronx apartment? (FAQ)
- Does Local Law 63 affect an Avigilon smart entry system in a Bronx rental building? (FAQ)
- Will an Avigilon Alta door still open during an internet outage in the building? (FAQ)
- Why does our Avigilon reader show offline in Alta Access when the lobby internet seems fine? (FAQ)
- Can an Avigilon intercom at a Bronx school or clinic ring the front desk first and a manager second? (FAQ)
- Who holds the Avigilon administrator login after you finish in our building? (FAQ)

## Staten Island, Staten Island — /avigilon-intercom-staten-island (factory research, 2026-12-03)

- Search results identify Staten Island applications for **IP-based video intercom panels**, aging telephone-entry replacement, gated communities, apartment buildings, private homes, and commercial properties. The available evidence does not establish that every listed system is Avigilon-branded. — https://www.abstractenterprisessecuritysystems.com/access-control-installation-staten-island

- A local intercom service page describes **5–20-unit Staten Island apartment buildings** as a target for building-wide intercom installation. — https://www.abstractenterprisessecuritysystems.com/intercom-installation-staten-island-ny

- Staten Island residential conditions include **Dongan Hills single-family homes with driveway or gate entry**, South Shore properties set back from the road, and North Shore apartment buildings requiring multi-tenant directory panels. — https://www.abstractenterprisessecuritysystems.com/door-buzzer-installation-staten-island-ny

- One Staten Island intercom provider describes possible upgrade paths as a lobby directory panel, **2-wire video over existing wiring when testing confirms it is suitable**, or a cloud panel that calls residents’ phones without wiring to each apartment. These are general intercom approaches, not proof of a specific Avigilon configuration. — https://senecasecurity.com/intercoms-staten-island/

- Search results describe Staten Island work involving **private houses, office spaces, storefronts, apartment buildings, co-ops, and commercial properties**. — https://douglassecuritysystem.com/

- Search results specifically mention **gated communities**, apartment buildings, and IP video intercom replacement as local access-control use cases. — https://www.abstractenterprisessecuritysystems.com/access-control-installation-staten-island

- Search results mention Staten Island commercial areas including **Howland Hook container-terminal tenants** and Hylan Boulevard commercial properties in connection with enterprise video systems. The source discusses Avigilon cameras and recorders, not specifically Avigilon intercom. — https://www.abstractenterprisessecuritysystems.com/security-camera-repair-staten-island

- A local security page lists Avigilon among brands used or supported alongside Aiphone, Latch, ButterflyMX, Hikvision, Axis, Hanwha, Ring, and others. This establishes advertised brand support, but not a verified Avigilon installation at a named Staten Island property. — https://nycintercomsecuritysystems.com/

- Search results report **24 Staten Island HPD violations mentioning an intercom in 2025**, compared with much higher counts in the other boroughs. This figure should be independently checked against the underlying NYC Open Data record before publication because the search result is a contractor’s summary rather than the city dataset itself. — https://www.abstractenterprisessecuritysystems.com/apartment-building-security-systems-nyc

- The same search results report **903 Staten Island self-closing-door write-ups in 2025**, compared with 24 violations mentioning an intercom. This suggests that door hardware, closing force, latching, electric strikes, and magnetic locks may be a more frequent field issue than the intercom panel itself; the comparison is a contractor’s interpretation and requires verification against NYC Open Data. — https://www.abstractenterprisessecuritysystems.com/apartment-building-security-systems-staten-island

- A Staten Island intercom page states that buildings erected or converted after January 1, 1968, with eight or more apartments are subject to an intercom requirement under New York Multiple Dwelling Law §50-a. Verify the statute and current applicability with counsel or the relevant authority before presenting it as legal advice. — https://senecasecurity.com/intercoms-staten-island/

- A local service page says a failed intercom may actually involve the **electric strike or magnetic lock**, and recommends testing the release hardware during diagnosis. — https://www.abstractenterprisessecuritysystems.com/intercom-repair-nyc

- Search results describe Staten Island co-op or garden-complex deployments as potentially involving one entry panel per building, apartment stations or app accounts, separate power supplies, door releases, and sometimes elevator access control. — https://www.abstractenterprisessecuritysystems.com/co-op-security-systems-staten-island

- Published Staten Island pricing found in the search results includes **$1,200–$4,500 and up** for building-wide intercom work in 5–20-apartment buildings, but this is not an Avigilon-specific price and is not independently verified. — https://www.abstractenterprisessecuritysystems.com/apartment-building-security-systems-staten-island

- Search results identify a published Avigilon AVI-OP video-door-entry reference with an integrated access reader, but do not provide verified Staten Island installation details, current equipment availability, or a confirmed installed-property example. — https://www.abstractenterprisessecuritysystems.com/doorbell-camera-installation-staten-island

- **HPD building-level records:** EMPTY.

- **NYC 311 Staten Island intercom complaint records:** EMPTY.

- **NYC DOB permits specifically tied to Avigilon intercom:** EMPTY.

- **LPC rules or Staten Island historic-district requirements specifically addressing Avigilon intercom installation:** EMPTY.

- **Named Staten Island businesses or blocks with verified Avigilon intercom installations:** EMPTY.

- **Local news reports specifically about Avigilon intercom in Staten Island:** EMPTY.

- **Reddit discussions specifically asking about Avigilon intercom in Staten Island:** EMPTY.

- **Quora questions specifically asking about Avigilon intercom in Staten Island:** EMPTY.

- **Yelp complaints or praise specifically concerning Avigilon intercom or comparable Staten Island intercom service:** EMPTY.

### Questions people ask — Avigilon Intercom in Staten Island

- **EMPTY** — no verified Google People Also Ask question was available in the gathered results — EMPTY

- **EMPTY** — no verified Google People Also Search For or related-search phrase was available in the gathered results — EMPTY

- **EMPTY** — no verified AnswerThePublic-style question was available in the gathered results — EMPTY

- **EMPTY** — no verified Bing question was available in the gathered results — EMPTY

- **EMPTY** — no verified DuckDuckGo question was available in the gathered results — EMPTY

- **EMPTY** — no verified Reddit question was available in the gathered results — EMPTY

- **EMPTY** — no verified Quora question was available in the gathered results — EMPTY

- **EMPTY** — no verified Yelp question, complaint, or praise was available in the gathered results — EMPTY

- **EMPTY** — the gathered search results do not support recording real questions such as “How much does Avigilon intercom cost in Staten Island?” as observed search-platform questions — EMPTY

### AI Overview — Avigilon Intercom in Staten Island

- **EMPTY** — no Google AI Overview result was available in the gathered results for “avigilon intercom Staten Island.”

- **EMPTY** — no Google AI Overview result was available in the gathered results for “avigilon intercom cost Staten Island.”

- **EMPTY** — no AI Overview claims or cited sources could be verified from the gathered results.

Sources:
- https://www.abstractenterprisessecuritysystems.com/intercom-repair-staten-island
- https://www.abstractenterprisessecuritysystems.com/door-buzzer-repair-staten-island-new-york
- https://www.abstractenterprisessecuritysystems.com/door-buzzer-installation-staten-island-ny
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-staten-island-ny
- https://senecasecurity.com/intercoms-staten-island/
- https://www.abstractenterprisessecuritysystems.com/intercom-repair-nyc
- https://www.abstractenterprisessecuritysystems.com/access-control-installation-staten-island
- https://douglassecuritysystem.com/
- https://www.abstractenterprisessecuritysystems.com/security-camera-repair-staten-island
- https://nycintercomsecuritysystems.com/
- https://www.abstractenterprisessecuritysystems.com/apartment-building-security-systems-staten-island
- https://www.abstractenterprisessecuritysystems.com/apartment-building-security-systems-nyc
- https://www.abstractenterprisessecuritysystems.com/co-op-security-systems-staten-island
- https://www.abstractenterprisessecuritysystems.com/access-control-installation-nyc
- https://www.abstractenterprisessecuritysystems.com/doorbell-camera-installation-staten-island

## Hudson Valley hub, Hudson Valley — /avigilon-intercom-hudson-valley (factory research, 2026-12-05)

- The exact place name **“Hudson Valley hub”** was not verified as a municipality, neighborhood, building, or official geographic designation. Available results use **Hudson Valley** as a six-county service region covering Westchester, Rockland, Orange, Putnam, Dutchess, and Ulster counties. — https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-hudson-valley

- A local commercial-security provider describes video-intercom use in **lobbies, tenant suites, delivery doors, vehicle gates, and front-desk entry points**, with visitor calling, door release, and entry logging integrated with access control. — https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-hudson-valley

- The same source identifies a regional mix of **businesses, offices, warehouses, government-related facilities, contractor sites, apartment buildings, and gated properties** as relevant security environments, but it does not provide independently verified Avigilon-specific installations at named Hudson Valley addresses. — https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-hudson-valley

- Avigilon intercom work in this region may involve two different product environments: the **H4 Video Intercom** for Avigilon Unity/on-premise deployments and the **Video Intercom Reader Pro** or **Intercom Touch** for Avigilon Alta/cloud deployments. — https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-nyc

- The Avigilon Video Intercom Reader Pro requires an access-control unit or third-party panel to operate locking hardware; an intercom device alone does not necessarily control the electric strike, maglock, gate operator, or other lock. — https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-nyc

- Hudson Valley projects may require coordination between the intercom, **existing telephone-entry equipment, access-control controllers, electric locks, request-to-exit devices, door-position contacts, gate operators, network switches, PoE, and building IT policies**. The available local source discusses these system categories but does not publish a Hudson Valley-specific wiring standard. — https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-hudson-valley

- Existing buildings may require **analog-to-IP conversion or replacement of legacy intercom systems**, especially in apartment properties with older door stations and riser wiring. A regional apartment-security page specifically describes integrating video intercom and upgrading analog systems to IP. — https://www.abstractenterprisessecuritysystems.com/apartment-building-security-camera-installation-orange-county

- Multifamily buildings are a significant use case. A New York tenants-rights source cited by a local service page states that multiple dwellings with **eight or more apartments** must have a two-way voice intercom system under the described state requirement. The source should be checked against the current statutory text before publication. — https://www.abstractenterprisessecuritysystems.com/comelit-intercom-orange-county

- Apartment, condominium, office, warehouse, municipal, institutional, and gated-estate properties may present different entry conditions: a staffed lobby, remote door release, multiple tenant directories, package-delivery access, vehicle gates, or long distances between the visitor station and the controlled door. — https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-hudson-valley

- **NDAA procurement considerations** may matter for government, federally funded, or defense-adjacent properties. A local provider identifies Avigilon among lines it presents as compliant alternatives for certain federally connected work, but the page does not constitute a government procurement determination. — https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-hudson-valley

- A listed Avigilon Premier Partner is located at **420 Columbus Avenue, Valhalla, New York**, providing a locally relevant vendor connection in Westchester County. The result does not establish that the business installs or services every Avigilon intercom model throughout the Hudson Valley. — https://www.itgdesigns.com/

- Local blocks, named businesses, Hudson Valley 311 complaints, HPD violations, DOB permits, LPC rules, local-news coverage, and Reddit discussions specifically concerning **Avigilon intercom** were not verified in the gathered results. — EMPTY

- A specific Hudson Valley Yelp complaint or praise item about Avigilon intercom installation, repair, wiring, or service was not verified in the gathered results. — EMPTY

- A specific Quora question about Avigilon intercom in Hudson Valley or the broader Hudson Valley region was not verified in the gathered results. — EMPTY

### Questions people ask — Avigilon Intercom in Hudson Valley hub

- Questions appearing in Google People Also Ask for **“avigilon intercom Hudson Valley hub”** or **“avigilon intercom Hudson Valley”** were not captured in the gathered results. — EMPTY

- Google People Also Search For / related searches for those exact queries were not captured in the gathered results. — EMPTY

- AnswerThePublic-style question fan-out for who, what, why, how, cost, can, is, and versus queries was not captured in the gathered results. — EMPTY

- Bing-specific questions were not captured in the gathered results. — EMPTY

- DuckDuckGo-specific questions were not captured in the gathered results. — EMPTY

- Reddit threads in r/HudsonValleyhub, r/HudsonValley, r/AskNYC, r/homesecurity, or r/longisland asking about Avigilon intercom in the Hudson Valley were not verified in the gathered results. — EMPTY

- Quora questions about Avigilon intercom in the Hudson Valley were not verified in the gathered results. — EMPTY

- Yelp questions, complaints, or praise about comparable intercom or access-control services near the Hudson Valley were not captured in the gathered results. — EMPTY

### AI Overview — Avigilon Intercom in Hudson Valley hub

- Google AI Overview for **“avigilon intercom Hudson Valley hub”** was not captured or verified. — EMPTY

- Google AI Overview for **“avigilon intercom cost Hudson Valley”** was not captured or verified. — EMPTY

- AI Overview claims and the sources cited by Google were not available in the gathered results. — EMPTY

Sources:
- https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-hudson-valley
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-nyc
- https://www.abstractenterprisessecuritysystems.com/doorbell-camera-installation-hudson-valley
- https://www.abstractenterprisessecuritysystems.com/comelit-intercom-hudson-valley
- https://www.abstractenterprisessecuritysystems.com/security-camera-repair-hudson-valley
- https://www.abstractenterprisessecuritysystems.com/intercom-repair-hudson-valley
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-bronx
- https://www.itgdesigns.com/
- https://www.abstractenterprisessecuritysystems.com/comelit-intercom-westchester-county
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-staten-island
- https://www.abstractenterprisessecuritysystems.com/comelit-intercom-orange-county
- https://www.abstractenterprisessecuritysystems.com/apartment-building-security-systems-dutchess-county
- https://www.abstractenterprisessecuritysystems.com/access-control-installation-nassau-county
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-manhattan
- https://www.abstractenterprisessecuritysystems.com/apartment-building-security-camera-installation-orange-county

## Long Island hub, Long Island — /avigilon-intercom-long-island (factory research, 2026-12-05)

- An authorized Avigilon integrator advertises integrated surveillance, AI analytics, access control, and intercom solutions for multifamily properties across NYC and Long Island. https://www.intelli-tec.net/avigilon/

- Integrated Wireless Technologies in Holbrook states that Avigilon Control Center can work with existing access control, intercom, external alarm, and point-of-sale systems. https://www.goiwt.com/avigilon/

- The same Long Island provider describes Avigilon’s H4 Video Intercom as a way for education facilities to communicate with visitors and approve or deny entry at main entrances. https://www.goiwt.com/avigilon/industries/education.htm

- A Plainview-based communications provider describes Avigilon access control with live video and intercom capabilities and lists a Long Island office at 234 Newtown Road, Plainview. https://www.telecomny.com/avigilon/access-control-cloud.htm

- Telecom Communications describes Avigilon Smart Readers as supporting multiple credential technologies and built-in video and intercom capabilities. https://www.telecomny.com/avigilon/access-control.htm

- A Long Island commercial-security provider describes video intercoms integrated with cameras, access control, intrusion alarms, and other security systems for Nassau and Suffolk businesses. Its examples include offices, multifamily properties, storefronts, and defense-adjacent businesses. https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-long-island

- A Nassau County access-control page identifies Avigilon Alta as a mobile-first cloud platform with mobile credentials and video integration, and gives examples involving Garden City and Mineola office tenants. https://www.abstractenterprisessecuritysystems.com/access-control-installation-nassau-county

- The Nassau County page also describes a 1990s DoorKing telephone-entry replacement using HID readers, Avigilon Alta cloud access control, an LPR gate camera, and an Aiphone intercom. This is a provider-published example, not independent documentation of a specific Long Island installation. https://www.abstractenterprisessecuritysystems.com/access-control-installation-nassau-county

- A Long Island doorbell-camera page identifies Avigilon AVI-OP video door entry with an integrated access reader as an option for managed buildings. https://www.abstractenterprisessecuritysystems.com/doorbell-camera-installation-long-island

- The available results indicate that relevant local applications include multifamily entrances, schools, managed commercial buildings, offices, storefronts, gated properties, and sites requiring integration with existing access control or alarm systems. These applications are supported by provider descriptions rather than municipal records. https://www.intelli-tec.net/avigilon/ https://www.goiwt.com/avigilon/industries/education.htm https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-long-island

- Existing wiring and system integration are material service considerations: providers describe retaining or integrating existing intercom, access-control, alarm, POS, gate, and camera systems rather than treating the intercom as an isolated device. https://www.goiwt.com/avigilon/ https://www.abstractenterprisessecuritysystems.com/access-control-installation-nassau-county

- Avigilon’s own product page states that smart-intercom pricing can range from approximately $100 to more than $5,000 depending on features and capabilities. This is a broad product-level range, not a local installed price. https://www.avigilon.com/access-control/intercom-touch

- A local provider publishes a $250 starting point for an Avigilon intercom service call in its Staten Island guide, but that is not a Long Island price and should not be presented as a Long Island quote. https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-staten-island

- A provider’s NYC guide publishes indicative ranges for multi-unit intercoms, commercial entrance intercoms, single-door access control, and larger enterprise deployments; the page states that Long Island can book through the NYC guide. These are provider-published estimates, not official Avigilon pricing. https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-nyc

- A Queens provider page says Avigilon Alta subscriptions or Unity licensing are shown separately in its quotes, indicating that recurring licensing may be distinct from hardware and installation. This page is not specific to Long Island. https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-queens

- A Long Island-area integrator describes Avigilon Alta, 2N, and Aiphone systems as capable of being integrated with access control for multifamily residential, commercial real-estate, corporate, and mission-critical facilities; its listed Long Island City office is at 37th Avenue. https://www.wesnyc.com/

- No verified Long Island hub-specific HPD violations were found. EMPTY.

- No verified Long Island hub-specific 311 complaints concerning Avigilon intercoms were found. EMPTY.

- No verified Long Island hub-specific DOB permits concerning Avigilon intercom installations were found. EMPTY.

- No verified Long Island hub-specific LPC rules affecting Avigilon intercom installation were found. EMPTY.

- No verified local news report about Avigilon intercom in Long Island hub was found. EMPTY.

- No verified Reddit thread specifically asking about Avigilon intercom in Long Island hub or Long Island was found in the gathered results. EMPTY.

- A Reddit discussion about video intercoms for a small NYC building mentions Avigilon Alta Video Intercom Pro, including app or mobile-number connections, a voice directory, QR-code directory, and multiple-language support. The thread is NYC-focused and not specific to Long Island. https://www.reddit.com/r/accesscontrol/comments/1phe7e7/its_almost_2026_whats_the_best_video_intercom/nsyfexv/

- No verified Quora question specifically about Avigilon intercom in Long Island hub or Long Island was found. EMPTY.

- No verified Yelp complaint or praise specifically about Avigilon intercom service near Long Island was found. EMPTY.

### Questions people ask — Avigilon Intercom in Long Island hub

- What is Avigilon intercom? — where seen: EMPTY — source URL: EMPTY

- How much does Avigilon intercom cost in Long Island? — where seen: EMPTY — source URL: EMPTY

- How much does an Avigilon smart video intercom cost? — where seen: Avigilon product pricing page, not a recorded PAA/PASF result — source URL: https://www.avigilon.com/access-control/intercom-touch

- Can Avigilon intercom connect to a mobile phone or app? — where seen: Reddit discussion — source URL: https://www.reddit.com/r/accesscontrol/comments/1phe7e7/its_almost_2026_whats_the_best_video_intercom/nsyfexv/

- Does Avigilon intercom work with existing access control? — where seen: local provider page — source URL: https://www.goiwt.com/avigilon/

- Can Avigilon intercom integrate with cameras and alarms? — where seen: local provider page — source URL: https://www.goiwt.com/avigilon/

- Can Avigilon intercom be used in a multifamily building? — where seen: local integrator page — source URL: https://www.intelli-tec.net/avigilon/

- Can Avigilon intercom be used at a school entrance? — where seen: local provider page — source URL: https://www.goiwt.com/avigilon/industries/education.htm

- Does Avigilon intercom support video communication? — where seen: local provider page — source URL: https://www.telecomny.com/avigilon/access-control-cloud.htm

- Does Avigilon intercom support mobile credentials? — where seen: local provider page — source URL: https://www.telecomny.com/safetech/solutions/cloud-based-access-control.htm

- Can Avigilon intercom replace an older telephone-entry system? — where seen: local provider example describing replacement of a DoorKing telephone-entry system — source URL: https://www.abstractenterprisessecuritysystems.com/access-control-installation-nassau-county

- Can Avigilon intercom integrate with a gate or LPR camera? — where seen: local provider example — source URL: https://www.abstractenterprisessecuritysystems.com/access-control-installation-nassau-county

- Does Avigilon intercom support QR-code directories? — where seen: Reddit discussion — source URL: https://www.reddit.com/r/accesscontrol/comments/1phe7e7/its_almost_2026_whats_the_best_video_intercom/nsyfexv/

- Does Avigilon intercom support multiple languages? — where seen: Reddit discussion — source URL: https://www.reddit.com/r/accesscontrol/comments/1phe7e7/its_almost_2026_whats_the_best_video_intercom/nsyfexv/

- What does Avigilon Alta licensing cost? — where seen: EMPTY — source URL: EMPTY

- Is Avigilon intercom suitable for a small two- to four-unit building? — where seen: EMPTY — source URL: EMPTY

- How is Avigilon intercom wired in an older Long Island building? — where seen: EMPTY — source URL: EMPTY

- Does Avigilon intercom require new network cabling? — where seen: EMPTY — source URL: EMPTY

- Is Avigilon intercom better than Aiphone, 2N, ButterflyMX, or DoorBird? — where seen: EMPTY — source URL: EMPTY

- Who installs or repairs Avigilon intercom in Long Island? — where seen: local provider pages — source URL: https://www.intelli-tec.net/avigilon/

- Does Avigilon intercom require a licensed low-voltage contractor? — where seen: EMPTY — source URL: EMPTY

- What Avigilon intercom problems require service? — where seen: EMPTY — source URL: EMPTY

- Are Avigilon intercom repairs available in Nassau and Suffolk? — where seen: local service-provider page — source URL: https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-long-island

- What is the difference between Avigilon Alta and Avigilon Unity? — where seen: EMPTY — source URL: EMPTY

- Does Avigilon intercom work with an existing door strike, maglock, or gate operator? — where seen: EMPTY — source URL: EMPTY

- Are there Long Island DOB or LPC restrictions on Avigilon intercom equipment? — where seen: EMPTY — source URL: EMPTY

- Are there Avigilon intercom complaints on Long Island Yelp? — where seen: EMPTY — source URL: EMPTY

### AI Overview — Avigilon Intercom in Long Island hub

- AI Overview for “avigilon intercom Long Island hub”: EMPTY. No Google AI Overview result or cited source was available in the gathered search results.

- AI Overview for “avigilon intercom cost Long Island”: EMPTY. No Google AI Overview result or cited source was available in the gathered search results.

- No verifiable AI Overview claims or cited sources can be quoted without a captured Google result.

Sources:
- https://www.intelli-tec.net/avigilon/
- https://www.goiwt.com/avigilon/index.htm
- https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-long-island
- https://www.telecomny.com/avigilon/access-control-cloud.htm
- https://www.telecomny.com/avigilon/access-control.htm
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-staten-island
- https://www.wesnyc.com/
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-nyc
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-queens
- https://www.goiwt.com/avigilon/industries/education.htm
- https://www.abstractenterprisessecuritysystems.com/doorbell-camera-installation-long-island
- https://www.avigilon.com/access-control/intercom-touch
- https://www.abstractenterprisessecuritysystems.com/access-control-installation-nassau-county
- https://www.telecomny.com/safetech/solutions/cloud-based-access-control.htm
- https://www.reddit.com/r/accesscontrol/comments/1phe7e7/its_almost_2026_whats_the_best_video_intercom/nsyfexv/

## Suffolk, Suffolk — /avigilon-intercom-suffolk-county (factory research, 2026-12-05)

- A Suffolk County commercial-security integrator describes video intercom applications in **lobbies, medical suites, delivery doors, gates, retail, offices, industrial parks, yards, and seasonal East End properties**, with visitor video, directory calling, door release, and entry logging integrated with access control — https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-suffolk-county
- The same source identifies Suffolk-specific environmental considerations for exterior installations, including **harborfront and East End locations** where marine-rated housings may be appropriate — https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-suffolk-county
- An Avigilon service provider in Holbrook states that Avigilon systems can work with existing **access control, intercom, external alarms, and point-of-sale systems**, relevant to retrofit projects in occupied commercial buildings — https://www.goiwt.com/avigilon/index.htm
- Avigilon’s H4 Video Intercom is presented for **school main entrances**, allowing operators to communicate with visitors and approve or deny access — https://www.goiwt.com/avigilon/industries/education.htm
- A Suffolk County doorbell-installation page identifies Avigilon’s **AVI-OP video door entry with integrated access reader** as an option for managed buildings rather than ordinary residential doorbell-only applications — https://www.abstractenterprisessecuritysystems.com/doorbell-camera-installation-suffolk-county
- A Suffolk County multifamily-security source describes **garden complexes, condominiums, townhouse communities, co-ops, and multifamily buildings** as local building types where video intercom and analog-to-IP upgrades may be relevant — https://www.abstractenterprisessecuritysystems.com/apartment-building-security-camera-installation-nassau-county
- That source says Avigilon is used for higher-specification buildings, including properties with **HUD or federal funding**, and mentions NDAA Section 889 considerations; this is a project-specific procurement issue, not proof that every Suffolk property requires Avigilon — https://www.abstractenterprisessecuritysystems.com/apartment-building-security-camera-installation-nassau-county
- A Long Island integrator advertises video-intercom installation, integration, repair, and maintenance for **enterprise and stand-alone systems**, including access control, biometrics, visitor management, parking gates, and perimeter protection, with Suffolk County among its service areas — https://www.thebluebook.com/iProView/800004/intelli-tec-security-services/subcontractors/
- An additional Suffolk County intercom installer advertises installation services in the county but does not establish that it is an Avigilon-authorized provider — https://vertexsecurity.com/intercom-systems/suffolk-county/
- A Suffolk County commercial-security page describes Avigilon-class systems alongside Axis and Hanwha, and Avigilon Alta alongside other cloud-access platforms; the page does not provide a Suffolk-specific Avigilon intercom model, price, permit requirement, or completed-project record — https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-suffolk-county
- Search results did not provide verified Suffolk city data specifically linking Avigilon intercom work to **HPD violations, 311 complaints, DOB permits, or LPC rules**. **EMPTY**
- Search results did not provide a verified Suffolk-specific local-news article about Avigilon intercom installations, failures, disputes, or neighborhood demand. **EMPTY**
- Search results did not provide a verified Reddit thread specifically asking about Avigilon intercom in Suffolk, Suffolk County, or Long Island. **EMPTY**
- Search results did not provide a verified Quora question specifically about Avigilon intercom in Suffolk or Suffolk County. **EMPTY**
- Search results did not provide a verified Yelp complaint or praise specifically naming Avigilon intercom in Suffolk County. **EMPTY**
- No Suffolk-specific wiring topology, building-code requirement, landmark restriction, permit number, or municipal approval rule for Avigilon intercom was found in the gathered results. **EMPTY**

### Questions people ask — Avigilon Intercom in Suffolk

- **EMPTY** — PAA — source URL unavailable
- **EMPTY** — PASF / related searches — source URL unavailable
- **EMPTY** — AnswerThePublic who/what/why/how/cost/can/is/vs questions — source URL unavailable
- **EMPTY** — Bing — source URL unavailable
- **EMPTY** — DuckDuckGo — source URL unavailable
- **EMPTY** — Reddit — source URL unavailable
- **EMPTY** — Quora — source URL unavailable
- **EMPTY** — Yelp — source URL unavailable

### AI Overview — Avigilon Intercom in Suffolk

- **EMPTY** — No verified Google AI Overview text or cited source was available in the gathered results for “avigilon intercom Suffolk.”
- **EMPTY** — No verified Google AI Overview text or cited source was available in the gathered results for “avigilon intercom cost Suffolk.”

Sources:
- https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-suffolk-county
- https://www.abstractenterprisessecuritysystems.com/security-camera-repair-long-island
- https://www.goiwt.com/avigilon/index.htm
- https://www.abstractenterprisessecuritysystems.com/doorbell-camera-installation-suffolk-county
- https://www.goiwt.com/avigilon/industries/education.htm
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-staten-island
- https://www.abstractenterprisessecuritysystems.com/warehouse-security-camera-installation-suffolk-county
- https://www.intelli-tec.net/avigilon/
- https://www.thebluebook.com/iProView/1871192/abstract-enterprises-security-systems/subcontractors/
- https://www.thebluebook.com/iProView/800004/intelli-tec-security-services/subcontractors/
- https://www.abstractenterprisessecuritysystems.com/apartment-building-security-camera-installation-nassau-county
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-nassau-county-new-york
- https://www.abstractenterprisessecuritysystems.com/doorbell-camera-installation-long-island
- https://www.abstractenterprisessecuritysystems.com/commercial-security-camera-installation-nassau-county
- https://vertexsecurity.com/intercom-systems/suffolk-county/


## Hudson Valley hub, Hudson Valley — /avigilon-intercom-hudson-valley (max-daily research, 2026-12-05)

- Avigilon Intercom Touch (Alta): one device combining video, audio, access and an interactive directory; 7-inch impact-resistant touchscreen directory that doubles as a keypad; built-in reader (wave, tap a phone, PIN); built-in access controller, powered by a single PoE+ cable; 5MP IR camera with analytics; Alta Visitor time-limited QR codes; noise-cancelling two-way audio; dual LED lighting; IP65 and IK08; customizable backgrounds/messages/button layouts; managed from the Alta dashboard — https://www.avigilon.com/fs/documents/Intercom-Touch-One-Pager.pdf
- Intercom Touch "powered and connected by a single POE+ cable. No extra hardware is required to connect it to your Avigilon Alta system" — https://www.avigilon.com/access-control/intercom-touch
- Intercom Touch install guide (model OP-VID-TSN-7) explains install/config as part of an Alta access control system — https://www.avigilon.com/fs/documents/op-vid-tsn-7-install-pdf-en.pdf
- H4 Video Intercom (Unity on-premise), Video Intercom Reader Pro (Alta; needs an ACU or third-party panel / Smart Hub for locking hardware), Video Reader Pro (no call button) — confirmed in research/avigilon-intercom.md silo-wide section, 2026-12-01 Firecrawl of avigilon.com pages and datasheets — https://www.avigilon.com/access-control/h4-video-intercom ; https://www.avigilon.com/access-control/video-intercom-reader-pro ; https://docs.avigilon.com/bundle/op-vid-pro-int-install/page/hardware/op-vid-pro-int/video-intercom-reader.htm
- NY Multiple Residence Law applies to all cities under 325,000 population and to all towns and villages — https://www.nysenate.gov/legislation/laws/MRE/3
- NY Multiple Dwelling Law applies to cities of 325,000+ and to any city, town or village that adopts it by local law (articles/sections enumerated) — https://www.nysenate.gov/legislation/laws/MDW/3 ; https://www.metcouncilonhousing.org/new-york-city-and-state-housing-standards
- NYS AG tenants' rights guide: under MDL, buildings with 8+ apartments must have a two-way voice intercom from each apartment to the front door with buzz-open — https://ag.ny.gov/sites/default/files/tenants_rights.pdf
- Westchester County office Q3 2026: overall vacancy 24.0% (down 61 bps YOY, up 86 bps QOQ); asking rent $30.63 psf; Class A $31.26; White Plains CBD highest at $34.44 psf; leasing down 26.4% YOY — https://www.cushmanwakefield.com/en/united-states/insights/us-marketbeats/connecticut-marketbeats/westchester-county-office
- Lincoln Property Co Q3 2026: Westchester office vacancy 24.87% — https://lpc.com/wp-content/uploads/WCC_Office_MarketReport_Q3_2026_final.pdf
- 360 Hamilton Ave, White Plains: six leases totaling ~34,200 sf bring the building to 85% occupancy (TKF Burnside) — https://www.hgar.com/six-leases-totaling-34-200-square-feet-bring-white-plains-office-building-to-85-occupancy
- New Rochelle downtown towers: Encore, 29 stories, 241 residences, 95% leased (Apr 2025) — https://www.mannpublications.com/mannreport/2025/04/23/encore-high-rise-luxury-tower-in-new-rochelle-reaches-95-leased-and-debuts-exclusive-spa/
- Proposed Walmart fulfillment center near Route 17K / Stone School House Road (Town of Wallkill, Orange/Sullivan border): ~1.5 million sf of warehouse/distribution, truck parking and loading; $1.6–1.8B investment — https://www.hgar.com/walmart-fulfillment-center-in-orange-county-advances-with-construction-labor-agreement
- City of Newburgh logistics center groundbreaking, expected completion August 2026 (Newburgh IDA / Mid Hudson Times) — https://newburghindustrialdevelopmentagency.org/press-cf/developers-break-ground-on-distribution-center-in-city-of-newburgh/
- Newburgh Class A logistics building marketed with tenant not public — https://hudsonvalleypost.com/massive-hudson-valley-warehouse-in-newburgh-almost-complete/
- Orange-Ulster BOCES Axelrod Education Center (Amy Bull Crist Campus, Goshen): new single point of entry security vestibule — https://www.ouboces.org/about-us/capital-project
- Hudson City School District $8.345M 2025 capital project: replacing 21 exterior doors and renovating interior fire door hardware — https://www.hudsoncsd.org/departments-programs/facilities/2025-capital-project-energy-performance-contract/
- Superintendent capital project update (Mar 2026): "Secure daytime entrance with gate, camera, and intercom" — https://go.boarddocs.com/ny/pvufsd/Board.nsf/files/DS9TH777674E/$file/Supt.%20Update%20on%20Capital%20Project%203.17.26.pdf
- PAA / Reddit / AI Overview for "avigilon intercom hudson valley": EMPTY (not captured this run)

## Westchester, Westchester — /avigilon-intercom-westchester-county (factory research, 2026-12-05)

- Avigilon-related commercial security offerings identified for Westchester include Avigilon video systems and Avigilon Alta access-control platforms; the available result describes applications across corporate, government-adjacent, and commercial properties. — https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-westchester
- A local Westchester intercom-installation result identifies **apartment buildings, houses, and buildings requiring smartphone, handset, or IP-based entry systems** as relevant service contexts, but it does not specifically document an Avigilon intercom deployment. — https://www.abstractenterprisessecuritysystems.com/intercom-installation-westchester-new-york
- A Westchester video-intercom installer describes residential installations using a camera at the entrance and either an indoor screen or mobile application. — https://www.yonkerstech.com/videointercom
- A Westchester commercial-security provider advertises commercial door, intercom, access-control, fire-rated-door, storefront-security, and hardware work across the county. — https://www.parkercustomsecurity.com/westchester-county
- Avigilon Alta, 2N, and integrated visitor-management systems are listed by a regional electronic-security company; the result states that these systems can integrate with Avigilon Alta, Avigilon Unity, LenelS2, AMAG, and Genetec platforms. — https://www.wesnyc.com/services
- A regional Avigilon dealer advertises design, installation, and support for Avigilon video and access control in the New York/New Jersey area. The result does not establish a Westchester-specific project. — https://www.paxsecurity.com/brands/avigilon
- The available results do not provide verified Westchester-specific information about HPD violations, 311 complaints, DOB permits, or LPC rules bearing directly on Avigilon intercom installations. **EMPTY**
- The available results do not provide verified local news reports or Reddit discussions specifically about Avigilon intercom in Westchester. **EMPTY**
- The available results do not identify specific Westchester businesses or blocks where Avigilon intercom is documented as installed. **EMPTY**
- The available results do not establish Westchester-specific wiring conditions, building-by-building retrofit constraints, permit requirements, or landmark-preservation rules for Avigilon intercom. **EMPTY**
- No verified Westchester-specific Avigilon intercom pricing was found. A Bronx service-page result states that an existing-system service call begins at $250, but that is not Westchester pricing and should not be presented as a Westchester quote. — https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-bronx
- No verified Google People Also Ask results, People Also Search For results, or related-search results were captured. **EMPTY**
- No verified AnswerThePublic-style results were captured. **EMPTY**
- No verified Bing question results were captured. **EMPTY**
- No verified DuckDuckGo question results were captured. **EMPTY**
- No verified Reddit threads were captured in r/Westchester, r/AskNYC, r/homesecurity, or r/longisland. **EMPTY**
- No verified Quora questions were captured. **EMPTY**
- No verified Yelp complaints or praise concerning Avigilon intercom or comparable nearby services were captured. **EMPTY**

### Questions people ask — Avigilon Intercom in Westchester

- EMPTY — PAA — EMPTY
- EMPTY — PASF — EMPTY
- EMPTY — AnswerThePublic — EMPTY
- EMPTY — Bing — EMPTY
- EMPTY — DuckDuckGo — EMPTY
- EMPTY — Reddit — EMPTY
- EMPTY — Quora — EMPTY
- EMPTY — Yelp — EMPTY

### AI Overview — Avigilon Intercom in Westchester

- EMPTY — no verified Google AI Overview result was captured for “avigilon intercom Westchester.”
- EMPTY — no verified Google AI Overview result was captured for “avigilon intercom cost Westchester.”

Sources:
- https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-westchester
- https://www.paxsecurity.com/brands/avigilon
- https://www.wesnyc.com/services
- https://www.abstractenterprisessecuritysystems.com/security-camera-repair-westchester-county
- https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-hudson-valley
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-westchester-new-york
- https://www.abstractenterprisessecuritysystems.com/doorbell-camera-installation-westchester-county
- https://www.abstractenterprisessecuritysystems.com/commercial-security-camera-installation-westchester-county
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-bronx
- https://www.yonkerstech.com/videointercom
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-westchester-county-ny
- https://nyitservice.com/intercom-systems/
- https://www.parkercustomsecurity.com/westchester-county
- https://www.abstractenterprisessecuritysystems.com/apartment-building-security-camera-installation-orange-county
- https://www.abstractenterprisessecuritysystems.com/intercom-repair-westchester

## Rockland, Rockland — /avigilon-intercom-rockland-county (factory research, 2026-12-05)

- Avigilon’s **Intercom Touch** is a smart video-intercom product intended for controlled entry; Avigilon directs buyers to contact its team for purchasing. — https://www.avigilon.com/access-control/intercom-touch

- A Rockland County intercom-installation provider describes service coverage for **video intercom, wireless intercom, apartment intercom, building intercom, and smart-building entry systems**. — https://www.abstractenterprisessecuritysystems.com/intercom-installation-rockland-county-ny

- A Rockland commercial-security page identifies access-control platforms including **Avigilon Alta**, alongside readers and controllers from other manufacturers. This supports an angle involving commercial buildings, offices, and managed entry rather than only residential doorbells. — https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-rockland

- A Rockland County apartment-security page identifies Avigilon among the compliant product lines considered for buildings with **HUD, Section 8, public-housing, or other federal funding**, where federal procurement restrictions may affect product selection. — https://www.abstractenterprisessecuritysystems.com/apartment-building-security-camera-installation-rockland-county

- A Rockland County doorbell-camera page specifically lists **Avigilon AVI-OP video door entry with an integrated access reader**. — https://www.abstractenterprisessecuritysystems.com/doorbell-camera-installation-rockland-county

- A New York City Avigilon-intercom page describes typical retrofit situations as replacing a **worn-out buzzer or telephone-entry panel** in office buildings, mixed-use properties, rental buildings, co-ops, and commercial sites. These building types are relevant to a Rockland County service page, but the cited page is not Rockland-specific. — https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-nyc

- The available search results did not provide Rockland-specific details about existing Avigilon intercom wiring, door stations, handset systems, riser conditions, elevator integration, tenant directories, or network architecture. — EMPTY

- The available search results did not provide Rockland city or county **HPD violations, 311 complaints, DOB permits, or LPC rules** specifically tied to Avigilon intercom work. — EMPTY

- The available search results did not provide local Rockland news reports or Reddit discussions specifically about Avigilon intercom systems, failed entry panels, or Avigilon-related access-control projects. — EMPTY

- The available search results did not identify specific Rockland businesses, apartment complexes, commercial blocks, or landmarks where Avigilon intercom service is documented. — EMPTY

- The available search results identify an authorized Avigilon integrator serving NYC and Long Island, but do not establish Rockland County authorization or a Rockland-specific installation. — https://www.intelli-tec.net/avigilon/

- Avigilon’s product page does not state a public installation price for Intercom Touch; it instructs prospective buyers to contact Avigilon. — https://www.avigilon.com/access-control/intercom-touch

### Questions people ask — Avigilon Intercom in Rockland

- EMPTY — PAA — EMPTY

- EMPTY — PASF — EMPTY

- EMPTY — AnswerThePublic — EMPTY

- EMPTY — Bing — EMPTY

- EMPTY — DuckDuckGo — EMPTY

- EMPTY — Reddit — EMPTY

- EMPTY — Quora — EMPTY

- EMPTY — Yelp — EMPTY

### AI Overview — Avigilon Intercom in Rockland

- EMPTY — no verifiable Google AI Overview result or cited AI Overview source was available in the gathered search results.

Sources:
- https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-rockland
- https://www.abstractenterprisessecuritysystems.com/security-camera-repair-rockland-county
- https://www.abstractenterprisessecuritysystems.com/apartment-building-security-camera-installation-rockland-county
- https://www.abstractenterprisessecuritysystems.com/doorbell-camera-installation-rockland-county
- https://www.abstractenterprisessecuritysystems.com/warehouse-security-camera-installation-rockland-county
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-rockland-county-new-york
- https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-long-island
- https://www.abstractenterprisessecuritysystems.com/intercom-repair-rockland
- https://www.abstractenterprisessecuritysystems.com/apartment-building-security-camera-installation-nassau-county
- https://www.avigilon.com/access-control/intercom-touch
- https://www.intelli-tec.net/avigilon/
- https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-nassau-county
- https://www.abstractenterprisessecuritysystems.com/commercial-security-camera-installation-westchester-county
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-rockland-county-ny
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-nyc

## Nassau, Nassau — /avigilon-intercom-nassau-county (factory research, 2026-12-07)

- Local service coverage found for **Nassau County and Suffolk County**, including village downtowns, outlying commercial and industrial properties, multifamily buildings, offices, schools, childcare centers, warehouses, gated properties, and estate entrances — https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-long-island

- Nassau village downtowns may involve mixed-use buildings with a shop below and apartments above; the relevant intercom work can therefore include multiple entrances, tenant directories, door-release hardware, and separate residential and commercial access paths — https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-long-island

- **1960s garden-apartment complexes** are identified as a local building situation with several entrance doors, making entrance-by-entrance wiring, directory programming, and access-control integration relevant — https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-long-island

- Managed office buildings and office parks in Nassau may need video intercom, access control, mobile or cloud credentials, and integration with existing security systems — https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-long-island

- Schools and childcare centers are identified as properties where visitor screening is important; the service page associates these sites with Avigilon intercom and controlled entry — https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-long-island

- Industrial and warehouse sites may combine an intercom with a vehicle gate, long cable paths, camera coverage, and access-control equipment — https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-long-island

- Private Nassau properties with long driveways or estate gates may require gate intercoms and integration with other access equipment rather than a conventional lobby station — https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-long-island

- Avigilon’s **Video Intercom Reader Pro** is described as combining a multi-technology reader, AI intercom, and virtual directory for call routing at an entry — https://www.telecomny.com/avigilon/door-readers.htm

- Avigilon access-control equipment is described as supporting video and intercom capabilities, end-to-end encryption, mobile technologies, and cloud-based operation — https://www.telecomny.com/avigilon/door-readers.htm

- Avigilon access-control cloud service is described as including live video and intercom capabilities — https://www.telecomny.com/avigilon/access-control-cloud.htm

- A Nassau County commercial-security service page describes video intercom as part of an integrated system with cameras, access control, and intrusion alarms for downtown retail, medical corridors, and industrial parks — https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-nassau-county

- The same local service page identifies Nassau applications including **turnpike retail, medical corridors, downtown properties, and industrial parks** — https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-nassau-county

- A Nassau access-control page identifies **Avigilon Alta**, formerly associated with Openpath, as a mobile-first cloud platform with wave-to-unlock and video integration; it specifically names Garden City and Mineola office tenants as relevant users — https://www.abstractenterprisessecuritysystems.com/access-control-installation-nassau-county

- A cited retrofit example combines a legacy DoorKing telephone-entry system with HID readers, Avigilon Alta cloud access, a license-plate-recognition camera at a gate, and an Aiphone intercom at a residence — https://www.abstractenterprisessecuritysystems.com/access-control-installation-nassau-county

- Existing modern camera systems may be reusable for integration with access control and intercom; the source specifically lists Hikvision, Dahua, Axis, Hanwha, Bosch, and Avigilon systems as possible existing platforms — https://www.abstractenterprisessecuritysystems.com/access-control-installation-nassau-county

- A Nassau camera-repair page states that local customers often pair camera repair with intercom or access-control work during the same visit and identifies Avigilon among enterprise camera systems found in Nassau — https://www.abstractenterprisessecuritysystems.com/security-camera-repair-nassau-county

- Apartment-building work may combine video intercom, CCTV, card or fob access control, and event recording so that buzz-ins and entries are recorded — https://www.abstractenterprisessecuritysystems.com/apartment-building-security-camera-installation-nassau-county

- For federally funded, HUD, Section 8 project-based, or public-housing properties, the source recommends NDAA-compliant camera lines and identifies Avigilon among the listed compliant options; this is relevant when intercom work is integrated with building video surveillance — https://www.abstractenterprisessecuritysystems.com/apartment-building-security-camera-installation-nassau-county

- A Nassau commercial-camera page states that CCTV can be integrated with card and fob access control and video intercom for multi-tenant, dealership, and warehouse buildings — https://www.abstractenterprisessecuritysystems.com/commercial-security-camera-installation-nassau-county

- A local Avigilon integrator advertises integrated surveillance, analytics, access control, and intercom solutions for multifamily properties across Long Island — https://www.intelli-tec.net/avigilon/

- A Long Island Avigilon integrator identifies Nassau County as part of its service area and states that Avigilon ACC software can work with existing access control, intercom, external alarms, and point-of-sale systems — https://www.goiwt.com/avigilon/index.htm

- A local telecom dealer identifies itself as a Motorola-authorized Avigilon dealer serving Nassau County and describes Avigilon readers with built-in video and intercom capabilities — https://www.telecomny.com/avigilon/access-control.htm

- Local Avigilon hardware, software-license, permit, inspection, and installation pricing for Nassau was not established in the gathered results. — EMPTY

- Nassau County or Nassau village HPD violations relevant specifically to Avigilon intercom were not found in the gathered results. — EMPTY

- Nassau County or Nassau village 311 complaints specifically concerning Avigilon intercom, apartment intercoms, or failed entry systems were not found in the gathered results. — EMPTY

- Nassau County or Nassau village DOB permits specifically naming Avigilon intercom were not found in the gathered results. — EMPTY

- Nassau or Nassau village LPC rules specifically addressing Avigilon intercom equipment were not found in the gathered results. — EMPTY

- Local Nassau news reports specifically about Avigilon intercom were not found in the gathered results. — EMPTY

- Local Reddit threads specifically asking about Avigilon intercom in Nassau were not found in the gathered results. — EMPTY

- Local Quora questions specifically asking about Avigilon intercom in Nassau were not found in the gathered results. — EMPTY

- Yelp complaints or praise specifically about Avigilon intercom service near Nassau were not found in the gathered results. — EMPTY

### Questions people ask — Avigilon Intercom in Nassau

- EMPTY — PAA — EMPTY

- EMPTY — PASF — EMPTY

- EMPTY — AnswerThePublic — EMPTY

- EMPTY — Bing — EMPTY

- EMPTY — DuckDuckGo — EMPTY

- EMPTY — Reddit — EMPTY

- EMPTY — Quora — EMPTY

- EMPTY — Yelp — EMPTY

### AI Overview — Avigilon Intercom in Nassau

- No Google AI Overview result was available in the gathered search results for “avigilon intercom Nassau.” — EMPTY

- No Google AI Overview result was available in the gathered search results for “avigilon intercom cost Nassau.” — EMPTY

Sources:
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-long-island
- https://www.telecomny.com/avigilon/door-readers.htm
- https://www.telecomny.com/avigilon/access-control-cloud.htm
- https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-nassau-county
- https://www.abstractenterprisessecuritysystems.com/access-control-installation-nassau-county
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-hudson-valley
- https://www.goiwt.com/avigilon/index.htm
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-rockland-county
- https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-long-island
- https://www.abstractenterprisessecuritysystems.com/security-camera-repair-nassau-county
- https://www.abstractenterprisessecuritysystems.com/doorbell-camera-installation-nassau-county
- https://www.abstractenterprisessecuritysystems.com/apartment-building-security-camera-installation-nassau-county
- https://www.abstractenterprisessecuritysystems.com/commercial-security-camera-installation-nassau-county
- https://www.intelli-tec.net/avigilon/
- https://www.telecomny.com/avigilon/access-control.htm

## Ulster, Ulster — /avigilon-intercom-ulster-county (factory research, 2026-12-07)

- Avigilon intercom installation and repair is marketed for offices, apartment buildings, schools, clinics, warehouses, and gated sites across Ulster County; the work includes wiring, programming, and repair. — https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-hudson-valley
- A local service page states that an Avigilon intercom service call starts at **$250**; installation is quoted after inspecting the entrance, lock, and network. — https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-hudson-valley
- Relevant site conditions include the entrance hardware, existing cable, network closet, power, door release, strike or lock, directory, call routing, and integration with access control, cameras, or alarms. — https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-hudson-valley
- Avigilon’s official Intercom Touch page directs buyers to contact Avigilon rather than publishing a retail purchase price. — https://www.avigilon.com/access-control/intercom-touch
- A local commercial-security page identifies Avigilon Alta as one of the access-control platforms used for commercial properties in Ulster County and lists intercom-related brands including Aiphone, ButterflyMX, 2N, Akuvox, Comelit, and DoorBird. — https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-ulster
- A local intercom page gives broad, non-Avigilon comparison ranges: basic audio intercom installation at **$500–$800**, video intercom for a four- to eight-unit apartment building at **$1,200–$3,500**, and larger IP/cloud systems with smartphone access and access-control integration at **$2,500–$8,000+**. These are general intercom figures, not an Avigilon-specific price list. — https://www.abstractenterprisessecuritysystems.com/intercom-installation-hudson-valley-ny
- The Avigilon product page describes the product as a smart video intercom associated with access control, but the available result does not provide Ulster-specific building, wiring, or permitting details. — https://www.avigilon.com/access-control/intercom-touch
- A local page says standard intercom installation in Ulster County generally does not require a permit and that low-voltage wiring is generally exempt from New York State electrical-permit requirements; this is a contractor statement and should be checked with the applicable authority for the specific project. — https://www.abstractenterprisessecuritysystems.com/intercom-installation-ulster-county-ny
- The same page states that historic districts may require architectural approval for exterior hardware. No Ulster-specific historic-district rule or approval record was found in the available results. — https://www.abstractenterprisessecuritysystems.com/intercom-installation-ulster-county-ny
- No verifiable Ulster-specific HPD violations, 311 complaints, DOB permits, or LPC rules concerning Avigilon intercom were found in the available search results. — EMPTY
- No verifiable local news report about Avigilon intercom installations, failures, disputes, or projects in Ulster, New York was found in the available search results. — EMPTY
- No verifiable Reddit thread specifically asking about Avigilon intercom in Ulster, New York was found in the available search results. — EMPTY
- No verifiable Quora question specifically asking about Avigilon intercom in Ulster, New York was found in the available search results. — EMPTY
- No verifiable Yelp complaint or praise specifically concerning Avigilon intercom service in Ulster, New York was found in the available search results. — EMPTY
- No verifiable Ulster-specific business, block, school, clinic, warehouse, apartment, or gated-site project using Avigilon intercom was identified in the available search results. — EMPTY
- No verifiable Google People Also Ask, People Also Search For, or related-search results for the exact local query were captured. — EMPTY
- No verifiable Bing-specific question results for the query were captured. — EMPTY
- No verifiable DuckDuckGo-specific question results for the query were captured. — EMPTY
- No verifiable AnswerThePublic-style question results for the query were captured. — EMPTY
- No verifiable X, YouTube, TikTok, Hacker News, or Polymarket discussion about Avigilon intercom in Ulster was found in the available search results. — EMPTY

### Questions people ask — Avigilon Intercom in Ulster

- How much does Avigilon intercom installation cost in Ulster? — where seen (PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp / X / YouTube / TikTok / Hacker News / Polymarket) — EMPTY
- How much does an Avigilon intercom service call cost? — where seen (PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp / X / YouTube / TikTok / Hacker News / Polymarket) — EMPTY
- Does Avigilon intercom work with existing access control? — where seen (PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp / X / YouTube / TikTok / Hacker News / Polymarket) — EMPTY
- Can an existing intercom or buzzer system be replaced with Avigilon? — where seen (PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp / X / YouTube / TikTok / Hacker News / Polymarket) — EMPTY
- Can Avigilon intercom use existing wiring? — where seen (PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp / X / YouTube / TikTok / Hacker News / Polymarket) — EMPTY
- Does Avigilon intercom need a network connection or PoE? — where seen (PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp / X / YouTube / TikTok / Hacker News / Polymarket) — EMPTY
- Can Avigilon intercom unlock an apartment, office, or gate remotely? — where seen (PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp / X / YouTube / TikTok / Hacker News / Polymarket) — EMPTY
- Is a permit required for an Avigilon intercom in Ulster County? — where seen (PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp / X / YouTube / TikTok / Hacker News / Polymarket) — EMPTY
- Is Avigilon intercom suitable for an apartment building? — where seen (PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp / X / YouTube / TikTok / Hacker News / Polymarket) — EMPTY
- What is the difference between Avigilon Alta and other Avigilon intercom systems? — where seen (PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp / X / YouTube / TikTok / Hacker News / Polymarket) — EMPTY
- Who installs or repairs Avigilon intercom in Ulster? — where seen (PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp / X / YouTube / TikTok / Hacker News / Polymarket) — EMPTY
- Is Avigilon intercom worth it for a small commercial building? — where seen (PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp / X / YouTube / TikTok / Hacker News / Polymarket) — EMPTY

### AI Overview — Avigilon Intercom in Ulster

- Google AI Overview for “avigilon intercom Ulster” — EMPTY
- Google AI Overview for “avigilon intercom cost Ulster” — EMPTY
- AI Overview claims and cited sources — EMPTY

Sources:
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-hudson-valley
- https://www.abstractenterprisessecuritysystems.com/comelit-intercom-ulster-county
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-long-island
- https://www.abstractenterprisessecuritysystems.com/commercial-security-systems-ulster
- https://www.abstractenterprisessecuritysystems.com/apartment-building-security-systems-ulster-county
- https://www.abstractenterprisessecuritysystems.com/elevator-access-control-installation-ulster-county
- https://www.abstractenterprisessecuritysystems.com/doorbell-camera-installation-ulster-county
- https://www.avigilon.com/access-control/intercom-touch
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-rockland-county
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-ulster-county-ny
- https://www.abstractenterprisessecuritysystems.com/apartment-building-security-camera-installation-rockland-county
- https://www.abstractenterprisessecuritysystems.com/warehouse-security-camera-installation-ulster-county
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-hudson-valley-ny
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-nassau-county
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-westchester-county

## Sullivan, Sullivan County — /avigilon-intercom-sullivan-county (factory research, 2026-12-08)

- A search result describes Avigilon Intercom Reader Pro as combining live video, two-way audio, smart call routing, a virtual directory, and touchless access. The result does not establish that this product is installed in Sullivan County: https://www.mcintoshcomm.com/avigilon/video-intercom-reader-pro.htm
- Avigilon describes commercial video intercoms as a way to see, speak with, and verify visitors before granting access; this is general product context, not Sullivan-specific evidence: https://www.avigilon.com/industry/commercial
- Avigilon’s New York access-control page discusses intercoms and access control for buildings, campuses, commercial properties, offices, and small businesses, but does not identify Sullivan County projects: https://www.avigilon.com/access-control-new-york
- Sullivan County building types, local entry/wiring/AV conditions, relevant HPD/311/DOB/LPC data, local news, Reddit discussions, and businesses or blocks specifically tied to Avigilon intercom: EMPTY.
- Google, Bing, DuckDuckGo, AnswerThePublic-style question fan-out, People Also Ask, related searches, Quora, Yelp, and other platform results: EMPTY. The available search results did not provide verifiable question listings or local reviews.
- Local Avigilon intercom pricing or a Sullivan County service quote: EMPTY. A search result gives a $250 service-call figure for Long Island, not Sullivan County, so it cannot establish local pricing: https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-long-island

### Questions people ask — Avigilon Intercom in Sullivan

- EMPTY — PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp / X / YouTube / TikTok / Hacker News / Polymarket — EMPTY

### AI Overview — Avigilon Intercom in Sullivan

- EMPTY — no Google AI Overview claims or cited sources were available in the gathered results.

Sources:
- https://sullivanlocksmithservices.com/products
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-hudson-valley
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-ulster-county
- https://www.easternsecurity.net/avigilon/
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-nassau-county
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-westchester-county
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-suffolk-county
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-bronx
- https://www.abstractenterprisessecuritysystems.com/avigilon-intercom-long-island
- https://www.abstractenterprisessecuritysystems.com/aiphone-intercom-sullivan-county
- https://www.bbb.org/us/ny/fallsburg/category/intercom-systems
- https://www.avigilon.com/access-control/intercom-touch
- https://www.avigilon.com/industry/commercial
- https://www.mcintoshcomm.com/avigilon/video-intercom-reader-pro.htm
- https://www.avigilon.com/access-control-new-york
