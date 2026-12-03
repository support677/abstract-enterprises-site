# 2n-intercom — research log (max-daily, 2026-12-03)

## Silo-wide
- 2N product facts confirmed on 2n.com: see research/doorbird-vs-2n.md ("2N sources") plus the page sections below.

## New York City — /2n-intercom-nyc (max-daily research, 2026-12-03)

- HPD Housing Maintenance Code violations whose description mentions "INTERCOM", inspection dates Jan 1 – Dec 2, 2026: Bronx 1,883; Manhattan 1,293; Brooklyn 1,265; Queens 411; Staten Island 37 (total 4,889) — https://data.cityofnewyork.us/resource/wvxf-dwi5.json (SoQL query by boro, run 2026-12-03)
- Same query by class: Class A 827 (689 buildings), Class B 4,015 (2,511 buildings), Class C 47 (44 buildings) — https://data.cityofnewyork.us/resource/wvxf-dwi5.json (SoQL query by class, run 2026-12-03)
- NYC PLUTO tax lots by building-class family: A one-family 312,649 lots; B two-family 253,946 lots (507,890 res. units); C walk-up 134,489 lots (951,875 units); D elevator apartments 15,640 lots (1,419,334 units); R condo 11,469 lots (415,456 units); S mixed res/commercial 33,349 lots (85,221 units) — https://data.cityofnewyork.us/resource/64uk-42ks.json (SoQL query, run 2026-12-03)
- 2N IP Verso 2.0: modular (up to 20 modules), 1920x1440 camera, 125°x105°, WDR, PoE 802.3af or 12 V, switch output 30 V 1 A, BLE, secured RFID (Seos, iClass SE, DESFire), fingerprint module, Wiegand/OSDP, IP54 IK08, −40 to 60 °C — https://www.2n.com/en-US/products/intercoms/2n-ip-verso-2 (via research/doorbird-vs-2n.md)
- 2N IP Style: 10.1" touchscreen, directory up to 10,000 users, 2560x1920 camera, PoE+ 802.3at, IP65 IK08 — https://www.2n.com/en-US/products/intercoms/2n-ip-style (via research/doorbird-vs-2n.md)
- 2N IP One: 156°x116° camera, 0.3 lux, PoE 802.3af, IP66 IK08, grey/bronze/black — https://www.2n.com/en-US/products/intercoms/2n-ip-one (via research/doorbird-vs-2n.md)
- 2N IP Solo: one button, 128°x95° camera, PoE 802.3af, IP54 IK08 — https://www.2n.com/en-US/products/intercoms/2n-ip-solo (via research/doorbird-vs-2n.md)
- 2N IP Force: final order date June 30, 2026 (discontinued) — https://www.2n.com/en-US/products/discontinued/2n-ip-force (via research/doorbird-vs-2n.md)
- 2N indoor stations currently listed: Indoor View (7" touch display), Indoor Compact (4.3" display), Indoor Talk (audio, HD sound), IP Handset; desk stand available for reception desks; Indoor Touch 2.0 sales discontinued by end of December 2025 — https://www.2n.com/en-US/products/indoor-stations/ and https://www.2n.com/en-GB/newsroom/2n-indoor-touch-20-is-being-discontinued/
- 2N 2Wire converter: IP device on one unit, indoor station on the other, linked over existing analog wiring — https://www.2n.com/en-US/products/2n-2wire ; 2N IP One manual: 2Wire lets you reuse 2-wire cabling from an original doorbell or intercom — https://www.2n.com/en-US/manuals/43569/3_3/accessories/
- 2N Clip 2wire-IP: 4" IP indoor station connecting directly to existing legacy cabling; needs a 2N Clip 2wire-IP Switch per floor or per six stations — https://www.2n.com/en-US/products/indoor-stations/2n-clip-2wire-ip/ and https://www.2n.com/en-US/products/2n-clip-2wire-ip-switch
- 2N elevator systems: LiftIP 2.0 (VoIP emergency communicator for the cabin, LAN/RJ-45, 10–30 V DC or PoE 802.3af), Lift1, Lift8 (up to 8 shafts, up to 6 communication units per shaft), Sentrio (7" display, accessible emergency communicator), 2N Elevator Center (web interface) — https://www.2n.com/en-US/products/elevator-systems/ ; https://www.2n.com/en-GB/manuals/140927/3_2/product-description/ ; https://www.2n.com/en-US/products/elevator-systems/2n-lift8/ ; https://www.2n.com/en-US/products/elevator-systems/2n-sentrio-us/
- My2N app: video calling, WaveKey Bluetooth mobile access, guest QR/PIN with time limits, delivery PIN/QR, apartment admin role, call log with snapshot; phones iOS 17+/Android 10+; max 500 devices per installation; cloud calling to phones is subject to charges unless the free rules apply; buying an indoor station gives free intercom-to-app calls for the life of the station — https://www.2n.com/en-US/products/apps-and-software/my2n-app/
- My2N app on App Store: 4.7 from 3.1K ratings; reviews complain about missed calls on Apple Watch and a "License expired" lockout; Apple Watch door opening added in 2025 — https://apps.apple.com/us/app/my2n/id1188403431
- 2N My2N troubleshooting: device statuses (Registered / Ready / Not registered / Missing call settings / Credentials needed), subscription state, phonebooks, carriers blocking SIP, router SIP ALG and UPnP settings, firewall ports, minimum 640 kbps — https://wiki.2n.com/faqmy2n/en/my2n-mobile-video-troubleshooting-104867242.html
- 2N FAQ "Door lock does not open after dialing 00" exists (common lock-release question) — https://wiki.2n.com/faqint/en/door-lock-issue-in-2n-ip-intercom-door-lock-does-not-open-after-dialing-00-104862397.html
- 2N founded 1991 in Prague, first IP intercom 2008, part of Axis since 2016 — https://www.2n.com/en-US/about-2n (via research/doorbird-vs-2n.md)
- Axis case study, Waldo Lofts (82-unit, 12-story condo, Jersey City NJ): board chose 2N IP Verso partly for modular design (replace one damaged module); nine other doors with 2N access readers; app video is per-apartment subscription and system still works audio-only without it; managed in 2N Access Commander — https://www.axis.com/en-us/customer-story/2n-waldo-condo-access-control
- Reddit r/accesscontrol: installers recommend 2N with My2N for condo buildings; advice to make the building owner site admin — https://www.reddit.com/r/accesscontrol/comments/1ef792a/recommendations_for_a_new_intercom_system_for_a/ ; https://www.reddit.com/r/accesscontrol/comments/1uhzcou/2naxis_project/
- NYS Multiple Dwelling Law §50-a (intercom at self-locking door for class A multiple dwellings of 8+ units built/converted after 1/1/1968) and NYC Local Law 63 of 2021 (smart access tenant data) — as summarized in the live /akuvox-intercom-nyc page sources (NYS MDL §50-a; HPD Local Law 63 summary)

### Questions people ask — 2N Intercom in New York City
- What is a 2N intercom and who makes it? — PAA / Reddit r/networking ("2N (owned by Axis)") — https://www.reddit.com/r/networking/comments/grke5b/has_anybody_used_2n_owned_by_axis_cameraintercom/
- Does a 2N intercom need a monthly fee / subscription? — Reddit r/smarthome; Axis case study — https://www.reddit.com/r/smarthome/comments/b2hahb/is_there_a_smart_intercom_that_i_can_replace_this/
- Does 2N still work if the building stops paying for the app? — Axis Waldo Lofts case study — https://www.axis.com/en-us/customer-story/2n-waldo-condo-access-control
- Why does my My2N app say license expired / stop working? — App Store reviews — https://apps.apple.com/us/app/my2n/id1188403431
- Why does the My2N app not ring my phone or watch? — App Store reviews; 2N wiki — https://wiki.2n.com/faqmy2n/en/my2n-mobile-video-troubleshooting-104867242.html
- Why won't the door open from the 2N intercom? — 2N FAQ — https://wiki.2n.com/faqint/en/door-lock-issue-in-2n-ip-intercom-door-lock-does-not-open-after-dialing-00-104862397.html
- Can 2N use the old intercom wiring? — 2N 2Wire product page / keyword list — https://www.2n.com/en-US/products/2n-2wire
- Which 2N intercom is best for a condo / apartment building? — Reddit r/accesscontrol — https://www.reddit.com/r/accesscontrol/comments/1ef792a/recommendations_for_a_new_intercom_system_for_a/
- Who should be admin of a 2N system? — Reddit r/accesscontrol — https://www.reddit.com/r/accesscontrol/comments/1uhzcou/2naxis_project/
- Is the IP Verso call button set up to ring the right user? — Reddit r/accesscontrol — https://www.reddit.com/r/accesscontrol/comments/1u9opj7/2n_ip_verso_question/
- Do 2N elevator intercoms replace the elevator emergency phone? — 2N elevator systems page / keyword list — https://www.2n.com/en-US/products/elevator-systems/
- Is 2N worth it for a small building? / 2N pros and cons — ButterflyMX 2N review (competitor) — https://butterflymx.com/blog/2n-intercom-review
- What happens to Indoor Touch 2.0 / IP Force units now that they are discontinued? — 2N newsroom — https://www.2n.com/en-GB/newsroom/2n-indoor-touch-20-is-being-discontinued/

## Manhattan — /2n-intercom-manhattan (max-daily research, 2026-12-03)

### NYC Open Data — HPD Housing Maintenance Code Violations (dataset wvxf-dwi5), queried December 3, 2026 via the Socrata API (filter: novdescription contains "INTERCOM", inspectiondate on or after 2026-01-01; latest inspection date in the set December 2, 2026)
- Manhattan: 1,298 intercom violations in 2026, at 708 distinct buildings — https://data.cityofnewyork.us/resource/wvxf-dwi5.json (query by boro)
- Citywide comparison same query: Bronx 1,892 (1,121 buildings), Manhattan 1,298 (708), Brooklyn 1,271 (824), Queens 412 (254), Staten Island 39 (20). Manhattan is second-highest. — same source
- Manhattan by class: Class B 996 (732 open, 264 closed); Class A 299 (217 open, 82 closed); Class C 3 (all closed). — same source
- Manhattan: 40 buildings with five or more 2026 intercom violations; highest single building 19; next 15, 15, 13, 12. — same source
- Manhattan by community district (violations / buildings): CD10 Central Harlem 331/169; CD12 Washington Heights–Inwood 315/170; CD9 Morningside Heights–Hamilton Heights 234/116; CD11 East Harlem 196/100; CD7 Upper West Side 56/37; CD8 Upper East Side 50/32; CD2 29/19; CD3 28/25; CD4 26/19; CD6 13/12; CD5 8/4; CD1 7/4. CDs 9–12 (northern Manhattan) = 1,076 of 1,298 (83%). — same source
- Order 501 accounts for 1,286 of the 1,298 Manhattan records; wording: "§ 27-2005 HMC: PROPERLY REPAIR OR REPLACE THE BROKEN OR DEFECTIVE INTERCOM SYSTEM FROM BUILDING FRONT TO RECEIVING PANEL ... LOCATED AT APT 2J, 2nd STORY ..." (written apartment by apartment) — same source

### NYC Department of City Planning PLUTO (dataset 64uk-42ks, version 26v3), queried December 3, 2026
- Manhattan tax lots with 5+ residential units: 22,679 lots holding 938,050 apartments — https://data.cityofnewyork.us/resource/64uk-42ks.json
- Of those with a recorded year built: 19,019 lots built before 1940 (456,187 apartments); 1,552 lots built 1940–1979 (273,835 apartments); 2,089 lots built 1980 or later (206,643 apartments). — same source
- 5,974 of the 22,679 lots are in a historic district or are an individual landmark (PLUTO histdist/landmark fields). — same source
- 1,834 lots have 100+ apartments; 1,963 lots have 15+ floors. — same source

### NYC Landmarks Preservation Commission — Permit Guidebook, Chapter 11 (Health & Safety)
- Staff can issue permits approving light fixtures and intercom panels if the installation meets the criteria — https://www.nyc.gov/assets/lpc/downloads/pdf/LPCPermitGuidebook_Chapter11_HealthSafety.pdf (p. 11.7)
- "Light fixtures and intercom panels, as well as doorbells, must be installed within or adjacent to a door opening." "An intercom can also be installed on a fence or wall in front of the entranceway." "A maximum of two light fixtures and one intercom panel can be installed per door opening." — same, p. 11.7
- Equipment "must be attached at mortar joints, plain masonry, wood, or metalwork" and "must not be attached through cast iron or on any decorative surfaces"; conduit must be concealed through plain masonry or cladding behind the installation — same, p. 11.6
- Security cameras: well spaced; on small buildings no more than two per 25 feet of street frontage — same, p. 11.7
- Applications filed through Portico; no permit for "Ordinary maintenance, repair, and retrofitting of health, safety, and utility equipment" — same, pp. 11.3–11.4

### Law and co-op context
- NY Multiple Dwelling Law §50-a(2): class A multiple dwellings erected or converted after January 1, 1968 with eight or more apartments must have an intercom at the automatic self-locking door, with voice communication to each apartment and release of the lock from the apartment; §50-a(3) older buildings only on majority tenant request/consent; §50-a(4) installed and maintained as the department prescribes — https://www.nysenate.gov/legislation/laws/MDW/50-A
- Habitat Magazine (Feb 26, 2024) reader Q&A: a 54-unit West Village co-op shareholder lost intercom service after a neighbor's renovation; attorneys say the co-op has a legal obligation to repair; courts have treated intercoms as an essential service — https://habitatmag.com/Publication-Content/Building-Operations/2024/February-2024/A-Working-Intercom-Isn-t-an-Amenity.-It-s-Required-by-Law
- NYC Comptroller, "Spotlight: New York City's Homeowner Housing Market" (Mar 12, 2024): 450,000 occupied co-op apartments and 318,000 condo apartments citywide, together 22% of occupied housing; one- and two-family homes almost exclusively outside Manhattan; 21% of Manhattan condo units owned by LLCs; HDFC co-ops largely prewar walk-ups; Village East Houses (Manhattan) is a Mitchell-Lama co-op — https://comptroller.nyc.gov/reports/spotlight-new-york-citys-homeowner-housing-market/
- Brick Underground (Nov 7, 2019): NYC intercom problems usually in connections, power supply or door strike; replacements quoted at about one day for five apartments, about two days for 100 units (third-party claim, not used as our promise) — https://www.brickunderground.com/improve/nyc-intercom-repair-guide-how-to-fix
- Axis customer story: "The Orchard," a 29-unit building in Lower Manhattan, 2N IP Verso with touchscreen tenant directory at the front door, remote doorman team, 2N Mobile Key — https://www.axis.com/en-us/case-study/helm-equities-2N

### 2N (2n.com) — confirmed December 3, 2026 (plus research/doorbird-vs-2n.md "2N sources")
- 2N IP Style: 10.1" 1280x800 touchscreen, on-screen numeric keypad, directory with office/residential modes for 10,000 users; camera up to 2560x1920, 138°x114°, forensic WDR, adaptive face zoom; bi-directional video (lets hearing-impaired visitors sign with a receptionist); WaveKey (15,000 openings, 100 phones, 98% under 1 s); Bluetooth 5.0 LE + RFID 125 kHz/13.56 MHz (secured version: Seos, iClass, DESFire EV2/EV3); PoE+ 802.3at or 12 V 4 A; 3 inputs, switch output 30 V 1 A, active output 12 V 600 mA; tamper switch; IP65 IK08; −30 to 60 °C; flush and surface mount boxes; 2N Retrofit Intercom Cover Plate Medium/Large; Wiegand and OSDP modules; plugins for OnGuard, CCURE, Symmetry; Microsoft Teams licence; integration hub lists KONE (access control), Genetec, Milestone, Crestron, Siemens — https://www.2n.com/en-US/products/intercoms/2n-ip-style
- 2N IP Verso 2.0: modular (20 modules), 1920x1440 camera, PoE 802.3af or 12 V, Bluetooth, RFID, fingerprint module, IP54 IK08, −40..60 °C — https://www.2n.com/en-US/products/intercoms/2n-ip-verso-2 (via research/doorbird-vs-2n.md)
- 2N IP One, IP Solo specs — research/doorbird-vs-2n.md; 2N IP Force final order date June 30, 2026 — https://www.2n.com/en-US/products/discontinued/2n-ip-force
- 2N retrofit solutions page: IP Style or IP Verso 2.0 at the entrance, 2wire-IP adapter to the 2N Clip 2wire-IP switch over existing cabling; 2N Clip 2wire-IP replaces the old apartment wall panel; wireless option (IP Verso 2.0 with Milesight UR41 4G router; 2N Indoor View Wi-Fi panels; app as virtual panel); hybrid mix; cover plates for old panel holes; elevator integration with KONE; time-limited guest QR/PIN; deliveries; FAQ: 2N IP Style/IP Verso 2.0 + Clip 2wire-IP designed for blocks of 20–50 units — https://www.2n.com/en-US/solutions-for-retrofitting-apartment-buildings/
- 2N LiftIP 2.0: IP-based elevator emergency communicator using VoIP from the cab; COP flush versions with/without button, TOC units (with/without voice alarm station switch); PoE 802.3af or 10–30 V DC; full duplex; induction loop output; 2N 2Wire converter; voice alarm station set — https://www.2n.com/en-US/products/elevator-systems/2n-liftip-2/
- My2N free cloud calling conditions: first apartment free for up to 4 mobile devices on new sites; each qualifying indoor station (OS-based stations, Indoor Touch 2.0) carries a free apartment licence for the lifetime of the station; non-residential projects: cloud calling always paid (no prices used) — https://www.2n.com/en-AU/products/management-platforms/my2n-management-platform/complete-conditions-for-free-cloud-calling-from-an-intercom-to-a-smartphone-tablet/
- 2N IP intercom diagnostics FAQ topics (restart, audio test, network reachability, logs, SIP logging, diagnostics package, factory reset with backup, firmware 2.50 LTS vs 3.0 menus) — https://www.2n.com/en-GB/faqs/2n-ip-intercoms-diagnostics-and-troubleshooting-kA0Rn000000tu01KAA
- 2N founded 1991 Prague, part of Axis since 2016 — https://www.2n.com/en-US/about-2n (via research/doorbird-vs-2n.md)

### Questions people ask — 2N Intercom in Manhattan
- Can a 2N panel go on the front of a landmarked building, and does it need an LPC permit? — LPC permit guidebook topic; Habitat/Cooperator board articles — https://www.nyc.gov/assets/lpc/downloads/pdf/LPCPermitGuidebook_Chapter11_HealthSafety.pdf
- Can 2N replace an old analog or telephone entry system without replacing existing wiring? — 2N retrofit page FAQ — https://www.2n.com/en-US/solutions-for-retrofitting-apartment-buildings/
- What if there is no usable cabling in the building? — 2N retrofit page FAQ — same URL
- How long does installation take and will it disrupt residents? — 2N retrofit page FAQ; Brick Underground — same URL; https://www.brickunderground.com/improve/nyc-intercom-repair-guide-how-to-fix
- What can a shareholder do when the co-op's intercom stops working after a neighbor's renovation? — Habitat Magazine reader question — https://habitatmag.com/Publication-Content/Building-Operations/2024/February-2024/A-Working-Intercom-Isn-t-an-Amenity.-It-s-Required-by-Law
- Is a building required to have a working intercom? — Habitat; MDL §50-a; ButterflyMX "NYC intercom law" ranking page — https://www.nysenate.gov/legislation/laws/MDW/50-A ; https://butterflymx.com/blog/nyc-intercom-law/
- Does 2N have a monthly fee / do residents pay for app calls? — Google results for My2N pricing/licensing — https://www.2n.com/en-AU/products/management-platforms/my2n-management-platform/complete-conditions-for-free-cloud-calling-from-an-intercom-to-a-smartphone-tablet/
- Why is my 2N intercom / app not working? — Google results (2N diagnostics FAQ, scos.co.uk "2n not working" / "2n app not working") — https://scos.co.uk/troubleshooting/2n/2n-app-not-working/
- Multifamily intercom system recommendations for a small walk-up — Brownstoner forum thread — https://www.brownstoner.com/forum/general-discussion/multifamily-intercom-system-reccs
- Virtual doorman vs live doorman, package problem — StreetEasy Talk / Habitat — https://streeteasy.com/talk/discussion/26968-virtual-doorman-companies ; https://habitatmag.com/Archive2/391-September-2021/Package-Problem-Virtues-of-a-Virtual-Doorman
- Video intercom for a co-op lobby, what do boards approve? — StreetEasy Talk "video intercom" — https://streeteasy.com/talk/discussion/47104-video-intercom
- Can the intercom call or send the elevator / integrate with the lift? — 2N retrofit page (KONE, "call or send the lift from the app") — https://www.2n.com/en-US/solutions-for-retrofitting-apartment-buildings/

### Not confirmed / left out
- No Manhattan office address for us (GBP is Bronx) — not stated.
- No LPC rule specific to card readers/call boxes (guidebook does not mention them) — not stated.
- Elevator code compliance details — left to the elevator contractor; no code claim made.
- Reddit r/AskNYC / r/nyc threads specific to 2N in Manhattan: none found in search results.

## Brooklyn — /2n-intercom-brooklyn (max-daily research, 2026-12-03)

### HPD intercom violations (NYC Open Data, Housing Maintenance Code Violations, dataset wvxf-dwi5, queried Dec 3 2026; filter: novdescription contains "INTERCOM", inspectiondate on/after Jan 1 2026; latest inspection date in data Dec 2 2026)
- Brooklyn: 1,271 intercom violations in 824 distinct buildings — https://data.cityofnewyork.us/resource/wvxf-dwi5.json
- Citywide same query: Bronx 1,892 (1,121 bldgs), Manhattan 1,298 (708), Brooklyn 1,271 (824), Queens 412 (254), Staten Island 39 (20) — same URL
- Brooklyn by class: Class A 167, Class B 1,100, Class C 4 — same URL
- Brooklyn Class B status: 551 "NOV sent out", 180 dismissed, 105 closed, 100 "CIV14 mailed", 77 "not complied with", 27 "first no access to re-inspect" — same URL
- Top Brooklyn ZIPs: 11226 (160), 11212 (97), 11213 (88), 11233 (83), 11225 (81), 11207 (63), 11203 (61), 11221 (59), 11216 (55), 11230 (39) — same URL
- Violation wording: "§ 27-2005 HMC: PROPERLY REPAIR OR REPLACE THE BROKEN OR DEFECTIVE INTERCOM SYSTEM ..." incl. "INTERCOM BELL BUZZER SYSTEM FROM BUILDING ENTRANCE TO ... APT", "INTERCOM RETURN PANEL ... IN THE FOYER" — same URL

### Brooklyn building stock (MapPLUTO, dataset 64uk-42ks, borough BK, queried Dec 3 2026)
- Tax lots by class: two-family (B) 94,738; walk-up apartments (C) 63,045; one-family (A) 61,353; mixed residential with stores (S) 18,260; elevator apartments (D) 4,026 — https://data.cityofnewyork.us/resource/64uk-42ks.json
- Recorded year built before 1940: A 44,781; B 65,735; C 50,793; S 17,108; D 1,704 — same URL
- Year built 2000 or later: C 5,082; D 1,277; S 283 — same URL
- (PLUTO year-built values are partly estimates; stated as "recorded in PLUTO".)

### Law
- NY Multiple Dwelling Law §50-a: class A multiple dwellings erected/converted after Jan 1 1968 with 8+ apartments need an intercom at the self-locking main entrance door with voice communication to each apartment and lock release from the apartment; pre-1968 buildings must install on written majority tenant request/consent (start within 90 days, complete within six months) — https://www.nysenate.gov/legislation/laws/MDW/50-A
- Habitat: working intercom required by MDL and city HMC; attorney says co-op has legal obligation to repair or replace — https://habitatmag.com/Publication-Content/Building-Operations/2024/February-2024/A-Working-Intercom-Isn-t-an-Amenity.-It-s-Required-by-Law

### Landmarks
- Brooklyn Heights Historic District, designated Nov 23 1965, NYC's first historic district — https://hdc.org/?p=34123 ; https://www.dnainfo.com/new-york/20151123/brooklyn-heights/nycs-first-historic-district-named-50-years-ago-today
- LPC Permit Guidebook ch.11: staff can issue permits for intercom panels; intercoms/doorbells installed within or adjacent to the door opening, or on a fence/wall in front of entranceway; max one intercom panel per door opening; attach at mortar joints, plain masonry, wood or metalwork, not through cast iron or decorative surfaces; size/finish compatible, as small as possible; cameras max two per 25 ft frontage on small buildings — https://www.nyc.gov/assets/lpc/downloads/pdf/LPCPermitGuidebook_Chapter11_HealthSafety.pdf

### 2N (2n.com)
- 2N IP Solo: one button, models with and without camera, surface and flush versions, night vision on camera models, outdoor rated — https://www.2n.com/en-US/products/intercoms/2n-ip-solo
- 2N Clip 2wire-IP: 4.3" indoor station, powered over 2wire-IP 48 V DC, 3 capacitive buttons, recommended cabling one pair Cat3+ 24AWG, "always verify condition of the legacy cabling before use"; needs 2N Clip 2wire-IP Switch, one per floor or every six stations; free intercom-to-mobile app calls — https://www.2n.com/en-US/products/indoor-stations/2n-clip-2wire-ip/
- 2N 2Wire: converter pair that links an IP device and indoor station over existing analog two-wire cabling; PoE output — https://www.2n.com/en-US/products/2n-2wire ; https://www.2n.com/en-US/manuals/43569/3_3/accessories/
- Indoor stations compared by 2N: Indoor View (7" touch), Indoor Compact, Clip, Clip 2wire-IP, Indoor Talk — https://www.2n.com/en-US/products/indoor-stations/comparison-table
- 2N LiftIP 2.0 listed as an emergency communicator for elevators — https://www.2n.com/en-US/products/2n-2wire
- IP Verso 2.0 modular, IP One, IP Style, My2N app facts — from research/doorbird-vs-2n.md (2n.com sources listed there)

### Questions people ask — 2N Intercom in Brooklyn
- Can a video intercom reuse the old intercom wires in a brownstone, or does video need new wiring? — Brownstoner forum, "Multifamily Intercom System Reccs?" (Prospect Heights 4-family) — https://www.brownstoner.com/forum/general-discussion/multifamily-intercom-system-reccs
- Will a wireless/app intercom work without building-wide Wi-Fi? — same thread — same URL
- Do cloud intercoms carry monthly or yearly fees? — same thread — same URL
- Who in Brooklyn installs a new doorbell and intercom for a 3-family brownstone (with or without a door strike)? — Brownstoner forum "Door Bell for 3-Fam Brownstone" — https://www.brownstoner.com/forum/about-brooklyn/door-bell-for-3-fam-brownstone
- How do upper-floor apartments in a multi-family brownstone see and buzz in visitors? — Brownstoner forum "Video doorbell for upper levels of multi-fam brownstone?" (search result title) — https://www.brownstoner.com/forum/general-discussion/video-doorbell-for-upper-levels-of-multi-fam-brownstone
- What can a tenant do when the landlord won't fix the buzzer? — Brick Underground — https://www.brickunderground.com/blog/2014/12/broken_buzzers
- Is a co-op legally required to fix the intercom? — Habitat — URL above
- Does 2N work with existing wiring? / Does 2N need internet? / Does 2N have a monthly fee? — keywords/2n.md question phrases (Anwar's list) and 2n.com retrofit pages — https://www.2n.com/en-US/products/indoor-stations/2n-clip-2wire-ip/
- 2N intercom reviews / pros and cons — search results (swiftlane, butterflymx reviews of 2N) — https://swiftlane.com/blog/2n-intercom-review
- Do I need landmarks approval to put an intercom on a brownstone in a historic district? — derived from LPC guidebook — URL above

## Queens — /2n-intercom-queens (max-daily research, 2026-12-03)

### HPD intercom violations (NYC Open Data, HPD Housing Maintenance Code Violations, dataset wvxf-dwi5, queried 2026-12-03; filter: description contains INTERCOM, inspection date on/after 2026-01-01)
- Queens: 412 violations, 254 distinct buildings, inspection dates Jan 4 – Nov 30, 2026 — https://data.cityofnewyork.us/resource/wvxf-dwi5.json (count/count distinct buildingid query)
- Queens by class (query run minutes earlier, total 411): Class A 45, Class B 362, Class C 4 — same dataset, group by boro,class
- Same query by borough: Bronx 1,883; Manhattan 1,293; Brooklyn 1,265; Queens 411; Staten Island 37 (about 4,889 citywide) — same dataset
- Queens status: 288 Open, 123 Close — same dataset, group by violationstatus
- Queens top ZIPs: 11372 (66), 11367 (35), 11373 (28), 11691 (25), 11354 (24), 11435 (23), 11106 (20), 11102 (19), 11377 (18), 11104 (16), 11355 (13), 11368 (12), 11432 (12), 11385 (11), 11101 (9) — same dataset, group by zip
- Ten Queens buildings had 5+ intercom violations in 2026; highest 9 (three buildings: ZIPs 11373, 11372, 11354); five of the ten are in ZIP 11372 — same dataset, group by buildingid having n>=5
- Wording: "§ 27-2005 HMC: PROPERLY REPAIR OR REPLACE THE BROKEN OR DEFECTIVE INTERCOM SYSTEM FROM BUILDING ENTRANCE TO WEST WALL IN THE KITCHEN LOCATED AT APT 2R..." (Oct 2026, 11104); others name foyer / private hallway and apartment position — same dataset, sample rows Oct 2026

### Queens building stock (NYC PLUTO, dataset 64uk-42ks, queried 2026-12-03)
- 324,444 Queens tax lots; class A (one-family) 150,594 lots; class B (two-family) 96,359 lots — together about 76% of lots — https://data.cityofnewyork.us/resource/64uk-42ks.json
- Class C walk-ups 35,214 lots / 197,408 residential units; class D elevator buildings 2,320 lots / 250,593 units — same
- D4 elevator co-ops: 692 lots / 95,578 units; C6 walk-up co-ops: 317 lots / 23,760 units — same

### Jackson Heights / garden apartments
- Jackson Heights Historic District designated October 19, 1993; built primarily 1914–1939; "the nation's first and largest planned cooperative and garden apartment community"; "low-rise garden apartments and houses" — https://hdc.org/?p=32296
- Queensboro Corporation founded 1909 (Edward A. MacDougall); introduced cooperative ownership in 1919; coined "garden apartment"; Greystones (80th St between 35th & 37th Aves) completed 1918; Linden Court pairs of buildings around a shared landscaped garden, first development with parking; the Château's twelve buildings surround a large common garden; Château and Towers on 34th Ave sold as cooperatives with elevators — https://en.wikipedia.org/wiki/Queensboro_Corporation

### Long Island City
- Queens Plaza and Court Square sub-districts (37 blocks): approximately 10,100 housing units, 1.5M+ sq ft office, 600 hotel rooms developed or under construction; Jackson Ave has 3–4 story walk-ups plus 8–12 story new apartment buildings with ground-floor retail — https://www.nyc.gov/assets/planning/download/pdf/plans-studies/long-island-city-core/neighborhood-profile.pdf

### Languages / immigrant households
- Queens and Brooklyn have the city's largest foreign-born populations; Flushing–Murray Hill has the largest immigrant population of any neighborhood, followed by Elmhurst and Corona; Springfield Gardens and St. Albans named new immigrant hubs; nearly half of New Yorkers speak a language other than English at home (Mayor's Office / DCP "Newest New Yorkers", June 11, 2026) — https://www.nyc.gov/mayors-office/news/2026/06/-newest-new-yorkers--report-highlights-new-york-city-s-immigrant
- NYS Office for New Americans snapshot chart lists "Queens 48%" under regional English-speaking ability (ACS 2019–2023); measure ambiguous, NOT used on page — https://dos.ny.gov/snapshot-new-americans-communities-2025-new-york-city
- Census QuickFacts was in maintenance (503) on 2026-12-03; Census API requires a key — not used.

### 2N (2n.com, confirmed 2026-12-03)
- My2N app: video calling, guest QR/PIN with time limits, apartment admin role manages users in the apartment, delivery time-limited PIN/QR, call log with snapshot, WaveKey Bluetooth mobile access (four modes), call or send the lift from the app; requires iOS 17+/Android 10+; max 500 devices per installation, 5 devices per speed-dial button; cloud calling to phone is subject to charges; free intercom-to-mobile calls when an indoor station is bought — https://www.2n.com/en-US/products/apps-and-software/my2n-app/
- Indoor stations listed: 2N Indoor View (7" touch), 2N Indoor Compact (4.3"), 2N Clip, 2N Clip 2wire-IP ("retrofit-ready", works with legacy cabling), 2N Indoor Talk (audio, HD sound); Indoor Touch 2.0 now under discontinued; indoor stations flush, surface or desk; "Retrofit ready ... use existing cabling or go fully wireless"; units without a shared local network can be connected to the internet and registered on My2N — https://www.2n.com/en-US/products/indoor-stations/
- 2N Clip 2wire-IP: 4.3" colour display, 2wire-IP powered, works with legacy cabling — https://www.2n.com/en-US/products/indoor-stations/2n-clip-2wire-ip/
- 2N Indoor View available with Wi-Fi; no Ethernet cabling needed; 7" HD touchscreen — https://www.2n.com/en-AU/newsroom/2n indoor view now available with wifi connectivity/
- 2N IP Style: 10.1" 1280x800 touchscreen, directory 2 modes office/residential (10,000 users), on-screen keypad, BLE, RFID 125 kHz/13.56 MHz, PoE+ 802.3at, IP65 IK08, adaptive face zoom, surface or flush mount — https://www.2n.com/en-US/products/intercoms/2n-ip-style
- 2N retrofit solutions page: options from existing cabling to fully wireless, remote management, IP Verso 2.0 — https://www.2n.com/en-GB/solutions-for-retrofitting-apartment-buildings/
- IP Verso 2.0 (modular, up to 20 modules, PoE 802.3af, IP54 IK08, fingerprint/RFID/BLE), IP One, IP Solo (one button, PoE 802.3af, IP54 IK08), founded 1991 Prague, part of Axis since 2016 — from repo research/doorbird-vs-2n.md "2N sources"

### Questions people ask — 2N Intercom in Queens
- Can a co-op board bill shareholders for the in-unit intercom panel, or must it be an assessment, and who maintains it afterward? — Habitat Magazine Board Talk — https://habitatmag.com/Board-Talk/Co-op-Intercom-System-Upgrade
- Do residents need panels in the apartment, or can the app replace them? (mobile vs built-in panels split residents) — Habitat Magazine Board Talk — https://habitatmag.com/Board-Talk/Co-op-Intercom-System-Upgrade
- Recommendations for a multifamily intercom system / replacing a building intercom — Brownstoner forum — https://www.brownstoner.com/forum/general-discussion/multifamily-intercom-system-reccs
- Replacing buzzer intercom with video intercom and mobile app; can existing wiring be used? — Cooperator News / search results — https://cooperatornews.com/article/updating-buzzer-intercom-systems
- My2N app not ringing / Mobile Video troubleshooting — 2N support FAQ, search results — https://www.2n.com/nl-NL/faqs/Mobile-Video-troubleshooting-kA0Rn000000r5w2KAA
- Can 2N indoor stations work without one shared local network? — 2n.com indoor stations FAQ — https://www.2n.com/en-US/products/indoor-stations/
- Surface-mounted or flush-mounted indoor station? — 2n.com indoor stations FAQ — https://www.2n.com/en-US/products/indoor-stations/
- Is the My2N app free / when is a subscription needed? — 2n.com My2N app page — https://www.2n.com/en-US/products/apps-and-software/my2n-app/
- "2N intercom offline", "does 2N need internet", "can 2N use existing wiring", "2N multi-door installation", "2N intercom for gate", "2N intercom for co-op", "how long does 2N installation take" — keyword list (keywords/2n.md, Anwar + generated)
- HPD intercom violation on a building — what to do — NYC Open Data / HPD (Queens 2026 violations above)

## Bronx — /2n-intercom-bronx (max-daily research, 2026-12-03)

### HPD intercom violations (NYC Open Data, HPD Housing Maintenance Code Violations, dataset wvxf-dwi5, queried December 3, 2026; filter: violation description contains "INTERCOM", inspection date on or after Jan 1 2026)
- Bronx: 1,892 intercom-related violations in 2026, at 1,098 distinct tax lots (BBLs) — https://data.cityofnewyork.us/resource/wvxf-dwi5.json?$select=count(*),count(distinct%20bbl)&$where=boro='BRONX' AND upper(novdescription) like '%INTERCOM%' AND inspectiondate>='2026-01-01T00:00:00'
- By class and status (Bronx 2026): Class B 1,545 (1,103 open, 442 closed); Class A 311 (228 open, 83 closed); Class C 36 (23 open, 13 closed) — same dataset, grouped by class, violationstatus
- Borough comparison, same filter, grouped by borough in one query: Bronx 1,883, Manhattan 1,293, Brooklyn 1,265, Queens 411, Staten Island 37 (latest inspection date in the data Dec 1 2026). Note: the grouped query returned 1,883 for the Bronx vs 1,892 in the direct count run minutes apart; page uses 1,892 for Bronx totals and says "more than any other borough" — https://data.cityofnewyork.us/resource/wvxf-dwi5.json (group by boro)
- Order number 501 accounts for 1,838 of the Bronx records; the text cites "§ 27-2005 HMC: PROPERLY REPAIR OR REPLACE THE BROKEN OR DEFECTIVE BELL BUZZER/INTERCOM SYSTEM ... LOCATED AT APT 3G ..." i.e. written apartment by apartment — same dataset, group by ordernumber; sample novdescription rows Nov 2026
- 54 Bronx tax lots have five or more 2026 intercom violations; the highest has 23, next 20, then two with 16 — same dataset, group by bbl having count>=5

### Bronx building stock (HPD "Buildings Subject to HPD Jurisdiction", dataset kj4p-ruqc, queried December 3, 2026, lifecycle = Building)
- 49,368 Bronx buildings in the dataset, with 521,301 legal Class A apartments — https://data.cityofnewyork.us/resource/kj4p-ruqc.json
- 9,334 Bronx buildings have eight or more legal Class A apartments and hold 438,250 of those apartments (about 84%) — same dataset
- 4,297 Bronx buildings have eight or more apartments and six or more legal stories; together 327,836 apartments — same dataset

### Law and HPD process (cited, no legal advice)
- NY Multiple Dwelling Law §50-a: Class A multiple dwellings built or converted after Jan 1 1968 with eight or more apartments need an intercom at an automatic self-locking door to the lobby, with voice communication between each apartment and a person outside the door, and the ability to release the door from the apartment; pre-1968 buildings only if a majority of tenants request/consent in writing; equipment to be maintained as the department prescribes; failure to maintain or willful tampering can be a misdemeanor — https://codes.findlaw.com/ny/multiple-dwelling-law/mdw-sect-50-a/
- Habitat Magazine (Feb 2024): "A Working Intercom Isn't an Amenity. It's Required by Law" — city Housing Maintenance Code also requires a functioning intercom; attorney quoted that a co-op has a legal obligation to repair or replace the intercom; very unlikely to fall on a shareholder, check the proprietary lease — https://habitatmag.com/Publication-Content/Building-Operations/2024/February-2024/A-Working-Intercom-Isn-t-an-Amenity.-It-s-Required-by-Law
- HPD Clear Violations: correction periods 90 days Class A, 30 days Class B, Class C 24 hours for most conditions; certification of correction is free; HPD may audit (reinspect) a certification; false certification keeps the violation open — https://www.nyc.gov/site/hpd/services-and-information/clear-violations.page
- HPD owner responsibilities page: owners provide and maintain security measures; common areas must be safe and well maintained — https://nyc.gov/site/hpd/services-and-information/property-owner-and-landlord-responsibilities.page

### Bronx places and news
- Grand Concourse Historic District designated October 25, 2011; most structures built 1916–1941; Neo-Renaissance, Art Deco and Art Moderne apartment buildings "closely related in materials, scale and use of ornamentation"; Concourse opened to traffic November 25, 1909, four-mile boulevard conceived by Louis Risse — https://hdc.org/buildings/grand-concourse-historic-district/
- LPC walking tour of the Grand Concourse (source listing) — https://www.nyc.gov/assets/lpc/downloads/pdf/walking-tours/LPC_WalkingTour_Grand_Concourse.pdf
- Riverdale: co-ops more common than condos; post-WWII boom brought large apartment buildings, many later converted to co-ops; strict zoning, large greenbelt designation (Cooperator News, 2004) — https://cooperatornews.com/article/beauty-in-the-bronx
- News 12 Bronx, Feb 5 2025: Parkchester couple (veteran amputee and wife who uses a wheelchair) with a broken intercom "for months", unable to buzz in deliveries, medication and home health aides; management said the system was working — https://bronx.news12.com/parkchester-couple-struggles-with-broken-intercom-system
- News 12 Bronx, Nov 20 2015: Sotomayor Houses, Soundview, residents said buzzer broken for over 10 years and entrance doors broken — https://bronx.news12.com/amp/broken-buzzer-unlocked-doors-raise-safety-concern-for-soundview-public-housing-residents-34809867

### 2N product facts (2n.com)
- 2N IP Verso 2.0 (confirmed Dec 3 2026): combine 20 modules; robust zinc cast frame, nickel or black; cover rating IP54 and IK08; operating −40 to 60 °C; surface and flush mounting frames for 1–3 modules; Bluetooth & RFID reader module 125 kHz/13.56 MHz/NFC; touch keypad module; fingerprint reader module (FBI standard) — https://www.2n.com/en-US/products/intercoms/2n-ip-verso-2
- 2N IP Style IP65 IK08, 10.1" display, PoE+; 2N IP One IP66 IK08; 2N IP Solo IP54 IK08; IP Force final order date June 30 2026 (discontinued) — research/doorbird-vs-2n.md "2N sources" (2n.com product pages)
- 2N answering units comparison: Indoor Touch 2.0 (7", Android), Indoor View (7", 2N OS, flush/surface/desk), Indoor Compact (flush/surface/desk), 2N Clip (PoE only, surface/desk), Indoor Talk (no display, flush/desk), 2N IP Handset (physical buttons, cost-efficient MDU option); all PoE or 12 V except Clip — https://2n.com/products/answering-units/comparison-table-of-2n-answering-units ; Indoor Touch 2.0 listed under discontinued on 2n.com — https://www.2n.com/en-GB/products/discontinued/2n-indoor-touch-2/
- 2N 2Wire: pair of converters carrying IP (audio, video and PoE power) over existing two-wire cabling, "won't have to lay new cables"; up to 220 m with Cat 6; 10/100; up to four converter sets per non-configurable switch; PoE 802.3af/at; no configuration needed; operating −10 to 50 °C — https://2n.com/products/intercoms/2n-2wire
- 2N LiftIP 2.0: IP elevator emergency communicator, SIP/VoIP to a call centre, PoE 802.3af or 10–30 V DC, top-of-cabin, behind-panel or flush COP variants, no camera (can link to a cabin IP camera), remote monitoring through 2N Elevator Center, −20 to 50 °C — https://www.2n.com/en_GB/products/elevator-systems/2n-liftip-2 ; 2N lift range also lists 2N Lift8 and Lift1 — https://www.2n.com/en_GB/products/elevator-systems
- My2N app (iOS 17 / Android 10, Mobile Video to My2N transition), My2N vs Access Commander comparison, 2N founded 1991 Prague, first IP intercom 2008, part of Axis since 2016 — research/doorbird-vs-2n.md (2n.com sources)
- 2N retrofit solutions page: retrofit using existing cabling or wireless, mobile access, elevator integration, free platform for property managers — https://www.2n.com/en-AU/solutions-for-retrofitting-apartment-buildings/
- Blocked: WebFetch of https://www.2n.com/en-US/products/intercoms/2n-ip-verso-2 timed out on permission; same page read via Firecrawl instead.

### Questions people ask — 2N Intercom in the Bronx
- Does the landlord have to fix or replace a broken building intercom (and in a pre-1968 building)? — BrickUnderground renter guide; Habitat Magazine — https://new.brickunderground.com/rent/get-your-landlord-to-fix-that-broken-buzzer ; https://habitatmag.com/Publication-Content/Building-Operations/2024/February-2024/A-Working-Intercom-Isn-t-an-Amenity.-It-s-Required-by-Law
- Who pays for intercom repair in a co-op, the board or the shareholder? — Habitat Magazine — same URL
- How long does an owner have to fix an HPD intercom violation? — HPD Clear Violations page — https://www.nyc.gov/site/hpd/services-and-information/clear-violations.page
- How do residents who use a wheelchair get deliveries and aides in when the buzzer is broken? — News 12 Bronx (Parkchester) — https://bronx.news12.com/parkchester-couple-struggles-with-broken-intercom-system
- Will the front door lock properly / is the lobby door secure with a broken buzzer? — News 12 Bronx (Soundview) — https://bronx.news12.com/amp/broken-buzzer-unlocked-doors-raise-safety-concern-for-soundview-public-housing-residents-34809867
- Can an IP intercom use the building's existing wiring? — 2N 2Wire / retrofit pages; keyword list "can 2N use existing wiring" — https://2n.com/products/intercoms/2n-2wire
- Does 2N need internet / have a monthly fee? — 2N My2N pricing and cloud pages in search results; keyword list — https://www.2n.com/en-GB/products/management-platforms/my2n-management-platform/Pricing/
- Is 2N worth it / 2N pros and cons — ButterflyMX "2N Intercom Review" ranking for the query — https://butterflymx.com/blog/2n-intercom-review
- How vandal resistant is a 2N door station (IK rating)? — 2n.com spec pages; keyword list "2N intercom vandalized" — https://www.2n.com/en-US/products/intercoms/2n-ip-verso-2
- Can 2N connect the elevator emergency phone? — 2N elevator systems pages — https://www.2n.com/en_GB/products/elevator-systems
- Can tenants keep their old handsets? / what replaces them — 2N answering unit comparison; keyword list "replace apartment intercom with 2N"
- Who services 2N intercoms installed by another company? — keyword list "who services 2N intercom"
