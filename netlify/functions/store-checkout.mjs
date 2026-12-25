// Equipment store checkout. The browser sends only model numbers and quantities;
// prices always come from equipment/prices.json here, so a shopper can't change a price.
// Off until ALL of these are set in Netlify:
//   STORE_CHECKOUT=on, STRIPE_SECRET_KEY, STORE_SHIPPING_CENTS (flat delivery fee),
//   STORE_TAX_READY=yes (only after the state tax registrations exist in Stripe Tax,
//   otherwise Stripe silently charges $0 tax).
// Fraud rules: cards only, 3-D Secure bank check requested on every order, card is authorized but
// NOT charged until someone approves the order in Stripe (within 7 days), and orders over
// MAX_ORDER_CENTS go to the phone.
// STORE_REGION=NY (default: NYC, Long Island, Hudson Valley ZIPs) or US.
import PRICES from "../../equipment/prices.json" with { type: "json" };

const SITE = "https://www.abstractenterprisessecuritysystems.com";
const NY_ZIP = /^(100|101|102|103|104|105|106|107|108|109|110|111|112|113|114|115|116|117|118|119|124|125|126|127)\d\d$/;
const MAX_ORDER_CENTS = 500000;
const json = (status, body) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export function buildSession(body, env) {
  const cents = Number(env.STORE_SHIPPING_CENTS);
  if (env.STORE_CHECKOUT !== "on" || !env.STRIPE_SECRET_KEY || env.STORE_TAX_READY !== "yes" ||
      !/^\d+$/.test(env.STORE_SHIPPING_CENTS || "") || !Number.isSafeInteger(cents))
    return { status: 503, error: "Online checkout isn't open yet. Call or text (347) 934-8335 to order." };
  if (!body || !Array.isArray(body.items) || !body.items.length || body.items.length > 40)
    return { status: 400, error: "Your cart is empty." };
  const zip = String(body.zip || "").trim();
  if (!/^\d{5}$/.test(zip)) return { status: 400, error: "Enter your 5-digit delivery ZIP code." };
  if (env.STORE_REGION !== "US" && !NY_ZIP.test(zip))
    return { status: 400, error: "We deliver to NYC, Long Island and the Hudson Valley right now. Text (347) 934-8335 for other areas." };
  const qty = new Map();
  for (const it of body.items) {
    const sku = String(it?.sku || "");
    if (!Object.hasOwn(PRICES, sku)) return { status: 400, error: `${sku.slice(0, 40)} needs a price first. Text (347) 934-8335.` };
    const q = Number(it.qty);
    if (!Number.isInteger(q) || q < 1) return { status: 400, error: "Check the quantities in your cart." };
    qty.set(sku, (qty.get(sku) || 0) + q);
  }
  const p = new URLSearchParams({
    mode: "payment",
    success_url: `${SITE}/equipment/?order=paid`,
    cancel_url: `${SITE}/equipment/?order=cancelled`,
    "payment_method_types[0]": "card",
    "payment_method_options[card][request_three_d_secure]": "any",
    "payment_intent_data[capture_method]": "manual",
    "automatic_tax[enabled]": "true",
    billing_address_collection: "required",
    "shipping_address_collection[allowed_countries][0]": "US",
    "phone_number_collection[enabled]": "true",
    "shipping_options[0][shipping_rate_data][type]": "fixed_amount",
    "shipping_options[0][shipping_rate_data][display_name]": "Delivery",
    "shipping_options[0][shipping_rate_data][fixed_amount][amount]": String(cents),
    "shipping_options[0][shipping_rate_data][fixed_amount][currency]": "usd",
    "shipping_options[0][shipping_rate_data][tax_behavior]": "exclusive",
    "metadata[source]": "equipment-store",
    "metadata[zip]": zip,
    "payment_intent_data[metadata][source]": "equipment-store",
  });
  let i = 0, total = 0;
  const pack = [""]; // Stripe caps a metadata value at 500 characters
  for (const [sku, q] of qty) {
    if (q > 50) return { status: 400, error: `For more than 50 of ${sku}, text (347) 934-8335 for a volume price.` };
    total += PRICES[sku].c * q;
    const part = `${sku}*${q}*${PRICES[sku].c}`;
    if (pack.at(-1).length + part.length > 480) pack.push("");
    pack[pack.length - 1] += (pack.at(-1) ? ";" : "") + part;
    const k = `line_items[${i++}]`;
    p.set(`${k}[quantity]`, String(q));
    p.set(`${k}[price_data][currency]`, "usd");
    p.set(`${k}[price_data][unit_amount]`, String(PRICES[sku].c));
    p.set(`${k}[price_data][tax_behavior]`, "exclusive");
    p.set(`${k}[price_data][product_data][name]`, `${PRICES[sku].t} (Model ${sku})`);
    p.set(`${k}[price_data][product_data][metadata][sku]`, sku);
  }
  pack.forEach((v, n) => p.set(`metadata[i${n}]`, v)); // read by the Store Desk
  if (total > MAX_ORDER_CENTS)
    return { status: 400, error: "Orders over $5,000 are set up by phone. Call or text (347) 934-8335." };
  return { status: 200, params: p };
}

export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "Method not allowed" });
  let body; try { body = await req.json(); } catch { return json(400, { error: "Bad request" }); }
  const s = buildSession(body, process.env);
  if (s.error) return json(s.status, { error: s.error });
  try {
    const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST", body: s.params, signal: AbortSignal.timeout(9000),
      headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` },
    });
    const d = await r.json();
    if (!r.ok || !d.url) throw new Error(d.error?.message || `status ${r.status}`);
    return json(200, { url: d.url });
  } catch (e) {
    console.error("STORE CHECKOUT FAILED", String(e));
    return json(502, { error: "Checkout didn't open. Call or text (347) 934-8335 and we'll take your order." });
  }
};

export const config = { path: "/api/store-checkout", rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ["ip", "domain"] } };
