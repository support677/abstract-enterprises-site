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

