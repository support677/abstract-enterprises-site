// Headline map for the ad message-match test (Dec 10 2026, approved by Anwar).
// Only canned headlines live here. Nothing from the ad URL is ever printed on the page:
// the keyword is only used to PICK one of these headlines, and the area is only used if it
// matches a neighborhood on the list below.
//
// Copy rules applied: no prices, no "same-day" (Google Ads rule), no "AESS", no brand-dealer claims.
// Trigger words come from Anwar's keyword lists in /keywords (door-buzzer-repair.md, security-cameras.md,
// cctv-repair.md, dvr-nvr-repair.md).

export type Niche =
  | "door-buzzer-repair"
  | "door-buzzer-installation"
  | "security-camera-installation"
  | "security-camera-repair";

interface Intent {
  id: string;
  // Any of these words/phrases in the ad keyword picks this intent (checked in order, first hit wins).
  match: RegExp | null;
  // {AREA} is replaced with the neighborhood or "Brooklyn". Line 1 sits above the accent line.
  line1: string;
  accent: string;
}

export const INTENTS: Record<Niche, Intent[]> = {
  "door-buzzer-repair": [
    { id: "strike", match: /strike|door release|release|won.?t (unlock|open)|lock/, line1: "Buzzer Won't Let Visitors In?", accent: "Repair in {AREA}" },
    { id: "intercom", match: /intercom|entry system|video entry|aiphone|butterflymx|comelit|siedle|2n|akuvox|doorbird/, line1: "Building Intercom Down?", accent: "Repair in {AREA}" },
    { id: "broken", match: /not working|broken|stopped|dead|no sound|can.?t hear|fix|won.?t|doesn.?t/, line1: "Door Buzzer Not Working?", accent: "We Fix It in {AREA}" },
    { id: "generic", match: null, line1: "Door Buzzer Repair", accent: "in {AREA}" },
  ],
  "door-buzzer-installation": [
    { id: "video", match: /video|camera|smart|app|phone/, line1: "Video Door Buzzer", accent: "Installed in {AREA}" },
    { id: "building", match: /apartment|building|multi|co-?op|condo|landlord|tenant|unit/, line1: "New Buzzer System for", accent: "Your {AREA} Building" },
    { id: "business", match: /business|commercial|store|office|shop|restaurant/, line1: "Door Buzzer for", accent: "Your {AREA} Business" },
    { id: "generic", match: null, line1: "Door Buzzer Installation", accent: "in {AREA}" },
  ],
  "security-camera-installation": [
    { id: "business", match: /business|commercial|store|office|shop|restaurant|bodega|deli|warehouse|retail/, line1: "Security Cameras for", accent: "Your {AREA} Business" },
    { id: "building", match: /apartment|building|multi|co-?op|condo|landlord|tenant/, line1: "Security Cameras for", accent: "Your {AREA} Building" },
    { id: "home", match: /home|house|residential|brownstone|townhouse|family/, line1: "Home Security Cameras", accent: "Installed in {AREA}" },
    { id: "cctv", match: /cctv|surveillance|nvr|dvr|system/, line1: "Camera Systems Installed", accent: "in {AREA}" },
    { id: "generic", match: null, line1: "Security Camera Installation", accent: "in {AREA}" },
  ],
  "security-camera-repair": [
    { id: "recorder", match: /dvr|nvr|recorder|not recording|recording|playback|hard drive/, line1: "Recorder Not Recording?", accent: "Repair in {AREA}" },
    { id: "app", match: /app|phone|remote|offline|view|dmss|hik-?connect|lorex app/, line1: "Can't See Cameras on Your Phone?", accent: "We Fix It in {AREA}" },
    { id: "broken", match: /not working|broken|down|no (video|picture|signal)|black|blurry|stopped|dead|fix/, line1: "Cameras Down?", accent: "We Repair Them in {AREA}" },
    { id: "generic", match: null, line1: "Security Camera Repair", accent: "in {AREA}" },
  ],
};

// Brooklyn neighborhoods that have pages in these four niches. Only these names can ever appear.
const SLUGS = "bath-beach bay-ridge bedford-stuyvesant bensonhurst bergen-beach beverley-square boerum-hill borough-park brighton-beach brooklyn-chinatown brooklyn-heights brooklyn-navy-yard brownsville bushwick cadman-plaza canarsie carroll-gardens city-line clinton-hill cobble-hill columbia-street-waterfront coney-island crown-heights cypress-hills ditmas-park downtown dumbo dyker-heights east-flatbush east-new-york east-williamsburg fiske-terrace flatbush flatlands fort-greene fort-hamilton fulton-ferry gerritsen-beach gowanus gravesend greenpoint greenwood-heights highland-park homecrest kensington madison manhattan-beach mapleton marine-park midwood mill-basin new-lots new-utrecht ocean-hill ocean-parkway park-slope prospect-heights prospect-lefferts-gardens prospect-park-south remsen-village ridgewood sea-gate sheepshead-bay south-slope south-williamsburg spring-creek starrett-city stuyvesant-heights sunset-park vinegar-hill weeksville williamsburg windsor-terrace wingate wyckoff-heights".split(" ");

const SPECIAL: Record<string, string> = {
  "dumbo": "DUMBO",
  "downtown": "Downtown Brooklyn",
  "bedford-stuyvesant": "Bed-Stuy",
  "brooklyn-chinatown": "Brooklyn Chinatown",
  "brooklyn-navy-yard": "the Navy Yard",
};

function title(slug: string) {
  return SPECIAL[slug] || slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

// Longest first so "east-williamsburg" wins over "williamsburg".
export const NEIGHBORHOODS: [string, string][] = SLUGS
  .slice()
  .sort((a, b) => b.length - a.length)
  .map((s) => [s, title(s)]);

// Extra spellings people use in campaign names.
export const ALIASES: Record<string, string> = { "bed-stuy": "bedford-stuyvesant", "bedstuy": "bedford-stuyvesant", "navy-yard": "brooklyn-navy-yard" };
