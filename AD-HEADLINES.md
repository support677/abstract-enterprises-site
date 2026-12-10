# Ad Message-Match Headline Test (Dec 10 2026, approved by Anwar)

Ad visitors see a headline that repeats what they searched for. Organic visitors and Google's crawler see every page exactly as it is. No page file is edited.

## What's live
- **Code:** `netlify/edge-functions/ad-headline.ts` + headline map `netlify/edge-functions/lib/ad-headline-map.ts`
- **Pages:** Brooklyn door buzzer repair, door buzzer installation, security camera installation, security camera repair: the borough page and every Brooklyn neighborhood page.
- **Who sees it:** only visits with `gclid` / `gbraid` / `wbraid` or any `utm_*` in the URL.
- **Split:** 50/50, sticky per visitor for 30 days (cookie `aess_hl`). A = page as is. B = matched headline, written on the server (no flicker).
- **Headline picks:** the ad keyword (`utm_term`) picks an intent (e.g. "not working" → "Door Buzzer Not Working? We Fix It in Wingate"). The neighborhood comes from the page itself, else the campaign name (`utm_campaign`, e.g. `door-buzzer-repair-wingate`), else "Brooklyn". Only canned headlines and listed neighborhoods ever print; nothing from the URL is echoed.

## Google Ads tracking template (needed for keyword matching)
Without it, gclid alone still triggers the test, but every B visitor gets the generic headline for that page. Set as the **Final URL suffix** on each Brooklyn campaign:

```
utm_source=google&utm_medium=cpc&utm_campaign=NICHE-NEIGHBORHOOD&utm_term={keyword}
```
e.g. `utm_campaign=door-buzzer-repair-wingate`. ChatGPT / Meta ads: same pattern, `utm_source=chatgpt` or `facebook`, `utm_term` = the prompt group (e.g. `door buzzer not working`).

## Reading the result (PostHog)
Every ad visit registers `hl_test=brooklyn-msg-match-1`, `hl_variant`, `hl_niche`, `hl_intent`, `hl_area` on the person and fires `ad_landing`. Compare A vs B on calls, form leads and paid jobs. Call it after both sides have enough leads; don't call it on clicks.

## Preview / off switch
- Preview: `/door-buzzer-repair-brooklyn-new-york?hl=B&utm_term=door+buzzer+not+working&utm_campaign=wingate`
- Off: Netlify env `HL_TEST_OFF=1`.

## Next
Roll out to other niches/boroughs only after Brooklyn shows a lift. Add new intents in the map file, using Anwar's keyword lists.
