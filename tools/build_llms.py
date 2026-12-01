#!/usr/bin/env python3
"""Rebuild /llms.txt and /llms-full.txt from the pages in this repo (GEO audit, Dec 1 2026).

llms.txt      = the short map AI tools read first: every service's NYC / Long Island / Hudson Valley hub,
                brand pricing, guides & comparisons, pricing tools and company pages.
llms-full.txt = the same, plus every borough and county page for each service.
Neighborhood pages are left out on purpose (they live in sitemap.xml) so the files stay readable.

Reads only. It never touches a page. Re-run any time pages are added:  python3 tools/build_llms.py
"""
import html as H
import os
import re
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://www.abstractenterprisessecuritysystems.com"

HUBS = [("nyc", "NYC"), ("new-york-city", "NYC"), ("long-island-ny", "Long Island"), ("long-island", "Long Island"),
        ("hudson-valley-ny", "Hudson Valley"), ("hudson-valley", "Hudson Valley")]
LOCAL = [("manhattan", "Manhattan"), ("brooklyn", "Brooklyn"), ("queens", "Queens"), ("bronx", "the Bronx"),
         ("staten-island", "Staten Island"), ("nassau-county", "Nassau County"), ("suffolk-county", "Suffolk County"),
         ("westchester-county", "Westchester County"), ("westchester", "Westchester County"),
         ("rockland-county", "Rockland County"), ("orange-county", "Orange County"), ("putnam-county", "Putnam County"),
         ("dutchess-county", "Dutchess County"), ("ulster-county", "Ulster County")]
SUFFIXES = sorted([s for s, _ in HUBS + LOCAL], key=len, reverse=True)

SKIP = {"index", "pay", "generate-invoice", "sms-consent", "googleb71cfc9ca1a95ac4", "areas", "services", "repair"}
COMPANY = [("about-us", "About us"), ("warranty", "Warranty"), ("free-quote", "Free quote"), ("contact-us", "Contact us"),
           ("careers", "Careers"), ("tv-installation-policies", "TV installation policies"),
           ("terms-and-conditions", "Terms and conditions"), ("privacy-policy", "Privacy policy")]
TOOLS = ["camera-calculator", "alarm-calculator", "build-cabling-system", "install-your-own-camera-system",
         "intercom-pricing", "door-buzzer-repair-pricing", "structured-cabling-pricing",
         "solar-surveillance-trailer-pricing", "our-cameras", "name-brand-cameras", "what-camera-app-do-i-have"]


def meta(slug):
    path = os.path.join(ROOT, slug + ".html")
    try:
        head = open(path, encoding="utf-8", errors="ignore").read(40000)
    except OSError:
        return None
    if re.search(r'<meta\s+name="robots"\s+content="[^"]*noindex', head, re.I):
        return None
    t = re.search(r"<title[^>]*>(.*?)</title>", head, re.S | re.I)
    d = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', head, re.I)
    title = H.unescape(t.group(1)).strip() if t else slug
    title = re.split(r"\s+[|–—]\s+", title)[0].strip()
    return title, (H.unescape(d.group(1)).strip() if d else "")


def link(slug, label=None, desc=True):
    m = meta(slug)
    if not m:
        return None
    title, d = m
    s = f"- [{label or title}]({SITE}/{slug})"
    return s + (f": {d}" if desc and d else "")


def main():
    pages = sorted(f[:-5] for f in os.listdir(ROOT) if f.endswith(".html"))
    pageset = set(pages)
    services = defaultdict(dict)
    for p in pages:
        for suf in SUFFIXES:
            if p.endswith("-" + suf):
                services[p[: -len(suf) - 1]][suf] = p
                break
    # a service = a slug prefix with at least 2 area pages (neighborhood pages have only one)
    services = {k: v for k, v in services.items() if len(v) >= 2 and not k.endswith("-jobs")}

    brand_prices, main_svcs = {}, {}
    for k, v in services.items():
        (brand_prices if k.endswith("-prices") else main_svcs)[k] = v

    def hub_lines(k, v, full):
        out, seen = [], set()
        for suf, label in HUBS:
            if suf in v and label not in seen:
                seen.add(label)
                out.append((v[suf], label))
        if not out:  # no hub yet: fall back to its first local page
            suf = next(s for s, _ in LOCAL if s in v)
            out.append((v[suf], dict(LOCAL)[suf]))
        lead = link(out[0][0])
        if not lead:
            return []
        rest = [f"[{lab}]({SITE}/{slug})" for slug, lab in out[1:]]
        lines = [lead + (f" Also: {', '.join(rest)}." if rest else "")]
        if full:
            loc, seen_l = [], set()
            for suf, lab in LOCAL:
                if suf in v and lab not in seen_l:
                    seen_l.add(lab)
                    loc.append(f"[{lab}]({SITE}/{v[suf]})")
            if loc:
                lines.append("  - Boroughs and counties: " + ", ".join(loc))
        return lines

    used = set()
    for v in services.values():
        used.update(v.values())

    guides = [p for p in pages if re.search(r"-vs-|^best-|^affordable-|board-intercom-upgrade|intercom-replacement", p)
              and p not in used and p not in SKIP]

    header = open(os.path.join(ROOT, "llms.txt"), encoding="utf-8").read().split("\n## ")[0]
    header = "\n".join(l for l in header.splitlines() if not l.startswith(("A longer version", "Full version"))).rstrip()

    for full in (False, True):
        L = [header, ""]
        if full:
            L += ["Full version: every service with its borough and county pages. Neighborhood pages are listed in "
                  f"{SITE}/sitemap.xml.", ""]
        else:
            L += [f"A longer version with every borough and county page is at {SITE}/llms-full.txt. "
                  f"All pages, including neighborhood pages, are in {SITE}/sitemap.xml.", ""]
        L.append("## Services")
        for k in sorted(main_svcs):
            L += hub_lines(k, main_svcs[k], full)
        L += ["", "## Pricing tools and price lists"]
        L += [x for x in (link(s) for s in TOOLS if s in pageset) if x]
        L += ["", "## Price pages by brand (equipment + installation; each area has its own price page)"]
        for k in sorted(brand_prices):
            L += hub_lines(k, brand_prices[k], False)
        if guides:
            L += ["", "## Guides and comparisons"]
            L += [x for x in (link(s) for s in guides) if x]
        L += ["", "## Company"]
        L += [x for x in (link(s, lab, False) for s, lab in COMPANY if s in pageset) if x]
        L += ["", "---", ""]
        name = "llms-full.txt" if full else "llms.txt"
        open(os.path.join(ROOT, name), "w", encoding="utf-8").write("\n".join(L))
        print(name, len(L), "lines")


if __name__ == "__main__":
    main()
