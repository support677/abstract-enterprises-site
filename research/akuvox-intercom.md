# Akuvox Intercom — silo research (max-daily 2026-11-30)

## NYC

Page: /akuvox-intercom-nyc (hub, up-link /, phone (800) 486-0943, Brooklyn GBP). Built 2026-11-30. Angle: citywide buyer's guide (building type -> Akuvox family, local vs SmartPlus, replacing buzzers / telephone entry / subscription intercoms, survey-to-handover process, borough pointer).

### Akuvox (all via Firecrawl, 2026-11-30)
- https://www.akuvox.com/productsDispParameter?pid=81 — S539: 10" touchscreen, Android 12, HDR + starlight main camera, dual cameras anti-spoofing, extra QR camera, "over 15 access control methods", PoE+ or external power, IP66/IK08, ONVIF and Wiegand logos. Used: high-rise section, hero caption, planning (IP/IK).
- https://www.akuvox.com/productsDispParameter?pid=17 — R29 family: 7" IPS 1280x800, Android, face recognition, 125 kHz / 13.56 MHz card, PoE 802.3af (page text), Wiegand, surface/flush with brackets, IP65/IK06; R29S 3 MP auto lighting, no BT/wireless listed; R29C dual camera anti-counterfeit + Bluetooth + wireless; R29C-L LTE. Used: mid-rise section, AI check.
- https://www.akuvox.com/productsDispParameter?pid=54 — E18C: 7" 600x1024, 2 MP WDR, facial recognition, 125 kHz & 13.56 MHz, Wiegand, RS485, IP65, PoE 802.3af, LTE optional. Used: commercial section.
- https://www.akuvox.com/productsDisp?pid=104 — X910: single-button smart intercom "designed for high-end homes", dual cameras, 13.56 MHz NFC, package detection, Linux, surface mount, IP66 & IK08. Used: house section.
- https://www.akuvox.com/productsDisp?pid=77 (+ au.akuvox.com/productsDispParameter?pid=77) — R20K-2 "compact 2-Wire SIP video door phone with a numeric keypad... typically used in apartment and office building retrofitting"; related 2-wire: R20A-2, E12S-2 (2-Wire Single-Button Door Phone), S562W-2 and C313W-2 (2-Wire SIP Indoor Monitors), NS-2 (2-Wire IP Network Switch), NC-2 (Ethernet to 2-Wire Adaptor), NX-2 (adaptor kit). Used: walk-up, house, replacing, monitors, AI check.
- https://akuvox.com/companyPressReleaseDisp?aid=18 — Jan 25 2022 release: 2-wire solution for building retrofitting "over the existing infrastructure"; R20A-2, C313W-2 (7" touchscreen, integrates 3rd-party IP cameras), NS-2; for single-family and multi-family; SmartPlus for remote unlock. Used: walk-up, monitors.
- https://www.akuvox.com/productsDispc?pid=76 — 2-Wire IP Video Intercom Kit ordering table lists C313W-2, R20A-2, E12S-2, S562W-2, R20K-2 and "4 pcs of free SmartPlus accounts". Used: SmartPlus cost paragraph.
- https://www.akuvox.com/productsDisp?pid=90 — S565: "10-Inch Linux SIP Video Indoor Monitor", mid-range housing, PoE or external supply, S565W Wi-Fi. Used: replacing section, monitors.
- https://www.akuvox.com/productsDisp?pid=38 and https://au.akuvox.com/productsDispParameter?pid=38 — X933: 7" Android indoor monitor; X933W: Android 9.0, Wi-Fi 2.4 GHz, BLE 4.1, 802.3af PoE. Used: local/cloud, monitors, field note (Wi-Fi).
- https://www.akuvox.com/productsDisp?pid=83 (search snippet) + knowledge.akuvox.com/docs/configure-lift-control-1 — EC33 elevator controller: 32 relays expandable to 128, Wiegand 26/34, 20K cards/100K logs, TCP/IP & RS485. Used: high-rise, FAQ.
- https://www.akuvox.com/productsSoftwareForIntercom — SmartPlus app (cloud intercom, see/talk, open doors, virtual keys), SDMC on-premise community software, ACMS PC-based access control, My MobileKey. Used: local/cloud, AI check.
- https://knowledge.akuvox.com/docs/akuvox-smartplus-property-manager-guide-community — "You can use the SmartPlus property manager web portal for free, but using the app requires a monthly fee. Please contact the Akuvox sales team for the pricing details." Used: local/cloud, AI check (wording only, no prices).
- https://knowledge.akuvox.com/docs/akuvox-smartplus-installer-guide-community — premium feature affects billing; activation fee for extra family accounts; subscription/expiration per account; call types incl. "Indoor monitors with SmartPlus as backup, finally phone"; analog handset used with S532. Used: local/cloud, telephone-entry replacement.
- https://knowledge.akuvox.com/docs/akuvox-x915-series-door-phone-administrator-guide (search excerpt) — "An IP call is a direct call between two intercom devices using their IP addresses, without a server or a PBX. IP calls work when the devices are on the same network." Used: quick answer, facts list, local section, FAQ 1.
- https://knowledge.akuvox.com/docs/power-supply-for-intercom-devices — 802.3af: X910, R20K, E12 series, E18C...; 802.3at/PoE+: S539, S535, S532, X915S, X912S, R29, R29S; no PoE: R20K-2/R20A-2 (48 VDC 1.25 A), R29C-L; access: EC33 802.3at, A094, A08, A01-A05. Used: network paragraph.
- NOT used / not confirmed: Akuvox warranty terms, SmartPlus prices, X933S as a model name (photo file says X933S; page says "X933 series"), R27A (photo had checkerboard artifact, dropped), R20K (tiny photo, dropped).

### NYC local facts
- NYC Open Data PLUTO (64uk-42ks), Firecrawl fetch of SODA `$query=SELECT substring(bldgclass,1,1) as c, count(*) as lots, sum(unitsres) ... GROUP BY c` and the same grouped by borough, 2026-11-30: A 312,649 lots; B 253,946 lots / 507,890 units; C 134,489 / 951,875; D 15,640 / 1,419,334; K 18,675; O 7,144; S 33,349. By borough (lots): MN A 2,344 B 1,866 C 15,425 D 6,076 (520,009 units); BK A 61,353 B 94,738 C 63,045 D 4,026; QN A 150,594 B 96,359 C 35,214 D 2,320; BX A 21,400 B 29,478 C 19,103 D 3,135 (288,171 units); SI A 76,958 B 31,505 C 1,702 D 83. Used: facts list, building-type guide, borough section + table.
- NYC Open Data HPD Housing Maintenance Code Violations (wvxf-dwi5), `upper(novdescription) like '%INTERCOM%' AND novissueddate >= '2026-01-01'`, fetched 2026-11-30: Bronx 1,858; Manhattan 1,308; Brooklyn 1,280; Queens 412; Staten Island 36 = 4,894. By class: A 836 (697 bldgs), B 4,010 (2,534 bldgs), C 48 (45 bldgs). Used: facts list, borough section.
- NYS MDL §50-a — https://www.nysenate.gov/legislation/laws/MDW/50-A (as verified in research/aiphone-intercom.md, 2026-11-29). Used: facts, rules, planning.
- NYC Local Law 63 of 2021 — https://www.nyc.gov/site/hpd/services-and-information/tenant-data-privacy-law.page ; https://intro.nyc/local-laws/2021-63 (as verified in research/aiphone-intercom.md). Used: facts, local/cloud, rules, AI check, FAQ.
- Landmarks Preservation Commission review for facade changes: general statement, no specific source fetched (flagged for Anwar).

### Prices (own site only)
- /intercom-installation-nyc: residential $400–$1,800 (audio $400–$900, video $700–$1,800); multi-unit 5–30 units $1,200–$5,000+; commercial $800–$4,000+; elevator access control $1,500–$6,000+; AKUVOX Smart IP Intercom "Starting at $950"; $250 book & pay service call. START_PRICES akuvox-intercom = $250.
- Warranty: 30-day labor; 1-year+ paid add-on; Akuvox manufacturer warranty is Akuvox's; exact WARRANTY sentence.

### First-hand (keywords/akuvox.md, no names/addresses)
- Akuvox on multi-unit Brooklyn brownstone buildings; Wi-Fi Akuvox intercom on a 3-unit building; intercom + mag lock quote for a daycare (location not named on the NYC page).

### Images (images/akuvox-intercom/, 11 WebP)
- 8 Akuvox product photos from images/equipment/ (pool-nyc.txt), white borders auto-cropped: S539, E12S-2, R20K-2, R29C, E18C, X933(S), S565(W), R29S.
- 3 job-library scene photos from images/akuvox-vs-butterflymx/ (rack, ceiling beam, tiled corridor), captioned as not Akuvox jobs. images/mag-lock-installation/ holds only product photos (Akuvox, Axis, UniFi), so none used.

## Manhattan

Page: /akuvox-intercom-manhattan (built 2026-11-30). Angle: Manhattan lobbies — doorman/concierge desks, large touchscreen directories, apartment indoor monitors, EC33 elevator floor control, package rooms and service entrances, landmark facades, managing-agent coordination. Phone (929) 560-0737, Bronx GBP (460 E Fordham Rd). Up-link /akuvox-intercom-nyc.

### Akuvox models and features confirmed (Firecrawl, 2026-11-30)
- https://www.akuvox.com/productsDispParameter?pid=37 — X915 key specs: Android SIP door phone with facial recognition, 316 stainless, 8" IPS capacitive 1280x800, dual anti-counterfeit cameras (one starlight), Bluetooth, IP66, PoE, Wiegand, 13.56 MHz & 125 kHz; HID iClass and HID Prox versions; surface/flush. Overview pid=37 title "High-end Smart Door Phone for Luxury Buildings". Used: lobby panel section, installer's view, maintenance.
- https://www.akuvox.com/productsDispParameter?pid=81 — S539: Android 12, 10" touch screen, vandal resistant, HDR + starlight main camera, dual anti-spoofing cameras, extra QR camera, multiple verification modes, PoE+ or external. Used: lobby panel section.
- https://www.akuvox.com/productsDispParameter?pid=17 — R29: 7" IPS 1280x800, Android, facial recognition, IP65, IK06, PoE, Wiegand, card reader; variants with dual cameras/Bluetooth, fingerprint, LTE. Used: lobby panel section.
- https://www.akuvox.com/productsDispParameter?pid=53 — X912: 4" touchscreen, dual cameras, keypad (X912K physical keypad, aluminium, IK08/IP65), QR, face, IC/ID/NFC/BT, X912S stainless IK10/IP65, surface/flush; "buildings with limited installation space". Used: lobby panel, landmark section.
- https://www.akuvox.com/productsDownloadFile?did=1057 — S567 datasheet: Android 12, 10" IPS capacitive, quad speakers, voice assistant, PoE 802.3af or external, US/EU wall box, wall/desktop, 278x164x22.8 mm. Used: apartments section + figure.
- https://knowledge.akuvox.com/docs/install-and-configure-third-party-apps-on-indoor-monitors — S567, S563, IT88, C316, C319, X933 support third-party apps. Used: apartments section.
- https://knowledge.akuvox.com/docs/power-supply-for-intercom-devices — PoE class table (S539/S535/S532/X916S/X915S/X912S on 802.3at; R28A, R20, E12, S567 on 802.3af); R20A-2/R20K-2 2-wire 48 VDC; C313-2 2-wire powered via NS-2. Used: apartments (two-wire), network closet. NOTE: X915 product page says "PoE (IEEE803af)" while this table lists X915S V1/V2 on 802.3at — page only says "PoE" for X915.
- https://www.akuvox.com/productsDisp?pid=55 — A03S: IP access terminal combining reader + door controller; Bluetooth wave-to-unlock, NFC, RFID; 13.56/125 kHz + NFC, BLE 5.0, PoE or external, surface/flush, IP65. https://knowledge.akuvox.com/docs/door-unlock-configuration-18-1 — A03 Bluetooth unlock via My MobileKey or SmartPlus app. Used: package room section + figure.
- https://www.akuvox.com/productsDispParameter?pid=80 — A094: 4 doors, TCP/IP + web, 50,000 cards, 100,000 logs, interlock, anti-passback, RS-485/Wiegand, tamper, ACMS, 100–240 VAC supply included. Used: package room section + figure.
- https://knowledge.akuvox.com/docs/akuvox-ec33-lift-control-administrator-guide — EC33 "controls the elevator using its network-connected relays... integrates with Akuvox intercom products to manage access to the key-fobbed elevator"; device menu "Elevator Access Control and Fire Alarm", grant floor / Open All. https://knowledge.akuvox.com/docs/configure-lift-control-1 — residents reach designated floors by face or RF card in the elevator. https://knowledge.akuvox.com/docs/configure-ec33-elevator-control-on-the-smartplus-cloud — floor-to-relay mapping. https://knowledge.akuvox.com/docs/ec33-firmware — release/beta firmware. Relay count NOT used (only third-party sites state 32). Used: elevator section + figure, maintenance.
- https://knowledge.akuvox.com/docs/akuvox-smartplus-installer-guide-community — "Subscribe and renew Akuvox SmartPlus"; indoor monitor requirement (require one / none); call type "indoor monitors with SmartPlus as backup"; several items "premium feature... will affect the project's billing"; Apple Wallet "paid feature"; import template device types incl. Guard Phone, Elevator Control. Used: desk, apartments, replacement, FAQ.
- https://knowledge.akuvox.com/docs/ip-call-and-sip-call-configurations — "An IP call is a direct call between two intercom devices using their IP addresses, without a server or a PBX" (same LAN). Used: no-subscription wording, FAQ.
- https://knowledge.akuvox.com/docs/sdmc — SDMC LAN-based on-premise platform incl. lift control. Used: replacement section, myths.
- akuvox.com nav shows "Become an Akuvox Partner" (partner program exists) — page claims NO dealer/partner/certified status.
- NOT used / not confirmed: R28A product page (only in power table), SmartPlus prices, Akuvox warranty terms, EC33 relay count, how a resident releases a floor for a visitor (page says we confirm per hardware).

