# Page model test model-test-2 (2026-12-02 07:15 UTC)

Same pages, same research, same blueprint prompt, first drafts only (no repair rounds).

## By model

model | pass gate | avg words | avg overlap | AI-tell phrases/page | truncated | avg cost/page | total cost
---|---|---|---|---|---|---|---
claude | 0/4 | 14,075 | 0.0% | 1.5 | 0 | $1.546 | $6.18
deepseek/deepseek-v4.1-flash | 0/4 | 13,183 | 0.0% | 1.2 | 0 | $0.039 | $0.16

## Every page

slug | model | letter | pass | words | overlap | tells | cost | secs | first fails
---|---|---|---|---|---|---|---|---|---
comelit-intercom-staten-island | claude | B | fail | 14,049 | 0.0% | 3 | $1.585 | 494 | Service schema: no offers (Offer with the area's starting price); no visible "Last updated <Month D, YYYY>" date; missing <meta> og:description
comelit-intercom-staten-island | deepseek/deepseek-v4.1-flash | A | fail | 13,694 | 0.0% | 2 | $0.030 | 285 | Service schema: no offers (Offer with the area's starting price); no visible "Last updated <Month D, YYYY>" date; missing <meta> og:description
apartment-building-security-systems-suffolk-county | claude | A | fail | 13,912 | 0.0% | 0 | $1.586 | 511 | Service schema: no offers (Offer with the area's starting price); no visible "Last updated <Month D, YYYY>" date; missing <meta> og:description
apartment-building-security-systems-suffolk-county | deepseek/deepseek-v4.1-flash | B | fail | 13,384 | 0.0% | 0 | $0.071 | 284 | Service schema: no offers (Offer with the area's starting price); no visible "Last updated <Month D, YYYY>" date; missing <meta> og:description
aiphone-intercom-staten-island | claude | B | fail | 13,922 | 0.0% | 3 | $1.519 | 459 | Service schema: no offers (Offer with the area's starting price); no visible "Last updated <Month D, YYYY>" date; missing <meta> og:description
aiphone-intercom-staten-island | deepseek/deepseek-v4.1-flash | A | fail | 12,447 | 0.0% | 3 | $0.027 | 223 | Service schema: no offers (Offer with the area's starting price); no visible "Last updated <Month D, YYYY>" date; missing <meta> og:description
apartment-building-security-systems-westchester-county | claude | B | fail | 14,418 | 0.0% | 0 | $1.495 | 464 | Service schema: no offers (Offer with the area's starting price); no visible "Last updated <Month D, YYYY>" date; missing <meta> og:description
apartment-building-security-systems-westchester-county | deepseek/deepseek-v4.1-flash | A | fail | 13,207 | 0.0% | 0 | $0.028 | 245 | Service schema: no offers (Offer with the area's starting price); no visible "Last updated <Month D, YYYY>" date; missing <meta> og:description