### Local facts (Manhattan)
- NYC Open Data HPD Housing Maintenance Code Violations (wvxf-dwi5), our SODA query via Firecrawl 2026-11-30: boro=MANHATTAN, novdescription like %INTERCOM%, by inspection year: 2022 752 (480 bldgs), 2023 795 (532), 2024 983 (600), 2025 991 (612), 2026 YTD 1,283 (703). Same filter 2022-01-01→2026-11-30 by community board: CB10 1,227; CB12 1,211; CB9 796; CB11 549; CB7 269; CB4 231; CB8 178; CB3 150; CB2 84; CB6 47; CB5 44; CB1 17. URL https://data.cityofnewyork.us/Housing-Development/Housing-Maintenance-Code-Violations/wvxf-dwi5. Used: borough section, neighborhoods section.
- NYC Open Data PLUTO (64uk-42ks, version 26v3), our query 2026-11-30: Manhattan lots with unitsres>0 = 32,485 lots / 960,487 units; unitsres>=50 = 3,878 lots / 621,749 units; unitsres>0 and (histdist or landmark not null) = 10,780 lots / 173,264 units. Used: borough + landmark sections.
- LPC Rules §2-20 (https://www.nyc.gov/assets/lpc/downloads/pdf/Rules/Revised_Rules_of_the_NYC_Landmarks_Preservation_Commission_08-21-2023.pdf): intercom panels within/adjacent to door opening, max two light fixtures and one intercom panel per opening, intercom may go on fence/wall in front of entranceway. LPC Permit Guidebook (https://www.nyc.gov/assets/lpc/downloads/pdf/LPC-Permit-Guidebook.pdf; Chapter 11 PDF too): neutral and discreet design; photos, comparative drawings with no/minimal exposed conduit, manufacturer cut sheets; elevations not needed for in-kind intercom replacement. Used: landmark section, myths, FAQ.
- HPD Tenant Data Privacy Law (LL63 of 2021) https://www.nyc.gov/site/hpd/services-and-information/tenant-data-privacy-law.page — smart access definition incl. key fobs, RFID, mobile app, biometrics; privacy policy; express consent; minimum data; destroy authentication data within 90 days unless anonymized; no sale; can't require smart access to enter own unit. Used: desk/face section, agents, maintenance, myths, FAQ.
- NYC DOB Elevator Licenses page https://www.nyc.gov/site/buildings/industry/elevator-licenses-and-helper-card.page — Elevator Agency Director responsible for all elevator inspection and mechanical work. Used: elevator section, myths.
- NYC DOB facade program https://www.nyc.gov/site/buildings/safety/facade-local-law.page — buildings over six stories, inspection every five years, technical report (same source as aiphone-intercom-manhattan; not re-scraped today). Used: landmark section.
- NYS MDL §50-a https://www.nysenate.gov/legislation/laws/MDW/50-A — re-verified 2026-11-30: class A built/converted after Jan 1 1968 with 8+ apartments must have intercommunication system; majority-tenant written request rule for older. Used: borough + apartments sections.

### Prices source
- /intercom-installation-manhattan-ny (read 2026-11-30): Residential $400–$1,800 (audio door buzzer $400–$900; video $700–$1,800 homes/small 2–4 unit), Multi-unit $1,200–$4,500+ (5–20 units), Commercial $800–$3,500; $250 book & pay service call. Repair & upgrade "$150–$1,200" and the Akuvox card "Starting at $800" NOT used. $250 = START_PRICES in tools/check_page.py.

### First-hand (keywords/akuvox.md FIRST-HAND PROOF)
- Brooklyn multi-unit brownstone Akuvox installs; Wi-Fi Akuvox on a 3-unit building; Westchester daycare intercom + mag lock quote. Stated as not Manhattan; no names/addresses. Brooklyn school elevator job NOT mentioned (silo rule).

### Images (11, images/akuvox-intercom/)
- akuvox-intercom-manhattan-touchscreen-door-phone-with-keypad-product-photo.webp ← images/equipment/akuvox-ip-touchscreen-smart-door-intercom-with-face-recognition-x915k.webp (cropped; photo looks like a 4" keypad model, so no model named in alt)
- …-s567-10-inch-indoor-monitor-product-photo.webp ← images/equipment/akuvox-10-ip-indoor-touchscreen-answering-panel-wifi-bt-s567w.webp
- …-ec33-elevator-controller-product-photo.webp ← images/equipment/akuvox-ip-based-elevator-access-controller-ec33.webp
- …-a03s-bluetooth-rfid-reader-product-photo.webp ← images/equipment/akuvox-ip-access-control-reader-ble13-56mhz-nfc-a03s.webp
- …-a094-four-door-controller-product-photo.webp ← images/equipment/akuvox-smart-access-controller-up-to-4-doors-control-a094s.webp
- …-face-recognition-door-station-product-photo.webp ← images/access-control-installation/access-control-installation-manhattan-beach-tall-face-and-card-entry-panel.webp
- …-stone-facade-with-greek-key-cornice.webp ← access-control-installation-indian-village-dome-camera-on-wall-arm-below-stone-cornice.webp
- …-tiled-back-corridor-to-grey-service-door.webp ← access-control-installation-morris-heights-steel-door-at-end-of-tiled-back-corridor.webp
- …-low-voltage-cables-above-equipment-rack.webp ← access-control-installation-edenwald-blue-and-white-cables-above-equipment-rack.webp
- …-lobby-ceiling-with-soffit-and-exit-sign.webp (hero/og) ← access-control-installation-laconia-ceiling-camera-beside-exit-sign-in-new-lobby.webp
- …-glass-entry-vestibule-under-drop-ceiling.webp ← access-control-installation-melrose-turret-above-glass-entry-vestibule.webp

### Question register (this page)
1. Can one Akuvox lobby panel handle the directory for a Manhattan tower with several hundred apartments?
2. Our Manhattan co-op wants Akuvox, but some shareholders refuse to use an app. Can their apartments keep a wall monitor?
3. If the internet goes down in our Manhattan building, will the Akuvox lobby panel still ring apartments and open the door?
4. Can a visitor buzzed in at the Akuvox panel be limited to the resident's floor in our Manhattan building's elevator?
5. Does the Landmarks Preservation Commission have to approve a new Akuvox panel at the entrance of our Manhattan building?
6. Our Manhattan doorman building wants every Akuvox call screened at the desk first. How is that set up?
7. Can our Manhattan apartment building use Akuvox face recognition at the front door, and what do we owe residents?
8. Can the package room, laundry and service entrance in our Manhattan building run on the same Akuvox system as the lobby?
9. What does our managing agent receive before an Akuvox installation starts in a Manhattan co-op or condo?
10. We pay a yearly per-apartment fee for our current cloud intercom in Manhattan. What changes if we move to Akuvox?
11. Who takes care of Akuvox firmware, the SmartPlus account and the app when something goes wrong?
12. How do residents get in while the Akuvox changeover is happening in our occupied Manhattan building?

## Brooklyn

_akuvox-intercom-brooklyn — research 2026-11-30. Angle: Brooklyn brownstones, row houses and small walk-ups (two-wire reuse of buzzer cable, Wi-Fi monitors vs app-only, stoop/vestibule strikes and mag locks, owner-occupied buildings with tenants). Every Akuvox model/feature on the page was confirmed on akuvox.com, its regional site (au.akuvox.com) or knowledge.akuvox.com via Firecrawl on 2026-11-30. Format: query/action · platform · URL · finding · section used._

### A. Akuvox product and policy facts

| # | Query / action | Platform | URL | Finding | Section used |
|---|---|---|---|---|---|
| A1 | "site:akuvox.com 2-wire intercom R20A-2 C313-2 NS-2 two-wire" | Firecrawl search | https://www.akuvox.com/productsDisp?pid=56 | R20A-2 "Palm-Size Door Phone", SIP video door phone for narrow spaces | Two-wire section, LPC paragraph |
| A2 | scrape | Firecrawl scrape | https://akuvox.com/companyPressReleaseDisp?aid=18 | 2-wire residential SIP video intercom solution for building retrofitting; upgrade over existing infrastructure, avoids rewiring; R20A-2 (2MP camera, slim), C313W-2 (7" touchscreen), NS-2 switch; "fit for most existing buildings"; single-family and multi-family; SmartPlus lets residents unlock from mobile | Two-wire section; AI check |
| A3 | scrape | Firecrawl scrape | https://www.akuvox.com/productsDisp?pid=58 | NS-2: "upgrade analogue intercom systems, no need for rewiring"; long transmission distance, good compatibility with existing lines; ordering info: supports 6x 2-wire IP intercoms, network + power to R20A-2/C313W-2 via 2-wire, cascadable, 48VDC input (adapter not included), rail mount. Related: S560-2, R20K-2, R20A-2, E12S-2, S562W-2, C313W-2, NC-2, NX-2 | Two-wire section; facts list; FAQ 1 |
| A4 | same search, result #5 | Firecrawl search | https://www.akuvox.com/securitycompliance/security-update | EOL product list includes R20A-2 v1, R20K-2 v1, R20A-2 v1.0, R20K-2 v1.0 | Two-wire section; replacing older Akuvox |
| A5 | scrape | Firecrawl scrape | https://www.akuvox.com/warrantyPolicy | Two-year limited warranty from date of shipment; exclusions incl. unauthorized service providers / user disassembly, water, fire, lightning | Process/warranty paragraph |
| A6 | "site:akuvox.com C319A indoor monitor 10 inch Android Wi-Fi Bluetooth" + scrape pid=44 | Firecrawl | https://www.akuvox.com/productsDisp?pid=44 ; https://knowledge.akuvox.com/docs/model-specifications | C319A-White-On-Wall: 10" touch, 1 camera, PoE or external power, Android 9, surface mount; model specs: C319A Wi-Fi IEEE 802.11 b/g/n, BLE 4.1; C319S neither | Wi-Fi monitor section; image 4 |
| A7 | "site:akuvox.com C313W indoor monitor Wi-Fi" | Firecrawl search | https://au.akuvox.com/productsDisp?pid=20 ; https://www.akuvox.com/productsDisp?pid=57 | C313 = 7" Linux indoor monitor; C313W = "Standard version + WiFi"; C313W-2 = 7" monitor typically used in apartments | Wi-Fi monitor section |
| A8 | scrape | Firecrawl scrape | https://www.akuvox.com/productsDisp?pid=91 | S532 "Retrofitting-Friendly Smart Video Door Phone ... where the old meets the new ... IP-to-analog conversion module"; versions: Standard (supports analog audio handset), IP silver/black, Induction-Loop; 2.8" LCD, aluminum alloy, PoE+ or external, surface/flush, IP66/IK08 | Two-wire section (S532); image 3 |
| A9 | "site:akuvox.com MD12 nametag module" + scrape | Firecrawl | https://www.akuvox.com/productsDisp?pid=99 | MD12 extends R20K and R20B systems with twelve backlit mechanical buttons and name tags | Doors section; FAQ 10; image 5 |
| A10 | "site:akuvox.com R20K keypad door phone R20B" | Firecrawl search | https://www.akuvox.com/productsDisp?pid=35 | R20B: compact SIP video door phone with up to 5 call buttons, used in villas, houses, apartment buildings | LPC paragraph; doors section; FAQ 10 |
| A11 | scrape | Firecrawl scrape | https://www.akuvox.com/productsDisp?pid=17 | R29 "AI-powered offline facial recognition"; R29S/R29C/R29C-L/R29C-T rows; R29C-L: 7" touch, dual cameras, 13.56MHz & 125kHz reader, LTE module, PoE or external, IP65/IK06 | No-network-at-stoop paragraph; AI check; image 6 |
| A12 | "site:akuvox.com R20K keypad door phone R20B" result #4 | Firecrawl search | https://www.akuvox.com/successStoriesDisp?aid=19 | X912 has two output relays controlling two door openers | Two doors, one call; FAQ 5 |
| A13 | scrape | Firecrawl scrape | https://knowledge.akuvox.com/docs/devices-supporting-12v-power-output | 12V via relay: S532 12V/500mA, R20B V2.0 12V/500mA, R20B V1.0 none (full table) | Low-voltage power for locks |
| A14 | scrape (query) | Firecrawl scrape | https://www.akuvox.com/productsSoftwareForIntercom | "The SmartPlus App is a mobile intercom app that works with Akuvox's cloud intercom service and smart intercom products"; SDMC on-premise community software | App-only section |
| A15 | "site:akuvox.com SmartPlus subscription plan..." | Firecrawl search | https://knowledge.akuvox.com/docs/akuvox-smartplus-property-manager-guide-community | "You can use the SmartPlus property manager web portal for free, but using the app requires a monthly fee." | SmartPlus cost paragraph; AI check; FAQ 4 |
| A16 | scrape (query) | Firecrawl scrape | https://knowledge.akuvox.com/docs/akuvox-smartplus-app-user-guide | Single-family users can turn premium plan / landline on or off; premium plan contains landline service and third-party camera integration; changing plan affects billing | SmartPlus cost paragraph; AI check |
| A17 | scrape (query) | Firecrawl scrape | https://knowledge.akuvox.com/docs/akuvox-smartplus-installer-guide-community | Indoor Monitor Requirement: "Require at Least One Indoor Monitor" (default) / "No Indoor Monitor Required"; call type "indoor monitors with SmartPlus as backup"; Landline Service premium; Apple Wallet paid; apartment/resident reset "suitable for rental scenarios"; new account after reset free, charges after deleting | App-only section; tenant turnover; FAQ 2, 8 |
| A18 | "knowledge.akuvox.com direct IP call ... without SmartPlus" | Firecrawl search | https://knowledge.akuvox.com/docs/intercom-call-configuration-28 | "An IP call is a direct call between two intercom devices using their IP addresses, without a server or a PBX." | Local calls without a subscription; FAQ 9 |
| A19 | privacy text on NS-2 page | Firecrawl scrape | https://www.akuvox.com/productsDisp?pid=58 | "akuvox.com is the official website of Akuvox, targeting enterprise users" | AI check (dealer myth) |
| — | NOT USED | Firecrawl search | https://www.akuvox.com/successStoriesDisp?aid=2 | E11R found only in a success story (no current product page) -> E11R photo and model dropped. E21A = vandal-resistant VoIP emergency station (datasheet) -> not relevant to brownstones, dropped. SmartPlus prices not published -> no prices. | — |

### B. Brooklyn local data

| # | Query / action | Platform | URL | Finding | Section used |
|---|---|---|---|---|---|
| B1 | SoQL `count(*), count(distinct buildingid)` where boroid='3' and upper(novdescription) like '%INTERCOM%' and inspectiondate >= 2026-01-01 | NYC Open Data (HPD violations wvxf-dwi5) via Firecrawl, 2026-11-30 | https://data.cityofnewyork.us/resource/wvxf-dwi5.json | 1,251 violations at 814 buildings | Borough section; facts list |
| B2 | same, group by class | NYC Open Data | same | A 166 · B 1,081 · C 4 | Borough section |
| B3 | same, group by story | NYC Open Data | same | 1st 245 · 2nd 271 · 3rd 298 · 4th 225 · 5th 79 · 6th 82 · 7th+ 34 · story 0 15 · null 2 -> 1,039 (83%) on stories 1-4 | Borough table; facts list |
| B4 | same + upper(novdescription) like '%DOOR%' | NYC Open Data | same | 206 | Borough section; AI check |
| B5 | sample record | NYC Open Data | same | Notice text cites "§ 27-2005 ADM CODE ... INTERCOM SYSTEM LOCATED AT APT ..." | Borough section; owners/tenants |
| B6 | SoQL group by unitsres where borough='BK' and unitsres 2-6 | NYC Open Data (MapPLUTO 64uk-42ks) via Firecrawl | https://data.cityofnewyork.us/resource/64uk-42ks.json | 2 units 105,178 · 3 units 37,074 · 4 units 12,709 · 5 units 2,876 · 6 units 8,483 | Borough section; facts list |
| B7 | count/sum(unitsres) unitsres 3-6; and with yearbuilt 1-1939 | MapPLUTO | same | 61,142 lots / 227,336 units; built before 1940: 48,485 lots / 185,524 units | Borough section; facts list |
| B8 | "Landmarks Preservation Commission rules intercom doorbell installation rowhouse facade permit" | Firecrawl search | https://www.nyc.gov/assets/lpc/downloads/pdf/Rules/Revised_Rules_of_the_NYC_Landmarks_Preservation_Commission_08-21-2023.pdf ; https://www.nyc.gov/assets/lpc/downloads/pdf/lp_rhmanual.pdf ; https://www.nyc.gov/assets/lpc/downloads/pdf/LPC-Permit-Guidebook.pdf | §2-20(c)(3): intercom panels within or adjacent to the door opening, max two light fixtures and one intercom panel per door opening, or on a fence/wall in front of the entranceway. Rowhouse Manual: "Installing intercom boxes on the exterior of building" needs a permit; "Intercoms and mailboxes are not considered historic elements of rowhouses" | LPC paragraph; AI check; FAQ 7 |
| B9 | Historic district names (Brooklyn Heights, Park Slope, Fort Greene, Clinton Hill, Stuyvesant Heights, Prospect Heights, Crown Heights North, Cobble Hill, Boerum Hill, Carroll Gardens) | general knowledge of LPC designations, not re-queried | — | Named only, no counts or dates | LPC paragraph; coverage |
| — | Reddit / PAA / PASF / AnswerThePublic / AI Overview / Yelp / Bing | — | EMPTY (not run this build; page questions built from Anwar's keyword list question phrases + the angle) | — | — |
| — | curl to data.cityofnewyork.us | Bash | — | blocked by egress proxy (403); all Open Data queries went through Firecrawl | — |

### C. Prices (own site only)
- /intercom-installation-brooklyn-ny pricing block: BROWNSTONE / TOWNHOUSE $600 – $1,800 (single or 2-family, outdoor panel, in-unit handset, wiring, smartphone setup, landmark district compliant); WALK-UP (4–20 UNITS) $1,200 – $4,500 (per-unit handsets, front door panel, wiring, door release, optional key fob, scales with unit count); COMMERCIAL $800 – $3,500; free on-site assessment; $250 service call. Used verbatim on the page.
- NOT used: that page's "Repair & Upgrade $150 – $1,200" row (lower bound conflicts with the $250 service call) and its Akuvox brand card "Starting at $950".
- tools/check_page.py START_PRICES akuvox-intercom = $250.

### D. First-hand proof (keywords/akuvox.md)
- Multi-unit Brooklyn brownstone Akuvox installs; Wi-Fi Akuvox intercom on a 3-unit building; Akuvox + mag lock access control quoted for a Westchester daycare (page says "north of the city", no names). Job photo images/job-photos/access-control-installation/akuvox-door-reader-terminal-wiring-brooklyn-20261113.webp used as hero and og:image.

### E. Images (images/akuvox-intercom/)
1 our-job-akuvox-unit-terminal-wiring <- job-photos/access-control-installation/akuvox-door-reader-terminal-wiring-brooklyn-20261113.webp (real job) · 2 ns-2-two-wire-network-switch-product <- equipment/akuvox-2-wire-ip-network-switch-ns-2.webp · 3 s532-retrofit-door-phone-product <- equipment/akuvox-retrofitting-friendly-smart-video-door-phone-s532.webp · 4 c319a-wifi-indoor-monitor-product <- equipment/akuvox-10-ip-indoor-touchscreen-...-c319a.webp · 5 md12-nametag-button-module-product <- equipment/akuvox-video-intercom-nametag-module-md12.webp · 6 r29c-l-lte-door-phone-product <- equipment/akuvox-4g-lte-...-r29c-l.webp · 7 mag-lock-wiring-glass-door <- low-voltage/low-voltage-installation-brooklyn-hero-door-lock-wiring.jpg · 8 electric-strike-wiring-entry-door <- low-voltage/low-voltage-installation-nassau-county-electric-strike-wiring.jpg · 9 network-wall-plate-termination <- low-voltage/low-voltage-installation-brooklyn-09-keystone-wall-plate-termination.jpg · 10 riser-conduit-cable-pull <- low-voltage/low-voltage-installation-nassau-county-riser-conduit-pull.jpg · 11 cat6-patch-panel-punchdown <- low-voltage/low-voltage-installation-brooklyn-07-cat6-patch-panel-punchdown.jpg. Scene photos 7-11 are staged library images (captioned "from our image library, not a Brooklyn job"); the ones with garbled text (e.g. the Aiphone-panel shot, LI mag lock hat text) were skipped.

## Queens

### akuvox-intercom-queens — research 2026-11-30

Page spine: Queens garden-apartment complexes, co-op courtyards with many entrances and gates, two-family and attached houses, multilingual resident directories and monitors, outdoor/weather ratings (only ratings confirmed on akuvox.com), access readers with PIN/card/QR/Bluetooth credentials for many doors. Every model/feature below was confirmed with Firecrawl on akuvox.com, au.akuvox.com or knowledge.akuvox.com on 2026-11-30; anything not confirmed was left off the page.

#### A. Akuvox product and software facts

| URL | What we took | Section used |
|---|---|---|
| https://www.akuvox.com/productsDisp?pid=26 and https://www.akuvox.com/productsDispParameter?pid=26 | X916: "Android Intercom with Starlight Camera", HDR, Android, facial recognition, "typically used in high-end apartment buildings and office buildings". X916S ordering info: 13" touchscreen, triple cameras ("anti-counterfeit and QR code"), 13.56MHz & 125kHz RF card reader, PoE+, BLE, Android, surface and flush mount, IP65 & IK08, Wiegand, RS485; accessories incl. optional On-Wall Mounting Rain Cover | Hero figure, garden complexes, weather table, credentials |
| https://www.akuvox.com/productsList?cid=3 | Door phone line-up with taglines (S539, S538, S535, S532, X916, X915, X912, X910, R29, R28, R25K, R20K, R20B, E21, R25A, R20A, E18, E16, E13S, E12, E20S) | Model selection |
| https://www.akuvox.com/productsDispParameter?pid=113 | S535: 5" IPS, Linux, face/card/PIN/BLE/QR, 13.56MHz, 125kHz & NFC, 1 relay, IP66, IK08, -40 °C ~ +55 °C, 802.3at PoE | Garden complexes, weather table, AI check |
| https://www.akuvox.com/productsDisp?pid=34 | R20K: "compact SIP video doorphone with a numeric keypad ... typically used in apartment and office buildings"; 1 camera, physical keypad, 13.56MHz & 125kHz, PoE, flush/surface, IP65 (no IK listed) | Garden complexes, two-family, weather table |
| https://www.akuvox.com/productsDisp?pid=43 | E12: "single-button SIP video door phone for all types of front doors, be it houses, apartments, or condos"; 1 camera, 1 button, 13.56MHz NFC reader, PoE, surface, IP65; E12W adds Wi-Fi 802.11b/g/n 2.4GHz; optional rain cover and angle bracket (no IK listed) | Two-family section, weather table, FAQ |
| https://www.akuvox.com/productsDisp?pid=18 | E21: "SIP emergency intercom with or without a camera ... typically used in public space like parking lots and subways"; E21V stainless panel, 1 camera, panic button, flush, PoE, IP65; E21A IP65 & IK10 | Weather section (described as help point, not an emergency service), co-op door table |
| https://www.akuvox.com/productsDisp?pid=92 | A08 (iF Design Award 2025); A08S: touch keypad, QR scanner, 13.56MHz & 125kHz RFID & NFC, BLE 5.0, PoE or external, wall/flush, IP65 & IK09; A08S-HID-Prox (HID Prox 125kHz); A08K keypad-only | Courtyards and gates, credentials, weather table, FAQ |
| https://knowledge.akuvox.com/docs/akuvox-a08-acess-control-terminal-administrator-guide (search snippet) | A08 credentials: PIN codes, QR scanning, wave-to-unlock via Bluetooth, mobile credentials | Credentials |
| https://www.akuvox.com/productsDisp?pid=45 ; https://au.akuvox.com/productsDispParameter?pid=45 ; https://knowledge.akuvox.com/docs/model-specification-24 | A01: "IP-based access control terminal that combines door controller and card reader in one device"; A01S 13.56MHz & 125kHz RFID & NFC, PoE or external, surface/flush, IP65; relay out 1, inputs 2, Wiegand | Courtyards and gates, credentials, weather table |
| https://www.akuvox.com/productsDisp?pid=38 ; https://au.akuvox.com/productsDispParameter?pid=38 ; https://knowledge.akuvox.com/docs/akuvox-x933-series-indoor-monitor-administrator-guide | X933: 7" Android indoor monitor (Android 9.0), Wi-Fi 2.4GHz, BLE 4.1, 2 relays out, 802.3af PoE or 12V DC; "Android SIP-based ... can be connected to the Akuvox door phone" | Languages, SmartPlus/local section |
| https://knowledge.akuvox.com/docs/language-and-time-setting-19 (part of the X933 Series Indoor Monitor Administrator Guide, confirmed via https://knowledge.akuvox.com/llms.txt index) | On-device languages: Bosnian, Czech, Danish, German, English, Spanish, French, Italian, Lithuanian, Mongolian, Norwegian, Polish, Portuguese, Russian, Slovenian, Swedish, Turkish, Vietnamese, Korean, Simplified Chinese, Traditional Chinese, Japanese, Ukrainian, Dutch, Arabic, Hebrew; Custom Language (export/edit/upload .json of names and prompt text) | Languages section, FAQ |
| https://knowledge.akuvox.com/docs/akuvox-x916-series-door-phone-administrator-guide-v10-202106 (search snippet) | X916 LCD language selected under Time/Lang > Web/LCD Language | Languages section |
| https://www.akuvox.com/productsDispc?pid=76 | 2-Wire IP Video Intercom Kit: "upgrade your sites with smart intercom technologies using the existing 2-wire cables"; Kit 201 = C313W-2 + R20A-2 + 24V adapter + 4 free SmartPlus accounts | Retrofit, two-family, AI check, FAQ |
| https://www.akuvox.com/productsSoftwareForIntercom | SmartPlus App ("mobile intercom app that works with Akuvox's cloud intercom service"); My MobileKey ("Bluetooth mobile credential that works with Akuvox's Bluetooth-supporting door phones"); ACMS / ACMS Pro (PC-based access control); SDMC ("on-premise software for community-wide intercom system management") | Garden complexes, credentials, SmartPlus section |
| https://knowledge.akuvox.com/docs/for-distributors (updated Sep 1 2026) | SmartPlus service types: Community (App, PM App, Additional App beyond a free number that varies by project, Third Party Lock, Premium Plan = Package Room / Third-Party Camera / Bookings / Elevator Control / Smart Parking / Dynamic QR Code / Video Storage / Landline Service, Sensor Detection Call Alert, Apple Wallet Pass 1–5 yr); Single-Family House (App, Additional App, Third Party Lock, Premium Plan = Landline / Third-Party Camera / Dynamic QR / Video Storage); activate/renew; auto renew every 30 days | Two-family, credentials, SmartPlus section, FAQ |
| https://knowledge.akuvox.com/docs/akuvox-smartplus-installer-guide-community (search snippet) | SmartPlus = cloud platform on which the installer manages buildings, apartments, residents, devices | Garden complexes |

No Akuvox prices used. No firmware, manuals, wiring diagrams or reset/programming steps reproduced.

#### B. Queens local facts

| URL | What we took | Section used |
|---|---|---|
| NYC Open Data HPD Housing Maintenance Code Violations, SODA queries on https://data.cityofnewyork.us/resource/wvxf-dwi5.json (boro='QUEENS', novdescription LIKE '%INTERCOM%'), run 2026-11-30 via Firecrawl | By inspection year: 2022 218 violations / 168 buildings; 2023 244 / 189; 2024 397 / 244; 2025 340 / 224; 2026 (to Nov 30) 407 / 251. Since 2024-01-01 by class: A 196, B 940, C 8 (total 1,144). Since 2024 by NTA: Jackson Heights 190 / 49 bldgs; Kew Gardens Hills 92 / 48; Jamaica 75 / 40; Elmhurst 69 / 39; Forest Hills 63 / 26; Flushing-Willets Point 59 / 34; Far Rockaway-Bayswater 56 / 28; Sunnyside 53 / 36; Astoria (Central) 53 / 25; Murray Hill-Broadway Flushing 52 / 17; Rockaway Beach-Arverne-Edgemere 30 / 20; Ridgewood 27 / 21 | Borough section, facts list, coverage cards, FAQ |
| https://www.nyc.gov/site/hpd/services-and-information/clear-violations.page | Class A non-hazardous, B hazardous, C immediately hazardous | Borough section |
| http://censusreporter.org/profiles/06000US3608160323-queens-borough-queens-county-ny/ | 56.1% of residents speak a language other than English at home (search snippet of the profile); 922,890 housing units (ACS 2024 1-year, page) | Borough section, facts list, languages |
| https://s-media.nyc.gov/agencies/lpc/lp/2258.pdf ; https://www.nyc.gov/assets/lpc/downloads/pdf/pubs/ssg_manual_september_09.pdf | Sunnyside Gardens built 1924–1928 as twelve courts of townhouses and small apartment buildings; designated June 2007; LPC reviews exterior alterations | Borough section, coverage cards |
| https://www.glenoaksvillage.com/ | Glen Oaks Village: self-managed co-op, built 1947, co-op 1981, 110 acres, 2,904 garden-style apartments in 134 buildings, on the Queens/Nassau border | Borough section, facts list, coverage cards |
| https://sah-archipedia.org/buildings/NY-01-081-0001 | Bell Park Gardens, Bayside: more than 800 units in 39 two-story wood-frame buildings | Borough section, coverage cards |
| https://www.iec.ch/ip-ratings ; https://en.wikipedia.org/wiki/IP_code | IEC 60529 IP ratings grade resistance against dust/liquids; first digit 6 = no ingress of dust; second digit 5 water jets, 6 powerful water jets | Weather section |

Census API (api.census.gov) and census.gov QuickFacts were not reachable from the build environment (key required / 503), so the language figure comes from Census Reporter's ACS profile.

#### C. Prices

- $250 service call: START_PRICES in tools/check_page.py (akuvox-intercom silo).
- Installation ranges copied exactly from /intercom-installation-queens-ny (live variant per _redirects): Residential $400 – $1,800 (homes and small 2–4 unit buildings); Multi-unit building $1,200 – $4,500+ (5–20 units); Commercial $800 – $3,500. The same page lists "AKUVOX Smart IP Intercom ... Starting at $950", shown on our page as listed there. The page's "Repair & Upgrade $150 – $1,200" range was NOT used (it sits below the $250 service call).
- SmartPlus fees: set by Akuvox, not quoted.

#### D. First-hand proof used (from keywords/akuvox.md)

Brooklyn multi-unit brownstone Akuvox installs; a Wi-Fi Akuvox intercom on a 3-unit building; intercom + mag lock access control quoted for a Westchester daycare. No names or addresses.

## Bronx

### akuvox-intercom-bronx (2026-11-30)

Angle: large prewar Bronx multifamily buildings: HPD intercom violations, vandal-resistant door stations and mounting, keypad/PIN and card readers for tenants and supers, building-wide replacement of failed audio buzzer panels, apartment access coordination, landlord/managing-agent paperwork. All pulls via Firecrawl (scrape/search) on 2026-11-30.

#### Akuvox models and features confirmed (akuvox.com / knowledge.akuvox.com)
- https://www.akuvox.com/productsDispParameter?pid=53 (X912 key spec) · X912S: "Vandal resistant SIP Video Doorphone", stainless steel cover, 4" touchscreen, dual cameras (main starlight), numerical keypad, QR, facial recognition, IC/ID/NFC/Bluetooth, IK10 & IP65, surface and flush mount. X912K: aluminum front, physical keypad, IK08 & IP65, surface/flush. Page icons: IP65, ONVIF, PoE, Wiegand, Linux · used in Vandal section table, FAQ, Myths, Choosing table, figure 2 caption.
- https://www.akuvox.com/productsDispParameter?pid=35 (R20B key spec) · aluminum alloy front, 5 buttons, 2 MP camera, 13.56 MHz & 125 kHz reader, 2 relays, 802.3af PoE or 12 V DC, IP65, flush or wall mount; no IK rating listed. Search snippet https://www.akuvox.com/productsDisp?pid=35: "compact SIP video door phone with up to 5 call buttons ... typically used in villas, houses and apartment buildings" · Vandal table, small doors, Cards, figure 3.
- https://www.akuvox.com/productsDispParameter?pid=17 (R29 key spec) · 7" 1280x800 Android, face recognition, R29S 3 MP, R29C dual camera, IP65, IK06, 802.3af per page, 13.56/125 kHz reader, surface or flush with bracket/box · Vandal table, Myths, FAQ.
- https://www.akuvox.com/productsDispParameter?pid=39 (E16 key spec) · E16C: SIP door phone with facial recognition, 5" IPS 1280x720, 2 MP WDR, IP65, PoE, Wiegand/RS485, card reader, surface mount; no IK listed · Vandal table, figure 4.
- https://www.akuvox.com/productsDispParameter?pid=46 (A02 key spec) · RFID + keypad terminal, touch keypad, aluminum frame, RFID & NFC, 20,000 cards, 100,000 event logs, tamper alarm, PIN / RFID / two-factor, IP65, wall & flush mount, 802.3af PoE or 12 V DC · Cards section, mixed-use buildings. (Page prints "156MHz", an Akuvox typo; page text avoids the frequency for A02.)
- https://www.akuvox.com/productsDisp?pid=20 (search result content) · C313S silver ABS, 7" capacitive, PoE or external power, Linux, surface/desktop; C313W adds Wi-Fi · Monitor choice, figure 6.
- https://www.akuvox.com/productsDisp?pid=84 (search result content) · S562 "7'' Linux Indoor Monitor" · Monitor choice, figure 7.
- https://www.akuvox.com/productsDisp?pid=56 (search snippet) · R20A-2 "2-Wire Single-Button Door Phone" · Two-wire path, FAQ, figure 5.
- https://knowledge.akuvox.com/docs/installing-2-wire-devices-for-apartments-with-ns-2-video · "Learn how to wire the Akuvox 2-wire intercom kit (C313W-2 & R20A-2), particularly for a community project" · Two-wire path, FAQ.
- https://knowledge.akuvox.com/docs/power-supply-for-intercom-devices · PoE table: X912S/X915S/S539 802.3at PoE+; R20A, R20B series, E16C, E12, E21 802.3af; R20A-2 no PoE, 48 V DC 1.25 A; C313-2 powered via NS-2 (48 V DC if not using NS-2) · Network path, cellar section.
- https://knowledge.akuvox.com/docs/devices-supporting-12v-power-output · X912S V1/V2 and X912K: power supply via relay 12 V / 1 A · Door section.
- https://knowledge.akuvox.com/docs/call-configuration (search snippets, several versions) · "An IP call is a direct call between two intercom devices using their IP addresses, without a server or a PBX." · Fees section, repair section, FAQ, Myths.
- https://knowledge.akuvox.com/docs/akuvox-smartplus-installer-guide-community (V8.0.0) · "Subscribe and renew Akuvox SmartPlus"; PIN Access Mode: PIN or APT+PIN; call type "indoor monitors with SmartPlus as backup"; "Using more accounts requires activation fees." Search snippet: SmartPlus "cloud-based platform ... integrated management of buildings, apartments, residents, devices" · Fees, PIN section, FAQ.
- Search snippets: SmartPlus App User Guide ("mobile app that works with the SmartPlus Cloud service ... see and talk"), SmartPlus Property Manager Guide (cloud platform for property managers) · roles for supers/agents.
- Virtual keys in SmartPlus: from research/akuvox-vs-butterflymx.md (akuvox.com/productsSoftwareForIntercom), not re-scraped this run.
- Models NOT used (not confirmed this run or not in our photo pool): IT88S (pool photo, not verified), C313WE, R29C-B photo (body-temperature variant), all prices.

#### HPD intercom violations (NYC Open Data, dataset wvxf-dwi5), queried 2026-11-30
- https://data.cityofnewyork.us/resource/wvxf-dwi5.json, filter boro=BRONX, upper(novdescription) like %INTERCOM%, inspectiondate >= 2026-01-01: 1,863 violations at 1,109 distinct buildingids; latest inspection date 2026-11-29.
- Same filter grouped by class/status: A 308 (226 open), B 1,519 (1,085 open), C 36 (24 open).
- Same filter, all boroughs: Bronx 1,863, Manhattan 1,283, Brooklyn 1,251, Queens 407, Staten Island 37 (4,841 total).
- Same filter by ordernumber: order 501 = 1,818 (§ 27-2005 HMC "properly repair or replace the broken or defective ... bell/buzzer intercom system", naming apartment, story and wall); 510 = 11; 506 = 8; 801 = 7; 689 = 7.
- Grouped by buildingid having count >= 5: 49 buildings; top building 21.
- https://data.cityofnewyork.us/resource/kj4p-ruqc.json (Buildings Subject to HPD Jurisdiction) for those 49 buildingids: 47 have legalstories >= 5; median 6 stories; median legalclassa 62 units.
- https://data.cityofnewyork.us/resource/64uk-42ks.json (PLUTO) by BBL from kj4p-ruqc block/lot: 48 matched with a year built; 23 built before 1940, 19 built 2000 or later.
- Used in: Violations section table and text, FAQ 1. No building IDs or addresses on the page.

#### HPD guidance
- https://www.nyc.gov/site/hpd/services-and-information/clear-violations.page · correction times before civil penalties if sought in Housing Court: Class A 90 days, Class B 30 days, most Class C 24 hours; certification of correction on paper or eCertification; HPD may audit by reinspection; false certification status; Dismissal Request reinspection with application and fee · HPD timeline, Myths. No legal advice given; page says so.

#### Bronx building stock
- https://hdc.org/buildings/grand-concourse-historic-district/ (search snippet) · "an incomparable concentration of Art Deco and Art Moderne apartment buildings".
- https://www.nydailynews.com/2011/10/25/grand-concourse-historic-district-to-get-landmark-status-from-city/ (search snippet) · about half of the 61 apartment buildings built 1922–1931; https://en.wikipedia.org/wiki/Grand_Concourse_(Bronx) snippet: LPC designated the district in 2011; LPC report https://s-media.nyc.gov/agencies/lpc/lp/2403.pdf · Big Buildings section.
- Bronx office 460 E Fordham Rd (site fact).

#### Prices (site only)
- /intercom-installation-bronx-ny "Intercom Installation Cost in Bronx": Residential $400–$1,800 (single-family and 2–4 unit), Multi-unit $1,200–$4,500+ (5–20 units), Commercial $800–$3,500; brand card "AKUVOX Smart IP Intercom ... Starting at $950"; "Free on-site estimate"; $250 service call. Repair range $150–$1,200 on that page NOT used (below the $250 START_PRICES figure).
- $250 = START_PRICES (tools/check_page.py). Warranty: 30-day labor (/warranty), 1-year+ paid add-ons; Akuvox manufacturer warranty is Akuvox's. Wisetack one line.

#### First-hand proof (keywords/akuvox.md)
- Akuvox in multi-unit Brooklyn brownstone buildings; Wi-Fi Akuvox intercom on a 3-unit building; Akuvox intercom + mag lock quoted for a Westchester daycare. No names or addresses.

#### Images (images/akuvox-intercom/akuvox-intercom-bronx-*.webp)
- 6 product photos from images/equipment/ (pool-bronx.txt): X912 (x912s file), R20B (r20b5s file, photo shows 4 buttons), E16C, R20A-2, C313 (c313s file, white frame), S562.
- 5 scene images from images/commercial-security/ (bronx-named): video-intercom, electric-strike, alarm-keypad, nvr-poe-rack, crew-van. These look AI-generated (no garbled text in the five chosen); captioned as illustrations from our image library, not Bronx job photos and not Akuvox gear. structured-cabling-installation images skipped (garbled tester text, shirts show 844-386-7238).

## Staten Island, Staten Island — /akuvox-intercom-staten-island (factory research, 2026-12-03)

- Search results identify Akuvox installation and support offerings for Staten Island homes, apartment buildings, offices, and commercial properties; the page claims system design, installation, and ongoing support. — https://www.techsonduty.net/akuvox-intercom-installation-staten-island/

- A local-service listing describes Staten Island as predominantly one- and two-family housing, while also reporting elevator-apartment lots and alleged 2026 HPD intercom-violation totals. These figures are commercial-page claims and should be verified against official NYC datasets before publication. — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc

- A Staten Island access-control page says project pricing depends on doors, users, readers, controllers, locking hardware, intercom devices, gates, wiring, software, and installation requirements; it recommends an on-site assessment. — https://akuvoxnyc.com/services/akuvox-access-control-system-in-staten-island/

- A Staten Island intercom page lists Akuvox equipment including the X916S entrance station, S567W indoor monitor, and R27A video intercom, with individual listed installation prices. The page does not establish that these prices are current market-wide prices. — https://www.abstractenterprisessecuritysystems.com/intercominstallationstatenislandny

- A separate service page gives claimed Staten Island ranges of $400–$900 for audio door buzzers, $700–$1,800 for video systems in homes and small buildings, and $1,200–$4,500 for multi-unit buildings. These are vendor estimates, not an official price schedule. — https://www.abstractenterprisessecuritysystems.com/intercom-installation-staten-island-ny

- The same page describes Akuvox, 2N, and other brands as options for larger buildings, and says older Nutone, M&S Systems, and other legacy systems may require repair or replacement work. — https://www.abstractenterprisessecuritysystems.com/intercom-installation-staten-island-ny

- One NYC installer states that Akuvox systems are IP-based and use SIP for audio/video communication and access control. This implies that network design, switching, PoE, Internet connectivity, and SIP configuration may be part of an installation, but the source does not provide Staten Island-specific wiring conditions. — https://www.4wires.com/akuvox-intercom-installation/

- An installer gives a claimed small-building installed budget of $3,000–$5,500 and estimates $300–$500 per unit, plus entrance-panel and network work, for larger systems. A 40-unit example is stated as $14,000–$24,000, depending on cabling. — https://www.imperasecurity.com/akuvox-installer-nyc

- Multiple companies advertise service coverage in Staten Island, including installation, upgrades, repairs, and support for Akuvox or mixed-brand video-intercom systems. — https://linkedsecurityny.com/video-intercom-systems-new-york-nyc/ — https://beelocksmith.com/intercoms-akuvox.html

- A comparison page positions Akuvox as one possible choice for one- or two-family homes in Staten Island, but it does not provide independent performance testing or local project evidence. — https://www.abstractenterprisessecuritysystems.com/akuvox-vs-butterflymx

- **Building and wiring situations directly documented in the gathered results:** single-family homes, two-family homes, small multi-unit buildings, larger apartment buildings, offices, commercial properties, entrance gates, and systems requiring new or replacement cabling. — https://www.techsonduty.net/akuvox-intercom-installation-staten-island/ — https://akuvoxnyc.com/services/akuvox-access-control-system-in-staten-island/ — https://www.imperasecurity.com/akuvox-installer-nyc

- **HPD violations:** A commercial page claims 36 intercom-related HPD violations for Staten Island through November 30, 2026, but no official HPD dataset result was gathered to validate the number. — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc

- **311 complaints:** EMPTY.

- **DOB permits:** EMPTY.

- **Landmarks Preservation Commission rules:** EMPTY.

- **Local news reporting:** EMPTY.

- **Staten Island Reddit discussions:** EMPTY.

- **Quora questions:** EMPTY.

- **Yelp complaints or praise:** EMPTY.

- **Businesses or specific Staten Island blocks where Akuvox demand is documented:** EMPTY. The gathered sources identify broad service coverage but do not substantiate particular blocks, commercial corridors, or named Staten Island businesses using Akuvox. — https://www.techsonduty.net/akuvox-intercom-installation-staten-island/ — https://linkedsecurityny.com/video-intercom-systems-new-york-nyc/

- **Google People Also Ask results:** EMPTY.

- **Google People Also Search For / related searches:** EMPTY.

- **AnswerThePublic-style question results:** EMPTY.

- **Bing question results:** EMPTY.

- **DuckDuckGo question results:** EMPTY.

### Questions people ask — Akuvox Intercom in Staten Island

- How much does an Akuvox access-control system cost in Staten Island? — where seen: service-page FAQ/search result — https://akuvoxnyc.com/services/akuvox-access-control-system-in-staten-island/

- How much does intercom installation cost in Staten Island? — where seen: service-page FAQ/search result — https://www.abstractenterprisessecuritysystems.com/intercom-installation-staten-island-ny

- What does an Akuvox system cost for a small building? — where seen: installer pricing page — https://www.imperasecurity.com/akuvox-installer-nyc

- What does an Akuvox system cost for a 40-unit building? — where seen: installer pricing page — https://www.imperasecurity.com/akuvox-installer-nyc

- What factors affect the cost of an Akuvox system in Staten Island? — where seen: service-page FAQ/search result — https://akuvoxnyc.com/services/akuvox-access-control-system-in-staten-island/

- Which intercom brands are installed in Staten Island? — where seen: service-page FAQ/search result — https://www.abstractenterprisessecuritysystems.com/intercom-installation-staten-island-ny

- Is Akuvox suitable for a one- or two-family Staten Island home? — where seen: brand-comparison page — https://www.abstractenterprisessecuritysystems.com/akuvox-vs-butterflymx

- Is Akuvox suitable for a larger apartment building? — where seen: installer service/pricing pages — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc — https://www.imperasecurity.com/akuvox-installer-nyc

- Does Akuvox require new network wiring? — where seen: inferred from source discussion of network work and cabling; not presented as a directly stated question — https://www.imperasecurity.com/akuvox-installer-nyc

- Can an installer repair older Nutone or M&S intercom systems in Staten Island? — where seen: service-page FAQ/search result — https://www.abstractenterprisessecuritysystems.com/intercom-installation-staten-island-ny

- Can Akuvox control gates and door locks? — where seen: access-control service page — https://akuvoxnyc.com/services/akuvox-access-control-system-in-staten-island/

- What is the difference between Akuvox and ButterflyMX for Staten Island? — where seen: comparison page — https://www.abstractenterprisessecuritysystems.com/akuvox-vs-butterflymx

### AI Overview — Akuvox Intercom in Staten Island

- **AI Overview for “akuvox intercom Staten Island”:** EMPTY. No Google AI Overview text or cited source was captured.

- **AI Overview for “akuvox intercom cost Staten Island”:** EMPTY. No Google AI Overview text or cited source was captured.

Sources:
- https://www.techsonduty.net/akuvox-intercom-installation-staten-island/
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc
- https://akuvoxnyc.com/services/akuvox-access-control-system-in-staten-island/
- https://www.abstractenterprisessecuritysystems.com/intercominstallationstatenislandny
- https://techsonduty.net/akuvox-intercom-systems-near-me/
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-staten-island-ny
- https://techsonduty.net/akuvox-intercom-installation-nyc/
- https://linkedsecurityny.com/video-intercom-systems-new-york-nyc/
- https://beelocksmith.com/intercoms-akuvox.html
- https://www.4wires.com/akuvox-intercom-installation/
- https://www.imperasecurity.com/akuvox-installer-nyc
- https://www.abstractenterprisessecuritysystems.com/akuvox-vs-butterflymx
- https://blvs.com/akuvox/?page=15
- https://blvs.com/sip-intercom-with-keypad-and-rf-card-rea-r27a-logo/
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-queens

## Long Island hub, Long Island — /akuvox-intercom-long-island (factory research, 2026-12-03)

- No verifiable place named **“Long Island hub”** was found in the gathered results. The available sources refer broadly to **Long Island, New York**; any city-specific claim about “Long Island hub” is EMPTY — https://techsonduty.net/akuvox-intercom-installation-long-island/
- Akuvox installation services advertised for Long Island include equipment installation, support, wiring, wireless options, and access-control integration — https://techsonduty.net/akuvox-intercom-installation-long-island/
- One advertised installer states that it serves apartment buildings, businesses, schools, and tenants across NYC and Long Island, handling wiring, equipment installation, door-release integration, and system setup — https://techsonduty.net/akuvox-intercom-systems-near-me/
- A Long Island intercom installer says estimates depend on entrance count, answering-station count, reusable wiring, cable access, cable condition, cable routes, network work, mounting changes, and door-release hardware — https://770doorswindows.com/intercom-installation-long-island/
- Akuvox equipment advertised for the New York market includes vandal-resistant audio door stations, video door phones, indoor touchscreen answering panels, audio handsets, access readers, RFID/keypad devices, and models supporting Wi-Fi, Bluetooth, QR codes, or two-wire connections — https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-vandal-resistant-ip-door-audio-intercom-e21a
- The Akuvox R20K-2 is described as supporting keypad, video, and RFID access over a two-wire connection, which may be relevant where replacing legacy cabling is difficult — https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-2-wire-compact-ip-door-intercom-unit-keypad-video-rfid-r20k-2
- Akuvox indoor stations advertised for Long Island include 7-inch, 8-inch, and 10-inch touchscreen panels, with Wi-Fi and Bluetooth on the listed models — https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-7-luxury-smart-indoor-monitor-with-built-in-wi-fi-bluetooth-x933s
- A listed Akuvox access reader supports QR-code, keypad, RFID, and Bluetooth credentials and uses a surface-mount design — https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-ip-slimline-access-control-reader-qr-keypad-rfid-bt-surface-a08s
- A New York Akuvox installer advertises service for residential and commercial properties and lists a Long Island-area telephone number — https://www.4wires.com/akuvox-intercom-installation/
- A Long Island installation page lists Akuvox among supported brands and advertises repair for legacy intercom brands; the page also states that the contractor is licensed in New York State — https://www.abstractenterprisessecuritysystems.com/intercom-installation-long-island-ny
- Specific Long Island building types, blocks, businesses, or neighborhoods where Akuvox intercom is documented as installed: EMPTY — https://techsonduty.net/akuvox-intercom-installation-long-island/
- Long Island HPD violations relevant to Akuvox intercom: EMPTY. No HPD record or source was found in the gathered results — https://www.nyc.gov/site/hpd/index.page
- Long Island 311 complaints relevant to Akuvox intercom: EMPTY. No 311 record or source was found in the gathered results — https://portal.311.nyc.gov/
- Long Island DOB permits relevant to Akuvox intercom: EMPTY. No permit record or source was found in the gathered results — https://www.nyc.gov/site/buildings/index.page
- Long Island LPC rules affecting Akuvox intercom installation: EMPTY. No LPC determination or rule specific to this service area was found in the gathered results — https://www.nyc.gov/site/lpc/index.page
- Local news reporting about Akuvox intercom in Long Island: EMPTY — https://techsonduty.net/akuvox-intercom-installation-long-island/
- Reddit discussions about Akuvox intercom in Long Island, NYC, or related communities: EMPTY — https://www.reddit.com/
- Quora questions about Akuvox intercom in Long Island: EMPTY — https://www.quora.com/
- Yelp complaints or praise about Akuvox intercom or comparable local intercom services: EMPTY — https://www.yelp.com/

### Questions people ask — Akuvox Intercom in Long Island hub

- What does Akuvox intercom installation in Long Island cost? — AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp: EMPTY; inferred service-page topic from local installation pricing factors, not a recorded question — https://770doorswindows.com/intercom-installation-long-island/
- How much does an Akuvox intercom system cost in Long Island? — AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp: EMPTY — https://770doorswindows.com/intercom-installation-long-island/
- Can Akuvox use existing intercom wiring? — AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp: EMPTY; the local installer states that reusable wiring affects the estimate, but does not publish a universal compatibility answer — https://770doorswindows.com/intercom-installation-long-island/
- Can Akuvox work on a two-wire connection? — AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp: EMPTY; the R20K-2 product page documents a two-wire model — https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-2-wire-compact-ip-door-intercom-unit-keypad-video-rfid-r20k-2
- Does Akuvox support keypad, RFID, QR-code, or Bluetooth entry? — AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp: EMPTY; these capabilities are documented on listed products, not as a recorded user question — https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-ip-slimline-access-control-reader-qr-keypad-rfid-bt-surface-a08s
- Can Akuvox connect to a door-release mechanism? — AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp: EMPTY; door-release integration is listed as installation scope — https://770doorswindows.com/intercom-installation-long-island/
- Can Akuvox be installed in an apartment building? — AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp: EMPTY; a local installer advertises apartment-building service — https://techsonduty.net/akuvox-intercom-systems-near-me/
- Does Akuvox offer indoor video monitors? — AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp: EMPTY; listed indoor models include touchscreen answering panels — https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-7-luxury-smart-indoor-monitor-with-built-in-wi-fi-bluetooth-x933s
- Does Akuvox offer audio-only intercom equipment? — AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp: EMPTY; the E21A and S560 are listed as audio products — https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-vandal-resistant-ip-door-audio-intercom-e21a
- Who installs Akuvox intercom systems on Long Island? — PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp: EMPTY; local installer pages were found, but no displayed search question was captured — https://www.4wires.com/akuvox-intercom-installation/
- What affects an Akuvox intercom installation estimate? — PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp: EMPTY; the factors are stated by a local installation page — https://770doorswindows.com/intercom-installation-long-island/
- Which is better for Long Island: Akuvox, Aiphone, ButterflyMX, 2N, Comelit, DoorBird, or Siedle? — PAA / PASF / AnswerThePublic / Bing / DuckDuckGo / Reddit / Quora / Yelp: EMPTY; the brands are listed as supported, but no comparison question or answer was found — https://www.abstractenterprisessecuritysystems.com/intercom-installation-long-island-ny
- Google People Also Ask results for “akuvox intercom Long Island hub” or “akuvox intercom Long Island”: EMPTY — https://www.google.com/search?q=akuvox+intercom+Long+Island
- Google People Also Search For / related searches: EMPTY — https://www.google.com/search?q=akuvox+intercom+Long+Island
- Bing-specific questions not shown by Google: EMPTY — https://www.bing.com/search?q=akuvox+intercom+Long+Island
- DuckDuckGo-specific questions not shown by Google: EMPTY — https://duckduckgo.com/?q=akuvox+intercom+Long+Island
- Reddit threads matching the requested Akuvox/Long Island searches: EMPTY — https://www.reddit.com/search/?q=Akuvox%20Long%20Island
- Quora questions matching the requested Akuvox/Long Island searches: EMPTY — https://www.quora.com/search?q=Akuvox%20Long%20Island
- Yelp complaints or praise matching the requested Akuvox/Long Island searches: EMPTY — https://www.yelp.com/search?find_desc=Akuvox+intercom&find_loc=Long+Island%2C+NY

### AI Overview — Akuvox Intercom in Long Island hub

- Google AI Overview for “akuvox intercom Long Island hub”: EMPTY. No AI Overview claim or cited source was available in the gathered results — https://www.google.com/search?q=akuvox+intercom+Long+Island+hub
- Google AI Overview for “akuvox intercom cost Long Island”: EMPTY. No AI Overview claim or cited source was available in the gathered results — https://www.google.com/search?q=akuvox+intercom+cost+Long+Island

Sources:
- https://techsonduty.net/akuvox-intercom-installation-long-island/
- https://770doorswindows.com/intercom-installation-long-island/
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-vandal-resistant-ip-door-audio-intercom-e21a
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-long-island-ny
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-7-luxury-smart-indoor-monitor-with-built-in-wi-fi-bluetooth-x933s
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-compact-ip-door-intercom-unit-5-buttons-surface-mount-r20b5s
- https://techsonduty.net/akuvox-intercom-systems-near-me/
- https://www.4wires.com/akuvox-intercom-installation/
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-8-ip-indoor-touchscreen-answering-panel-wifi-bt-s563w
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvoxntercom-answering-telephone-audio-handset-s560
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-10-ip-indoor-touchscreen-answering-panel-wifi-bt-s567w
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-4-3-inch-door-phone-with-keypad-r28a
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-10-ip-indoor-touchscreen-intercom-answering-panel-camera-wifi-bt-android-c319a
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-ip-slimline-access-control-reader-qr-keypad-rfid-bt-surface-a08s
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-2-wire-compact-ip-door-intercom-unit-keypad-video-rfid-r20k-2

## Hudson Valley hub, Hudson Valley — /akuvox-intercom-hudson-valley (factory research, 2026-12-03)

- Search results did not identify a recognized municipality, neighborhood, or service area formally named **“Hudson Valley hub.”** The available results treat **Hudson Valley, New York** as a broad region including communities such as Kingston, Beacon, Newburgh, Poughkeepsie, White Plains, Yonkers, and others — https://www.abstractenterprisessecuritysystems.com/intercom-installation-hudson-valley-ny

- Hudson Valley building types identified in the search results include **new luxury residential communities, converted nineteenth-century mills, aging garden apartments, apartment buildings, vacation rentals, and commercial properties**. These settings may require new entry panels, tenant answering devices, smartphone access, or repairs to legacy systems — https://www.abstractenterprisessecuritysystems.com/door-buzzer-installation-hudson-valley-ny

- Older Hudson Valley properties may contain **Nutone, M&S Systems, IST, and discontinued analog intercom panels**. Retrofit work may involve replacing the panel and internal components while matching existing wiring — https://www.abstractenterprisessecuritysystems.com/door-buzzer-installation-hudson-valley-ny

- The search results describe Akuvox and similar IP systems as supporting **smartphone answering, video calling, remote door release, and cloud-based access features**. These capabilities are relevant to multifamily buildings, vacation rentals, and properties where the owner or manager is not on site — https://www.abstractenterprisessecuritysystems.com/intercom-installation-hudson-valley-ny

- The results state that some Akuvox retrofit configurations, including the **Akuvox R20A-2**, may work with existing **two-wire intercom wiring**. The same source says full IP video systems that rely only on smartphones commonly require new Cat5/Cat6 cable at the entry panel, although the exact requirement depends on the system design and building wiring — https://www.abstractenterprisessecuritysystems.com/intercom-installation-hudson-valley-ny

- A Hudson Valley intercom-repair listing describes commercial Akuvox retrofit panels that can reuse existing **two-wire or six-wire cable** and fit an existing lobby cutout, potentially avoiding extensive wall work — https://www.abstractenterprisessecuritysystems.com/intercom-repair-hudson-valley

- Akuvox equipment identified as available for Hudson Valley delivery includes the **X933S**, **X915K**, **S563W**, **E20S**, **C319A**, **S560**, and **IT88A**. The search results describe these respectively as indoor monitors, touchscreen door intercoms, wireless indoor panels, emergency/audio stations, touchscreen answering panels, audio handsets, and luxury indoor monitors — https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-7-luxury-smart-indoor-monitor-with-built-in-wi-fi-bluetooth-x933s

- The X915K is described as an **IP touchscreen smart door intercom with face recognition** — https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-ip-touchscreen-smart-door-intercom-with-face-recognition-x915k

- The E20S is described as an **Akuvox push-button audio intercom and emergency station**, indicating a possible use case beyond residential apartment entry — https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-push-button-audio-intercom-emergency-station-e20s

- The C319A is described as a **10-inch IP indoor touchscreen intercom answering panel**, while the S560 is described as an **audio answering handset** — https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-10-ip-indoor-touchscreen-intercom-answering-panel-camera-wifi-bt-android-c319a — https://www.abstractenterprisessecuritysystems.com/equipment/akuvoxntercom-answering-telephone-audio-handset-s560

- The search results state that standard low-voltage intercom installations generally do not require an electrical permit in New York, but they also state that exterior hardware in historic districts may require architectural or historic-review approval. This result is a contractor claim, not independently verified municipal guidance — https://www.abstractenterprisessecuritysystems.com/intercom-installation-hudson-valley-ny

- Historic-review implications were specifically mentioned for communities including **Kingston, Cold Spring, and Rhinebeck**, but no official Kingston, Cold Spring, or Rhinebeck preservation-board source was found in the available search results — https://www.abstractenterprisessecuritysystems.com/intercom-installation-hudson-valley-ny

- The search result states that New York’s Multiple Dwelling Law requires qualifying residential buildings with **eight or more units built or converted after January 1, 1968** to maintain a working intercom. This claim was found on a contractor page and was not independently verified against an official New York statute or housing-agency page in the available results — https://www.abstractenterprisessecuritysystems.com/intercom-installation-ulster-county-ny

- No reliable live search result was found connecting **Akuvox intercom** specifically to Hudson Valley **HPD violations, 311 complaints, DOB permits, LPC actions, or local enforcement records**. **EMPTY**

- No reliable local news report was found about an Akuvox intercom installation, failure, dispute, building project, or enforcement action in the Hudson Valley. **EMPTY**

- No Reddit thread was found in the available results asking about Akuvox intercom in Hudson Valley, r/HudsonValleyhub, r/HudsonValley, r/AskNYC, r/homesecurity, or r/longisland. **EMPTY**

- No Quora question specifically about Akuvox intercom in Hudson Valley was found. **EMPTY**

- No Yelp complaint or praise specifically concerning Akuvox intercom installation or repair in Hudson Valley was found. **EMPTY**

- No independently verified local business-block list tied specifically to Akuvox intercom demand was found. The contractor result names broad communities and property categories, but does not document particular businesses or blocks requiring Akuvox systems — https://www.abstractenterprisessecuritysystems.com/intercom-installation-hudson-valley-ny

### Questions people ask — Akuvox Intercom in Hudson Valley hub

- **EMPTY** — PAA — no verified Google People Also Ask question was available in the gathered results.

- **EMPTY** — PASF — no verified Google People Also Search For result was available in the gathered results.

- **EMPTY** — AnswerThePublic — no verified AnswerThePublic question set was available in the gathered results.

- **EMPTY** — Bing — no verified Bing question result was available in the gathered results.

- **EMPTY** — DuckDuckGo — no verified DuckDuckGo question result was available in the gathered results.

- **EMPTY** — Reddit — no verified relevant Reddit question was available in the gathered results.

- **EMPTY** — Quora — no verified relevant Quora question was available in the gathered results.

- **EMPTY** — Yelp — no verified relevant Yelp question, complaint, or praise was available in the gathered results.

- **Can an Akuvox intercom reuse existing apartment-building wiring?** — contractor FAQ/search result; not verified as a PAA, PASF, AnswerThePublic, Bing, DuckDuckGo, Reddit, Quora, or Yelp question — https://www.abstractenterprisessecuritysystems.com/intercom-installation-hudson-valley-ny

- **Does an Akuvox intercom require new Cat5 or Cat6 cable?** — contractor FAQ/search result; not verified as a PAA, PASF, AnswerThePublic, Bing, DuckDuckGo, Reddit, Quora, or Yelp question — https://www.abstractenterprisessecuritysystems.com/intercom-installation-hudson-valley-ny

- **Can an Akuvox intercom let tenants answer from a smartphone?** — contractor FAQ/search result; not verified as a PAA, PASF, AnswerThePublic, Bing, DuckDuckGo, Reddit, Quora, or Yelp question — https://www.abstractenterprisessecuritysystems.com/intercom-installation-hudson-valley-ny

- **Does an Akuvox intercom work for vacation rentals?** — contractor FAQ/search result; not verified as a PAA, PASF, AnswerThePublic, Bing, DuckDuckGo, Reddit, Quora, or Yelp question — https://www.abstractenterprisessecuritysystems.com/intercom-installation-hudson-valley-ny

- **Is a permit required for an intercom installation in the Hudson Valley?** — contractor FAQ/search result; not verified as a PAA, PASF, AnswerThePublic, Bing, DuckDuckGo, Reddit, Quora, or Yelp question — https://www.abstractenterprisessecuritysystems.com/intercom-installation-hudson-valley-ny

- **Can an Akuvox retrofit fit an existing lobby opening?** — contractor service-page claim; not verified as a PAA, PASF, AnswerThePublic, Bing, DuckDuckGo, Reddit, Quora, or Yelp question — https://www.abstractenterprisessecuritysystems.com/intercom-repair-hudson-valley

- **What Akuvox equipment is available in the Hudson Valley?** — supplier/service search result; not verified as a PAA, PASF, AnswerThePublic, Bing, DuckDuckGo, Reddit, Quora, or Yelp question — https://www.abstractenterprisessecuritysystems.com/equipment/video-intercoms-access-control

- **EMPTY** — no verified local question about Akuvox intercom cost in Hudson Valley was found.

- **EMPTY** — no verified local question comparing Akuvox with ButterflyMX, 2N, DoorBird, Aiphone, or another intercom brand was found.

### AI Overview — Akuvox Intercom in Hudson Valley hub

- **EMPTY** — no Google AI Overview result was available in the gathered search results for “akuvox intercom Hudson Valley hub.”

- **EMPTY** — no Google AI Overview result was available in the gathered search results for “akuvox intercom cost Hudson Valley.”

- **EMPTY** — no AI Overview claims or cited sources could be verified.

Sources:
- https://www.abstractenterprisessecuritysystems.com/door-buzzer-installation-hudson-valley-ny
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-hudson-valley-ny
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-westchester-county-ny
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-7-luxury-smart-indoor-monitor-with-built-in-wi-fi-bluetooth-x933s
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-rockland-county-ny
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-ip-touchscreen-smart-door-intercom-with-face-recognition-x915k
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-ulster-county-ny
- https://www.abstractenterprisessecuritysystems.com/intercom-repair-hudson-valley
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-8-ip-indoor-touchscreen-answering-panel-wifi-bt-s563w
- https://www.abstractenterprisessecuritysystems.com/equipment/video-intercoms-access-control
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-push-button-audio-intercom-emergency-station-e20s
- https://www.abstractenterprisessecuritysystems.com/apartment-intercom-system-nyc
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-10-ip-indoor-touchscreen-intercom-answering-panel-camera-wifi-bt-android-c319a
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvoxntercom-answering-telephone-audio-handset-s560
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-10-luxury-smart-indoor-monitor-built-in-wi-fi-bluetooth-camera-it88a

## Manhattan, Manhattan — /akuvox-intercom-manhattan (factory research, 2026-12-03)

- Search results identify **co-ops, condominiums, rental buildings, mixed-use properties, high-rises, walk-ups, brownstones, offices, storefronts, warehouses, retail locations, and other commercial properties** as potential Akuvox applications in Manhattan — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-manhattan; https://www.abstractenterprisessecuritysystems.com/intercom-installation-manhattan-ny; https://www.totalsecurityny.com/intercom-systems/acuvox-intercom-installations-nyc/

- Reported Manhattan use cases include replacing **older apartment buzzers, analog audio intercoms, telephone-entry systems, subscription-based intercoms, and existing cloud intercom systems** — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc

- Akuvox systems are marketed for **IP video intercom, access control, door stations, indoor monitors, and remote or cloud-based resident access** — https://www.4wires.com/akuvox-intercom-installation/; https://www.212intercom.com/; https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc

- A Manhattan installation case study describes a **15-apartment building with two entrance doors** using a two-wire IP video intercom system — https://www.entrypointsecurity.net/intercom-systems

- The same case study reports an invoiced project total of **$9,859 before tax**, or approximately **$660 per apartment**, but this is one contractor’s project-specific price rather than a verified Manhattan-wide market rate — https://www.entrypointsecurity.net/intercom-systems

- One Manhattan service page advertises a **$250 starting service call for repairs** and says installation, lobby changeover, and upgrade work are quoted after a site visit — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-manhattan

- Search results describe installation and service for **two-wire IP systems**, including retrofit work in existing Manhattan apartment buildings — https://www.entrypointsecurity.net/intercom-systems

- Search results indicate that contractors may need to evaluate existing entrance wiring, door hardware, power, network connectivity, resident stations, indoor monitors, and access-control integration before quoting a replacement or upgrade — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc; https://www.entrypointsecurity.net/intercom-systems

- A Manhattan office case study describes a front door that was stuck unlocked after a wiring failure; the contractor reported tracing the fault, rebuilding the circuit, and restoring remote door control — https://www.entrypointsecurity.net/intercom-systems

- Search results identify **two entrance doors, multi-apartment distribution, retrofit wiring, locked or unlocked door conditions, and remote access control** as Manhattan-relevant installation or service factors — https://www.entrypointsecurity.net/intercom-systems

- Contractors advertise Akuvox service throughout Manhattan and the other New York City boroughs, but the search results do not independently verify licensing, manufacturer-authorized-dealer status, workmanship, or customer satisfaction for each company — https://www.imperasecurity.com/akuvox-installer-nyc; https://beelocksmith.com/intercoms-akuvox.html; https://www.4wires.com/akuvox-intercom-installation/

- A search result claims that standard low-voltage intercom installations in New York City “in most cases” do not require a building permit, while also noting that co-op-board or condominium-association approval may still be required; this is a contractor statement and should not be treated as a definitive DOB determination — https://www.abstractenterprisessecuritysystems.com/intercom-installation-nyc

- The search results did not provide verified Manhattan-specific HPD violation records, 311 complaint records, DOB permit records, or LPC determinations specifically involving Akuvox intercom systems — EMPTY

- The search results did not provide verified evidence that a particular Manhattan block, business district, building, landlord, co-op board, condominium, or property manager has adopted Akuvox — EMPTY

- The search results did not provide verified local news coverage or Reddit discussions specifically about Akuvox intercom installations, failures, pricing, or disputes in Manhattan — EMPTY

- The search results did not establish whether LPC approval is required for a particular Akuvox installation on a landmarked Manhattan property. Any exterior door-station, façade, lobby, conduit, or entrance alteration should be reviewed against the specific property’s landmark status and the applicable approval requirements — EMPTY

- The search results did not provide a verified, city-issued rule specific to Akuvox equipment, PoE wiring, two-wire IP intercoms, facial-recognition terminals, or SmartPlus cloud service in Manhattan — EMPTY

### Questions people ask — Akuvox Intercom in Manhattan

- EMPTY — PAA — EMPTY

- EMPTY — PASF — EMPTY

- EMPTY — AnswerThePublic — EMPTY

- EMPTY — Bing — EMPTY

- EMPTY — DuckDuckGo — EMPTY

- EMPTY — Reddit — EMPTY

- EMPTY — Quora — EMPTY

- EMPTY — Yelp — EMPTY

- The available search results contained service-page claims and case-study information, but did not expose Google People Also Ask, People Also Search For, Bing, DuckDuckGo, AnswerThePublic, Reddit, Quora, or Yelp question results for the requested query — EMPTY

### AI Overview — Akuvox Intercom in Manhattan

- EMPTY — No Google AI Overview result was available in the gathered search results.

- EMPTY — No AI Overview claim or cited source was available for “akuvox intercom Manhattan.”

- EMPTY — No AI Overview claim or cited source was available for “akuvox intercom cost Manhattan.”

Sources:
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-manhattan
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc
- https://www.4wires.com/akuvox-intercom-installation/
- https://www.imperasecurity.com/akuvox-installer-nyc
- https://beelocksmith.com/intercoms-akuvox.html
- https://www.212intercom.com/
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-manhattan-ny
- https://www.totalsecurityny.com/intercom-systems/acuvox-intercom-installations-nyc/
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-nyc
- https://techsonduty.net/akuvox-intercom-systems-near-me/
- https://jacobintercom.com/intercom-installation-manhattan/
- https://techsonduty.net/akuvox-intercom-installation-nyc/
- https://www.entrypointsecurity.net/intercom-systems
- https://jacobintercom.com/akuvox-r29/
- https://www.entrypointsecurity.net/resources/best-intercom-systems-nyc-apartment-buildings

## Brooklyn, Brooklyn — /akuvox-intercom-brooklyn (factory research, 2026-12-03)

- Akuvox documents a residential deployment on Brighton Beach Avenue consisting of **eight buildings with more than 60 apartments per building**. The project used an Akuvox R29 entrance door phone, IT83 indoor monitors in apartments, and the SmartPlus mobile app for two-way communication and remote visitor entry — https://www.akuvox.com/successStoriesDisp?aid=7

- The Brighton Beach project indicates that Akuvox can serve large, multi-building residential properties where residents need both in-unit answering stations and smartphone-based remote door release — https://www.akuvox.com/successStoriesDisp?aid=7

- Brooklyn-area providers market Akuvox work for **multi-tenant buildings, brownstones, offices, commercial properties, homes, apartment buildings, and storefronts** — https://techsonduty.net/akuvox-intercom-installation-brooklyn/

- A Brooklyn service listing describes work involving video door phones, indoor monitors, smartphone answering, and upgrades for single homes and multi-tenant apartment buildings — https://locksandcameras.com/services/video-intercom-systems/

- A Brooklyn-based supplier lists Akuvox two-wire and IP equipment, including R20A two-wire units, R25A and R20-series video door phones, indoor monitors, and keypad models. This supports a Brooklyn service angle around **reusing or replacing existing low-voltage wiring**, but the source does not establish that every existing building wire is compatible — https://blvs.com/akuvox/?page=14

- A Brooklyn supplier lists an Akuvox R20K video intercom with keypad, relevant to buildings that want visitor calling combined with keypad access — https://blvs.com/products/communications-and-data/intercoms/intercom/r20k-video-intercom-with-keypadv2-black/

- A local Brooklyn security supplier identifies its location as 6024 20th Avenue, Brooklyn, NY 11204, and offers Akuvox intercom and access-control products — https://securitysystemdepot.com/pages/akuvox-intercom-access-control-solutions-cloud-solutions-security-system-depot-inc

- A New York installer lists Brooklyn service for residential and commercial Akuvox systems and gives a small-building installed estimate of **$3,000–$5,500**; it separately estimates **$300–$500 per unit**, plus entrance-panel and network work, for buildings with monitors in every unit. These are one contractor’s estimates, not an official Brooklyn price schedule — https://www.imperasecurity.com/akuvox-installer-nyc

- Another Brooklyn service page says its pricing is determined after an on-site assessment and lists a **$250 service call** for diagnosing an existing Akuvox system. It also publishes ranges of **$600–$1,800** for a single- or two-family brownstone and **$1,200–$4,500** for a 4-to-20-unit walk-up. These are advertised contractor prices and were not independently verified — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-brooklyn

- A New York Akuvox service page lists larger-project variables including unit count, wiring, access control, commercial entrance hardware, and elevator-access wiring. The listed figures are contractor estimates rather than city-mandated costs — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc

- A Brooklyn contractor markets Akuvox R29 installation and setup for residential and commercial buildings and lists a Brooklyn address at 209 Avenue F, Brooklyn, NY 11218 — https://jacobintercom.com/akuvox-r29/

- A Brooklyn-based low-voltage supplier lists Akuvox equipment at 3044 Nostrand Avenue, Brooklyn, NY 11229, including two-wire and IP products. This is relevant to local parts availability, but the page does not establish installation availability or inventory beyond its listings — https://blvs.com/akuvox/?page=14

- A New York Akuvox installer lists a Brooklyn address at 2892 Gerritsen Avenue, Brooklyn, NY 11229 — https://www.4wires.com/akuvox-intercom-installation/

- **HPD violations:** EMPTY.

- **NYC 311 complaints relevant specifically to Akuvox intercom in Brooklyn:** EMPTY.

- **NYC DOB permits relevant specifically to Akuvox intercom in Brooklyn:** EMPTY.

- **Landmarks Preservation Commission rules affecting Akuvox intercom work in Brooklyn:** EMPTY.

- **Local Brooklyn news reports about Akuvox intercom:** EMPTY.

- **Local Reddit discussions about Akuvox intercom in Brooklyn:** EMPTY.

- **Quora questions about Akuvox intercom in Brooklyn:** EMPTY.

- **Yelp complaints or praise about Akuvox or comparable intercom service in Brooklyn:** EMPTY.

- **Google People Also Ask results:** EMPTY.

- **Google People Also Search For / related searches:** EMPTY.

- **AnswerThePublic-style question results:** EMPTY.

- **Bing question results:** EMPTY.

- **DuckDuckGo question results:** EMPTY.

- The available results show contractor marketing pages and an official Akuvox case study, but they do not establish Brooklyn-specific code requirements, HPD/DOB/LPC interactions, complaint patterns, Reddit or Quora demand, or verified customer sentiment.

### Questions people ask — Akuvox Intercom in Brooklyn

- EMPTY

### AI Overview — Akuvox Intercom in Brooklyn

- EMPTY — no Google AI Overview result was available in the gathered search results for “akuvox intercom Brooklyn” or “akuvox intercom cost Brooklyn.”

Sources:
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-brooklyn
- https://www.akuvox.com/successStoriesDisp?aid=7
- https://jacobintercom.com/akuvox-r29/
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc
- https://locksandcameras.com/services/video-intercom-systems/
- https://securitysystemdepot.com/pages/akuvox-intercom-access-control-solutions-cloud-solutions-security-system-depot-inc
- https://securitysystemdepot.com/collections/akuvox-two-wire-ip-video-intercom
- https://techsonduty.net/akuvox-intercom-installation-brooklyn/
- https://www.4wires.com/akuvox-intercom-installation/
- https://blvs.com/akuvox/?page=14
- https://www.imperasecurity.com/akuvox-installer-nyc
- https://blvs.com/products/communications-and-data/intercoms/intercom/r20k-video-intercom-with-keypadv2-black/
- https://au.akuvox.com/successStoriesDisp?aid=7
- https://www.abstractenterprisessecuritysystems.com/akuvox-vs-butterflymx
- https://securitysystemdepot.com/collections/akuvox

## NYC hub, NYC — /akuvox-intercom-nyc (factory research, 2026-12-03)

- NYC-based providers market Akuvox as an **IP/video intercom and access-control system** for apartment buildings, condos, co-ops, private homes, offices, and other commercial properties. Source: https://akuvoxnyc.com/services/akuvox-intercom-system-in-manhattan/
- Local installers describe service for **multi-tenant buildings, commercial spaces, mixed-use properties, offices, managed communities, schools, warehouses, retail stores, and financial institutions**. Sources: https://www.beelocksmith.com/intercoms-akuvox.html ; https://www.katsarsystems.com/services/akuvox-smart-intercom/ ; https://www.totalsecurityny.com/intercom-systems/acuvox-intercom-installations-nyc/ ; https://techsonduty.net/akuvox-intercom-systems-near-me/
- NYC providers advertise Akuvox work involving **equipment selection, system design, installation, configuration, access-control integration, repairs, programming, and troubleshooting**. Sources: https://akuvoxnyc.com/services/akuvox-intercom-system-in-manhattan/ ; https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc ; https://www.4wires.com/akuvox-intercom-installation/
- The systems are presented as suitable for **touchscreen lobby panels, mobile-app answering, SIP integration, video entry, key-fob access, facial recognition, and elevator-access integration**. Sources: https://senecasecurity.com/repair/intercoms/akuvox/ ; https://jacobintercom.com/akuvox-r29/ ; https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc
- A local installer says Akuvox appears especially in **newer NYC apartment construction and renovated buildings** seeking touchscreen lobby panels and app answering. Source: https://senecasecurity.com/repair/intercoms/akuvox/
- NYC service providers also position Akuvox for **older buildings being upgraded from legacy analog intercoms**; one provider says it handles both new IP installations and legacy analog systems, including the hardware, software, and intervening network. Source: https://www.212intercom.com/
- Advertised NYC work includes **wired, IP, PoE, and SIP intercom installations**, indicating that site conditions may involve reuse or replacement of existing risers, entrance wiring, network cabling, and power infrastructure. Source: https://www.abstractenterprisessecuritysystems.com/intercom-installation-nyc
- One NYC installer lists a **$250 starting service call** for Akuvox repair, programming, or troubleshooting and advertises a smart IP intercom starting price of **$950**; the same page lists broader non-Akuvox NYC ranges for residences, multi-unit buildings, commercial entrances, and elevator access. These are provider-published prices, not independently verified market rates. Source: https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc
- A provider describes service for **five boroughs**, including Manhattan, Brooklyn, Queens, the Bronx, and Staten Island. Source: https://www.beelocksmith.com/intercoms-akuvox.html
- The search results located no verified NYC-specific HPD violation dataset entry, 311 complaint record, DOB permit record, or LPC rule specifically naming Akuvox intercom. **EMPTY**.
- The search results located no verified local-news report specifically about Akuvox intercom in NYC hub. **EMPTY**.
- The search results located no verified Reddit thread, Quora question, or Yelp review specifically discussing Akuvox intercom installation or repair in NYC hub. **EMPTY**.
- “NYC hub” was not identified in the search results as a defined NYC neighborhood, district, building, or service area. **EMPTY**.
- No verified evidence was found in the gathered results establishing which specific NYC businesses or blocks have Akuvox systems. **EMPTY**.
- No verified evidence was found in the gathered results establishing LPC approval requirements specifically for Akuvox hardware. **EMPTY**.
- No verified evidence was found in the gathered results establishing DOB permit requirements specifically for an Akuvox intercom installation. **EMPTY**.

### Questions people ask — Akuvox Intercom in NYC hub

- EMPTY — PAA — no Google People Also Ask results were available in the gathered search output.
- EMPTY — PASF — no Google People Also Search For results were available in the gathered search output.
- EMPTY — AnswerThePublic — no AnswerThePublic-style results were available in the gathered search output.
- EMPTY — Bing — no Bing question results were available in the gathered search output.
- EMPTY — DuckDuckGo — no DuckDuckGo question results were available in the gathered search output.
- EMPTY — Reddit — no Reddit question results were available in the gathered search output.
- EMPTY — Quora — no Quora question results were available in the gathered search output.
- EMPTY — Yelp — no Yelp complaint or praise results were available in the gathered search output.
- “Does Akuvox NYC install intercom systems in Manhattan?” — provider FAQ, not PAA/PASF/Reddit/Quora/Yelp — https://akuvoxnyc.com/services/akuvox-intercom-system-in-manhattan/
- “How much does Akuvox intercom installation cost in NYC?” — provider page — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc
- “What buildings can use Akuvox intercom in NYC?” — inferred from provider service descriptions; not a verbatim user question — https://akuvoxnyc.com/services/akuvox-intercom-system-in-manhattan/
- “Can Akuvox integrate with access control equipment?” — provider service description; not a verified search-engine question — https://akuvoxnyc.com/services/akuvox-intercom-system-in-manhattan/
- “Can an existing legacy analog intercom be replaced or integrated with Akuvox?” — provider service description; not a verified search-engine question — https://www.212intercom.com/
- “Does Akuvox support mobile-app answering?” — provider description; not a verified search-engine question — https://senecasecurity.com/repair/intercoms/akuvox/
- “Does Akuvox support elevator access control?” — provider pricing/service description; not a verified search-engine question — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc
- “Is Akuvox suitable for apartment buildings and commercial properties?” — provider service description; not a verified search-engine question — https://www.beelocksmith.com/intercoms-akuvox.html

### AI Overview — Akuvox Intercom in NYC hub

- EMPTY — no Google AI Overview output or cited AI Overview source was available in the gathered search results.
- EMPTY — no Google AI Overview output or cited AI Overview source was available for “akuvox intercom cost NYC.”

Sources:
- https://www.212intercom.com/
- https://akuvoxnyc.com/
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc
- https://jacobintercom.com/akuvox-r29/
- https://beelocksmith.com/intercoms-akuvox.html
- https://akuvoxnyc.com/services/akuvox-intercom-system-in-manhattan/
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-nyc
- https://techsonduty.net/akuvox-intercom-systems-near-me/
- https://www.katsarsystems.com/services/akuvox-smart-intercom/
- https://techsonduty.net/akuvox-intercom-installation-nyc/
- https://senecasecurity.com/repair/intercoms/akuvox/
- https://www.totalsecurityny.com/intercom-systems/acuvox-intercom-installations-nyc/
- https://www.4wires.com/akuvox-intercom-installation/
- https://www.imperasecurity.com/akuvox-installer-nyc
- https://techsonduty.net/akuvox-intercom-installation-brooklyn/

## Bronx, Bronx — /akuvox-intercom-bronx (factory research, 2026-12-03)

- A Bronx-targeted Akuvox service page claims service for existing systems, new installations, building-wide replacements, and repairs. It lists a Bronx address at 460 E Fordham Rd and says existing-system service calls start at $250; verify independently before publication because this is contractor-published pricing, not an official municipal or manufacturer rate. — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-bronx
- The same page claims installation ranges of $1,200–$4,500 or more for 5–20-unit buildings, with larger buildings quoted after an on-site assessment. — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-bronx
- The contractor describes a three-unit Bronx installation using a Wi‑Fi Akuvox intercom where running new cable to every apartment was considered impractical. This supports a page angle around retrofit conditions and limited cable pathways, but it is an anecdotal contractor claim rather than independently verified field data. — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-bronx
- A New York-area locksmith company states that it installs and services Akuvox IP video intercoms for multi-tenant buildings and commercial spaces and serves the Bronx. — https://beelocksmith.com/intercoms-akuvox.html
- A separate Bronx intercom-repair page claims service coverage for legacy and current systems in Grand Concourse pre-war buildings, Co-op City, Parkchester, Riverdale, Fieldston, Mott Haven, City Island, Pelham Bay, and Wakefield. The page specifically lists Akuvox among the brands serviced, but the claims are not independently verified. — https://www.abstractenterprisessecuritysystems.com/intercom-repair-bronx
- The contractor describes a mix of IP smart systems in newer Mott Haven construction and legacy Lee Dan, M&S, and other systems in older walk-ups. This suggests that an Akuvox retrofit page should address coexistence with old intercom wiring and phased replacement rather than assume uniform modern cabling. — https://www.abstractenterprisessecuritysystems.com/intercom-repair-bronx
- The contractor-published repair page gives claimed price bands of $150–$300 for diagnostics, $250–$600 for a single apartment station, $1,200–$3,500 for lobby-panel work, $4,500–$15,000 for a small-building retrofit, and $25,000 or more for a luxury IP system. These are marketing estimates, not verified Bronx market averages. — https://www.abstractenterprisessecuritysystems.com/intercom-repair-bronx
- Akuvox product pages found in the search results identify Bronx availability for several device types, including the X915K, E18C, C319A, X933W, R29C, R20K-2, and S563W. The results describe combinations of touchscreen answering panels, IP door stations, RFID, QR codes, facial recognition, Wi‑Fi, Bluetooth, and SIP intercom functionality. — https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-ip-touchscreen-smart-door-intercom-with-face-recognition-x915k
- The E18C product page describes an IP access-control unit combined with a SIP intercom. — https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-ip-access-control-unit-sip-intercom-face-rec-bt-rfid-qr-code-e18c
- The search results did not provide verified Bronx-specific HPD violation records, 311 complaint records, DOB permit records, or LPC determinations tied to Akuvox intercom installations. **EMPTY**
- The search results did not provide verified local news coverage specifically about Akuvox intercoms in the Bronx. **EMPTY**
- The search results did not provide verified Reddit discussions specifically asking about Akuvox intercoms in the Bronx. **EMPTY**
- The search results did not provide verified Quora questions specifically about Akuvox intercoms in the Bronx. **EMPTY**
- The search results did not provide verified Yelp complaints or praise specifically concerning Akuvox intercom service in the Bronx. **EMPTY**
- No authoritative source in the gathered results established Bronx-specific LPC rules, DOB filing requirements, or HPD enforcement guidance for Akuvox equipment. **EMPTY**

### Questions people ask — Akuvox Intercom in Bronx

- **EMPTY** — no verified Google People Also Ask question was returned in the gathered results — **EMPTY**
- **EMPTY** — no verified Google People Also Search For or related-search question was returned in the gathered results — **EMPTY**
- **EMPTY** — no verified AnswerThePublic-style question fan-out was returned in the gathered results — **EMPTY**
- **EMPTY** — no verified Bing question result was returned in the gathered results — **EMPTY**
- **EMPTY** — no verified DuckDuckGo question result was returned in the gathered results — **EMPTY**
- **EMPTY** — no verified Reddit question was returned in the gathered results — **EMPTY**
- **EMPTY** — no verified Quora question was returned in the gathered results — **EMPTY**
- **EMPTY** — no verified Yelp question, complaint, or praise was returned in the gathered results — **EMPTY**

### AI Overview — Akuvox Intercom in Bronx

- **EMPTY** — no Google AI Overview result or cited-source claim was captured in the gathered results.
- **EMPTY** — no Google AI Overview result for “akuvox intercom cost Bronx” or cited-source claim was captured in the gathered results.

Sources:
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-bronx
- https://beelocksmith.com/intercoms-akuvox.html
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-spuyten-duyvil-bronx-ny
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-manhattan
- https://techsonduty.net/akuvox-intercom-systems-near-me/
- https://www.abstractenterprisessecuritysystems.com/intercom-repair-bronx
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-ip-touchscreen-smart-door-intercom-with-face-recognition-x915k
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-ip-access-control-unit-sip-intercom-face-rec-bt-rfid-qr-code-e18c
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-queens
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-10-ip-indoor-touchscreen-intercom-answering-panel-camera-wifi-bt-android-c319a
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-7-inch-touchscreen-door-intercom-answering-panel-wifi-bt-x933w
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-ip-touchscreen-door-intercom-qr-code-card-and-facial-recognition-r29c
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-2-wire-compact-ip-door-intercom-unit-keypad-video-rfid-r20k-2
- https://www.abstractenterprisessecuritysystems.com/equipment/akuvox-8-ip-indoor-touchscreen-answering-panel-wifi-bt-s563w

## Queens, Queens — /akuvox-intercom-queens (factory research, 2026-12-03)

- Search results identify **garden complexes, co-ops, landlords, two-family homes, walk-ups, elevator buildings, storefronts, apartment buildings, and commercial properties** as Queens contexts where Akuvox installation, replacement, or repair is marketed. The available pages describe replacing worn buzzer panels, aging audio systems, and subscription-based entry systems with Akuvox door stations, card/QR readers, and apartment monitors — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-queens
- A Queens retrofit may require planning network cable paths through existing chases, particularly where lobby ceilings have already been finished and reopening them would be undesirable — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-queens
- One local-service page states that Queens work can involve **door stations, indoor monitors, access control, card readers, QR readers, programming, repair, and diagnosis** — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-queens
- A Queens installation provider describes the local housing challenge as ranging from **older walk-ups to new developments**, with Akuvox used for outdated-intercom upgrades and new smart-access installations — https://techsonduty.net/akuvox-intercom-installation-queens-ny/
- An NYC installer advertises Akuvox service for **multi-tenant buildings and commercial spaces** throughout Queens and the wider New York metropolitan area — https://beelocksmith.com/intercoms-akuvox.html
- A New York intercom contractor lists **houses, walk-ups, elevator buildings, and storefronts** as property types for Akuvox installations and says Akuvox is generally suited to larger buildings needing advanced access management — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc
- A Queens intercom-service page lists Akuvox alongside Aiphone, Comelit, 2N, ButterflyMX, DoorBird, Siedle, Urmet, and Fermax, and says older Nutone and M&S Systems may also be encountered during repair work — https://www.abstractenterprisessecuritysystems.com/intercom-installation-queens-new-york
- The available Queens pages describe both **local installation/configuration** and optional **cloud-based communication and access control**, but they do not establish which specific Queens buildings currently use Akuvox — https://techsonduty.net/akuvox-intercom-installation-queens-ny/ — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc
- An Akuvox resource page provides manufacturer installation documents and installation videos; no Queens-specific wiring rule is stated in the available search result — https://www.akuvoxsmartplus.com/resources/installer/
- A New York dealer describes Akuvox as a solution for residential and commercial properties but the available result does not provide Queens-specific project details, permits, complaints, or building case studies — https://www.4wires.com/akuvox-intercom-installation/
- A Queens retail-location result lists stock for an Akuvox S532 intercom with display, PIN pad, and reader, but the result does not verify installation at a Queens property or identify the exact store address — https://blvs.com/intercom-with-display-pinpad-and-reader-s532/
- **HPD violations:** EMPTY.
- **311 complaints:** EMPTY.
- **DOB permits:** EMPTY.
- **LPC rules or landmark-related Akuvox requirements:** EMPTY.
- **Queens local news about Akuvox intercom:** EMPTY.
- **Queens Reddit discussions about Akuvox intercom:** EMPTY.
- **Quora questions about Akuvox intercom in Queens:** EMPTY.
- **Yelp complaints or praise about Akuvox or comparable intercom service near Queens:** EMPTY.
- **Specific Queens businesses or blocks where Akuvox matters:** EMPTY. The available pages mention general property categories but do not document verified business- or block-level installations.
- **Verified Queens-specific pricing:** EMPTY. One provider’s search result mentions a $250 service call, but that figure appears on a contractor marketing page and is not independently verified as a Queens market price — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-queens

### Questions people ask — Akuvox Intercom in Queens

- EMPTY — PAA — source URL unavailable
- EMPTY — PASF — source URL unavailable
- EMPTY — AnswerThePublic — source URL unavailable
- EMPTY — Bing — source URL unavailable
- EMPTY — DuckDuckGo — source URL unavailable
- EMPTY — Reddit — source URL unavailable
- EMPTY — Quora — source URL unavailable
- EMPTY — Yelp — source URL unavailable
- EMPTY — who asks whether Akuvox can replace an old Queens apartment buzzer — inferred from service-page copy, not a recorded search question — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-queens
- EMPTY — what wiring is needed for an Akuvox retrofit in a Queens walk-up or elevator building — inferred from service-page copy, not a recorded search question — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-queens
- EMPTY — how much Akuvox installation costs in Queens — inferred from service-page pricing copy, not a recorded search question — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-queens
- EMPTY — whether Akuvox supports card, QR, PIN, or smartphone access in Queens buildings — inferred from service-page product descriptions, not a recorded search question — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-queens
- EMPTY — whether Akuvox is preferable to Aiphone or ButterflyMX for a Queens building — inferred from contractor comparison copy, not a recorded search question — https://www.abstractenterprisessecuritysystems.com/intercom-installation-queens-new-york
- EMPTY — whether an Akuvox system can use existing intercom wiring — no verified Queens-specific question or answer found
- EMPTY — whether a Queens co-op board needs approval for an Akuvox installation — no verified Queens-specific question or answer found
- EMPTY — whether DOB or LPC approval is needed for an Akuvox intercom — no verified Queens-specific question or answer found

### AI Overview — Akuvox Intercom in Queens

- EMPTY. No Google AI Overview result was available in the gathered material for “akuvox intercom Queens.”
- EMPTY. No Google AI Overview result was available in the gathered material for “akuvox intercom cost Queens.”
- EMPTY. No AI Overview-cited source claims were available to quote or fact-check.

Sources:
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-queens
- https://techsonduty.net/akuvox-intercom-installation-queens-ny/
- https://www.imperasecurity.com/akuvox-installer-nyc
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-nyc
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-queens-new-york
- https://techsonduty.net/akuvox-intercom-systems-near-me/
- https://beelocksmith.com/intercoms-akuvox.html
- https://techsonduty.net/akuvox-intercom-installation-nyc/
- https://securitycamerany.com/intercom-brands/akuvox/
- https://blvs.com/intercom-with-display-pinpad-and-reader-s532/
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-manhattan
- https://techsonduty.net/akuvox-intercom-installation-brooklyn/
- https://www.akuvoxsmartplus.com/resources/installer/
- https://www.4wires.com/akuvox-intercom-installation/
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-bronx


## Long Island hub, Long Island — /akuvox-intercom-long-island (max-daily research, 2026-12-05)

- NYS Multiple Dwelling Law §3: the chapter applies to all cities with a population of 325,000 or more; any other city, town or village may adopt it by local law or ordinance; every multiple dwelling must also conform with other applicable laws. Used: rules section (on Long Island the village/town code is what we check, not NYC HPD rules). — https://www.nysenate.gov/legislation/laws/MDW/3
- NYS MDL §50-a (intercom duty for class A dwellings with 8+ apartments built after Jan 1 1968) applies where the MDL applies; cited only as the NYC rule people read about online. — https://www.nysenate.gov/legislation/laws/MDW/50-A
- CoStar (Sep 27 2024): Bay Shore and Amityville lead Long Island in transit-oriented apartment development; Suffolk County's rental inventory near rail stations grows at double the rate of Nassau County; rail network gives access to employment nodes in Melville, New Hyde Park and Garden City. Used: building types / Suffolk section. — https://www.costar.com/article/1761919817/bay-shore-and-amityville-lead-long-island-new-york-in-transit-oriented-apartment-development
- Governor's office (Aug 27 2026): construction started on Perry & Main, a $38M, 53-unit transit-oriented affordable development at Perry Street and Main Street, village of Port Jefferson (town of Brookhaven), three stories, residential and commercial, one block from the Port Jefferson LIRR station; 33 one-bedroom and 20 two-bedroom apartments; six units for residents with mobility disabilities and two for residents with sensory disabilities; all-electric building; fitness room, community room. Used: new-construction section (example of the downtown buildings going up; we did not work on it). — https://governor.ny.gov/news/governor-hochul-announces-start-construction-38-million-53-unit-transit-oriented-affordable
- NYREJ (Dec 8 2015): Nassau IDA approved Mineola Metro's 266-unit apartment building at 199 2nd St, Mineola, with 27 affordable apartments, underground parking, ground-floor retail and a village green, near the Mineola LIRR station and NICE bus hub; Nassau IDA had assisted 1,350 new residential units over five years. Used: Nassau section (example of larger elevator rental buildings by the train). — https://nyrej.com/nassau-county-ida-approves-77-million-transit-oriented-project-mineola-metro-to-construct-266-unit-apartment-building
- Akuvox A08: "IP Access Control Terminal", compact profile, iF Design Award 2025 winner; HID reader module banner. Used: secondary doors / commercial. — https://www.akuvox.com/productsDisp?pid=92
- Akuvox knowledge base: E21A/E21V door phones can provide 12V power output for external relays. Used: gate/audio entrance section (model named only as existing). — https://knowledge.akuvox.com/docs/devices-supporting-12v-power-output
- Akuvox knowledge base llms.txt lists A08 Series Quick Guide and A08 administrator guide. — https://knowledge.akuvox.com/llms.txt
- Akuvox SmartPlus app: see and talk to visitors, open doors, monitor entrances, issue virtual keys. — https://www.akuvox.com/productsSoftwareForIntercom
- Akuvox models reused from silo research (confirmed on akuvox.com Nov 30 2026): X910 (single-button, high-end homes, dual cameras, NFC, package detection, IP66/IK08), R20K-2 / R20A-2 / C313W-2 / NS-2 / E12S-2 two-wire retrofit family, R29 family, S539, E18C, X912, X915, X933, S565, S567, EC33, A03S, A094, IP call without server on same network. — research/akuvox-intercom.md (silo-wide)
- Long Island local intercom installer pages say estimates depend on entrance count, answering stations, reusable wiring, cable access/condition/routes, network work, mounting and door release hardware. — https://770doorswindows.com/intercom-installation-long-island/
- Our own Suffolk door buzzer page describes estate-gate work: release at a road gate and the door, multiple stations, long cable runs, remote access. — https://www.abstractenterprisessecuritysystems.com/door-buzzer-installation-suffolk-county-ny
- PAA / Reddit / Quora / Yelp questions specific to Akuvox on Long Island: EMPTY (as in the Dec 3 factory research). FAQ built from the related questions in that research (cost drivers, existing wiring, two-wire, credentials, door release, apartment buildings, monitors, audio-only, who installs, brand comparison).


## Hudson Valley hub, Hudson Valley — /akuvox-intercom-hudson-valley (max-daily research, 2026-12-05)

- NY Multiple Dwelling Law §3(1): "This chapter shall apply to all cities with a population of three hundred twenty-five thousand or more" (other cities, towns and villages only if they adopt it) — so MDL §50-a's intercom rule is not automatic in Hudson Valley municipalities — https://www.nysenate.gov/legislation/laws/MDW/3 ; https://www.nyc.gov/assets/buildings/pdf/MultipleDwellingLaw.pdf
- NYC Local Law 63 of 2021 (tenant data privacy / smart access) is a New York City law enforced by HPD; it does not cover buildings in Westchester, Rockland, Orange, Putnam, Dutchess or Ulster — https://www.nyc.gov/site/hpd/services-and-information/tenant-data-privacy-law.page
- Akuvox R20K-2: "compact 2-Wire SIP video door phone with a numeric keypad. It is typically used in apartment and office building retrofitting"; IP65 and Wiegand icons; in-wall and on-wall rain covers listed as accessories; related 2-wire products R20A-2, E12S-2 (2-Wire Single-Button Door Phone), S562W-2 and C313W-2 (2-Wire SIP Indoor Monitors), NS-2 (2-Wire IP Network Switch), NC-2 (Ethernet to 2-Wire Adaptor), NX-2 (adaptor kit), S560-2 — https://www.akuvox.com/productsDisp?pid=77 (Firecrawl 2026-12-05)
- Akuvox knowledge base: "IP calls work when the devices are on the same network" (direct IP call, no server) — https://knowledge.akuvox.com/docs/call-configuration
- SmartPlus: app lets tenants "see and talk to visitors, open doors, monitor building entrances and issue virtual keys from their smartphones" — https://www.akuvoxsmartplus.com/ ; property manager web portal free, app requires a monthly fee (pricing from Akuvox sales) — https://knowledge.akuvox.com/docs/akuvox-smartplus-property-manager-guide-community (from silo research 2026-11-30)
- NYSED Facilities Planning: electromagnetic locking devices "are not appropriate for school buildings"; districts must deactivate them whenever the building is occupied; "an electrically operated strike system, with panic bars to assure proven exiting performance, meets the exiting provisions of both codes and allows controlled entry" — https://www.nysed.gov/facilities-planning/building-access-control-devices-electromagnetic-locking-devices
- IBC-based code text: electromagnetically locked egress doors permitted in Group A, B, E, M, R-1, R-2 only with hardware incorporating a built-in switch etc.; sensor release of electrically locked egress doors (NYC code text mirrors model code) — https://codelibrary.amlegal.com/codes/newyorkcity/latest/NYCadmin/0-0-0-173513 ; Town of Brighton NY handout: loss of power to the lock shall automatically unlock the doors — https://www.brightonny.gov/DocumentCenter/View/4580/Means-of-Egress-EXIT-Hardware-Requirements
- Westchester housing: medium multifamily developments (20–49 units) concentrated in New Rochelle and Yonkers — https://planning.westchestercountyny.gov/images/archive/stories/cdbg/conplan2428.pdf
- HUD/CHAS table in New Rochelle affordable housing report: renter households Westchester County 133,875 / Yonkers 21,550 / White Plains 7,830 / Mount Vernon 5,335 (first column of a cost-burden table; used only as context, not quoted as totals) — https://www.newrochelleny.gov/DocumentCenter/View/9834/Affordable-Housing-Report-New-Rochelle-62618-FINAL
- Kingston Housing Authority: $112M, 238-unit redevelopment; Phase I completed 2025 rehabilitated 120 apartments at Leonard & Vera Van Dyke Apartments; Phase II broke ground 2026 — https://www.governor.ny.gov/news/governor-hochul-announces-start-construction-112-million-kingston-housing-authority ; https://newyorkyimby.com/2026/08/phase-two-of-kingston-housing-authority-redevelopment-breaks-ground-in-kingston-ulster-county.html
- Newburgh IDA 2025 year in review: $188 million private investment, 282 new residential housing units in IDA-assisted projects — https://www.cityofnewburgh-ny.gov/DocumentCenter/View/5383/2026-01-22-PRESS-RELEASE---NEWBURGH-IDA-RELEASES-2025-PROJECT-YEAR-IN-REVIEW---A-NEW-ERA-OF-GROWTH-FOR-NEWBURGH
- HCR: more than 9,000 affordable homes created or preserved in the Hudson Valley under Hochul, incl. 1,000+ in Dutchess; $147M affordable development starting construction in Poughkeepsie — https://hcr.ny.gov/news/governor-hochul-announces-construction-starting-147-million-affordable-development
- HCR 2025 9% RFP awards: Ridgeview Apartments, Town of Crawford (Orange County), 42 units — https://hcr.ny.gov/multifamily-finance-2025-9-rfp-project-awards
- Own-site prices (intercom-installation-hudson-valley-ny, read 2026-12-05): residential $500–$2,500; multi-unit building $1,200–$5,000; commercial / IP system $2,500–$8,000+; $250 book & pay service call (parts and labor quoted after inspection). START_PRICES akuvox-intercom = $250.

## Westchester, Westchester — /akuvox-intercom-westchester-county (factory research, 2026-12-09)

- Sadore Lane Gardens in Yonkers is described as the largest co-op in Westchester: 778 units in five buildings, no doormen. Shareholders reported intercom glitches; the intercom company opened the panel and found an unauthorized Amazon Key for Business box wired inside; a similar box turned up at 270 North Broadway, Yonkers (same managing agent). Service agreements had been signed "by somebody with no authority to sign such a contract" (David Amster, Prime Locations). Published Feb 17 2022 — https://www.habitatmag.com/Publication-Content/Building-Operations/2022/2022-February/Westchester-s-Biggest-Co-op-Tackles-a-Security-Breach
- Habitat (Feb 26 2024): State Multiple Dwelling Law — buildings built/converted after 1968 with 8+ units need a two-way voice intercom; courts have found failing to maintain an intercom breaches the warranty of habitability (state law). Article is about a Manhattan co-op; Westchester not mentioned — https://habitatmag.com/Publication-Content/Building-Operations/2024/February-2024/A-Working-Intercom-Isn-t-an-Amenity.-It-s-Required-by-Law
- Westchester County consumer protection page lists 42 local building departments (Mamaroneck Town and Village separate; Ossining Town/Village one entry); permits are handled locally, page does not say so directly — https://consumer.westchestercountyny.gov/local-building-dept-contacts
- Akuvox E16 / E16C: 5" IPS 1280x720, 2 MP WDR camera, visible-light face recognition with anti-spoofing (photo/video), 20,000 faces, 13.56 MHz + NFC, Bluetooth, PoE 802.3af or 12 V DC, IP65, wall-mounted — https://au.akuvox.com/productsDispParameter?pid=39
- Akuvox R20B: compact SIP video door phone for villas, houses and apartment buildings, up to 5 call buttons with name plate, 2 MP camera with automatic lighting, 110° horizontal view, 13.56 MHz & 125 kHz card reader, PoE 802.3af or 12 V DC, IP65, flush or wall mount, "certified for outdoor usage" — https://au.akuvox.com/productsDispParameter?pid=35
- Akuvox C313 (C313S specs): 7" capacitive touchscreen 800x480, Wi-Fi 802.11 b/g/n 2.4 GHz, PoE 802.3af or 12 V DC, wall or desktop, US or EU wall box, 1 relay out, 8 I/O, RS485 — https://au.akuvox.com/productsDispParameter?pid=20
- Akuvox S562: 7" Linux SIP indoor monitor (S562W Wi-Fi; S562W-2 two-wire listed on akuvox.com per silo research) — third-party listing https://www.alloys.com.au/security-and-automation/intercom-systems/ip-audio-and-video/7-SIP-INDOOR-MONITOR(LINUX-VERSION)-AK-S562 ; akuvox.com 2-wire family per silo research above
- Akuvox X912 and R20A-2: confirmed in silo research above (pid=53; pid=56 / press release aid=18)
- Local news: News 12 Westchester coverage of Mount Vernon (Randy Daniels Towers) and White Plains buildings concerns elevators, not intercoms; no Westchester intercom-specific news story found — EMPTY for intercom news
- Reddit r/Westchester intercom threads: EMPTY (none found)

### Questions people ask — Akuvox Intercom in Westchester
- Can a large co-op tell what is wired inside its intercom panel, and who is allowed to add devices to it? (from the Sadore Lane Gardens story)
- Does a Westchester building have to have an intercom by law? (MDL 50-a / Habitat)
- Do I need a village or city building permit to replace an intercom panel in Westchester? (county building-department list)
- Can Akuvox use face recognition at a co-op entrance with no doorman?
- How many name buttons can a small Akuvox door station hold?
- Can an indoor monitor work on Wi-Fi instead of new cable?
- Can delivery drivers be let in without a stranger's box in the panel?
- Can one system cover several buildings in a garden co-op?
- Google PAA / AI Overview for "Akuvox intercom Westchester": EMPTY (not accessible in build env)

### AI Overview — Akuvox Intercom in Westchester
- EMPTY (no AI Overview text accessible in build env). Generic claims seen in vendor blogs (subscription required, NYC-only rules) are checked against sources above on the page.

## Rockland, Rockland — /akuvox-intercom-rockland-county (factory research, 2026-12-14)

- A Rockland County intercom installer advertises Akuvox touchscreen panel replacements and smartphone video calls and door release for tenants; the page does not establish that these are installed at a specific Rockland property — https://www.connectdirectinc.com/services/intercoms
- A local installer describes Akuvox as an IP intercom option for Rockland homes, apartments, and commercial properties, with SIP, PoE, cloud management, and smartphone access; its page lists residential pricing of $400–$1,800 for intercom installation generally, not a verified Akuvox-specific quote — https://www.abstractenterprisessecuritysystems.com/intercom-installation-rockland-county-new-york
- A Hudson Valley Akuvox page states a $250 service visit and site survey, with system pricing quoted after testing existing wiring; this is the provider’s stated pricing, not an independently verified Rockland market rate — https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-hudson-valley
- A Rockland intercom-repair page identifies possible field conditions including apartment lobby panels and wire pairs, co-op common-area approval, estate gates, and smartphone-app pairing; these are service-provider descriptions, not independently documented local installations — https://www.abstractenterprisessecuritysystems.com/intercom-repair-rockland
- A Rockland elevator-access page says Akuvox intercom/keypad readers may be used where apartment buildings want lobby entry to release elevator floors; no specific building or installation is identified — https://www.abstractenterprisessecuritysystems.com/elevator-access-control-installation-rockland-county
- Rockland County is outside New York City; a Rockland door-buzzer page explicitly says NYC HPD and 311 processes do not apply to Rockland addresses. No Rockland-specific HPD violations, NYC 311 complaints, DOB permits, or LPC rules were verified in the gathered results — https://www.abstractenterprisessecuritysystems.com/door-buzzer-repair-rockland-county
- Local news, Reddit discussions, Quora questions, Yelp reviews, and property-specific Akuvox wiring or AV reports: EMPTY — no verified results were gathered.
- Google PAA, PASF/related searches, AnswerThePublic-style results, Bing, DuckDuckGo, and other platform question results: EMPTY — no verified question results were gathered.

### Questions people ask — Akuvox Intercom in Rockland

- EMPTY — no real questions from PAA, PASF, AnswerThePublic, Bing, DuckDuckGo, Reddit, Quora, Yelp, X, YouTube, TikTok, Hacker News, or Polymarket were verified — source URL: EMPTY

### AI Overview — Akuvox Intercom in Rockland

- EMPTY — no Google AI Overview was verified for “akuvox intercom Rockland” or “akuvox intercom cost Rockland”; no AI Overview claims or cited sources were available.

Sources:
- https://www.abstractenterprisessecuritysystems.com/door-buzzer-repair-rockland-county
- https://www.connectdirectinc.com/services/intercoms
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-hudson-valley
- https://www.katsarsystems.com/services/akuvox-smart-intercom/
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-rockland-county-new-york
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-hudson-valley-ny
- https://www.abstractenterprisessecuritysystems.com/2n-intercom-rockland-county
- https://www.abstractenterprisessecuritysystems.com/door-buzzer-installation-rockland-county-ny
- https://www.abstractenterprisessecuritysystems.com/comelit-intercom-rockland-county
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-westchester-new-york
- https://www.abstractenterprisessecuritysystems.com/intercom-repair-rockland
- https://metropolitansecurity.us/akuvox-video-intercom-installer-nyc/
- https://www.abstractenterprisessecuritysystems.com/access-control-installation-hudson-valley
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-queens-ny
- https://www.abstractenterprisessecuritysystems.com/elevator-access-control-installation-rockland-county

## Suffolk, Suffolk — /akuvox-intercom-suffolk-county (factory research, 2026-12-21)

- A Suffolk County service page lists Akuvox among the intercom brands offered and describes Akuvox as an Android-based smart IP intercom with touchscreen, face recognition, QR-code access, SIP, PoE, and cloud management. These are the service provider’s claims, not independently verified product specifications: https://www.abstractenterprisessecuritysystems.com/intercom-installation-suffolk-county-new-york
- A Long Island installer says its Akuvox work covers offices, apartment buildings, and businesses, including equipment selection, wiring, installation, and cloud configuration. This is a provider description, not evidence of specific completed Suffolk projects: https://techsonduty.net/akuvox-intercom-installation-long-island/
- A Suffolk County access-control page describes intercom upgrades and retrofits for residential gates and apartment lobbies, and names Akuvox among the systems offered: https://www.abstractenterprisessecuritysystems.com/access-control-installation-suffolk-county
- A Suffolk County intercom page describes audio and video intercom installation for homes, apartment buildings, and offices. It does not establish that every listed building type has an Akuvox installation: https://770doorswindows.com/service-areas/suffolk/middle-island/
- A Long Island Akuvox service page says the provider handles installation and repair across Nassau and Suffolk, with a stated $250 service-call starting price; it says further work is quoted for the property. This is the provider’s published pricing, not an independent market estimate: https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-long-island
- A Suffolk intercom page publishes a $400–$1,800 range for a house or small building and a $1,200–$4,500+ range for a multi-unit system. The page does not establish that these are Akuvox-only prices: https://www.abstractenterprisessecuritysystems.com/intercom-installation-suffolk-county-new-york
- A Suffolk access-control page says mobile or remote entry depends on compatible phones and readers, network requirements, administrator ownership, and possible manufacturer subscriptions; it also flags credential management and intercom integration as planning considerations. These are general access-control considerations, not Akuvox-specific findings: https://770doorswindows.com/access-control-installation/
- EMPTY — no verified Suffolk-specific HPD violations, 311 complaints, DOB permits, or LPC rules bearing on Akuvox intercom were found in the gathered results.
- EMPTY — no verified local news reports, Reddit threads, Quora questions, or Yelp reviews about Akuvox intercom in Suffolk were found in the gathered results.
- EMPTY — no verified Suffolk businesses or blocks where Akuvox intercom is specifically installed were found in the gathered results.
- EMPTY — no Google, Bing, or DuckDuckGo question panels, related searches, or AnswerThePublic results were captured in the gathered results.

### Questions people ask — Akuvox Intercom in Suffolk

- EMPTY — no real PAA, PASF, AnswerThePublic, Bing, DuckDuckGo, Reddit, Quora, Yelp, X, YouTube, TikTok, Hacker News, or Polymarket questions were captured in the gathered results.

### AI Overview — Akuvox Intercom in Suffolk

- EMPTY — no Google AI Overview was captured for “akuvox intercom Suffolk” or “akuvox intercom cost Suffolk.”

Sources:
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-suffolk-county-new-york
- https://770doorswindows.com/service-areas/suffolk/middle-island/
- https://770doorswindows.com/access-control-installation/
- https://www.abstractenterprisessecuritysystems.com/access-control-installation-suffolk-county
- https://www.brookhillny.com/smart-home-automation-installation/intercoms
- https://techsonduty.net/intercom-system-long-island/
- https://techsonduty.net/akuvox-intercom-installation-long-island/
- https://www.abstractenterprisessecuritysystems.com/
- https://www.abstractenterprisessecuritysystems.com/apartment-intercom-system-nyc
- https://techsonduty.net/security-system-installation-services-long-island/
- https://www.abstractenterprisessecuritysystems.com/akuvox-intercom-long-island
- https://www.abstractenterprisessecuritysystems.com/intercom-installation-long-island-ny
- https://www.abstractenterprisessecuritysystems.com/property-management-security-suffolk-county
- https://www.4wires.com/
- https://www.uasecurity.com/
