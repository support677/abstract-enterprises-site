# Page model test model-test-1 (2026-12-02 06:02 UTC)

Same pages, same research, same blueprint prompt, first drafts only (no repair rounds).

## By model

model | pass gate | avg words | avg overlap | AI-tell phrases/page | truncated | avg cost/page | total cost
---|---|---|---|---|---|---|---
claude | 0/4 | 13,989 | 0.0% | 1.8 | 0 | $1.563 | $6.25
moonshotai/kimi-k2.6 | 0/4 | 12,093 | 0.0% | 0.5 | 1 | $0.190 | $0.76
deepseek/deepseek-v4.1-flash | 0/4 | 15,574 | 0.0% | 2.0 | 0 | $0.046 | $0.18

## Every page

slug | model | letter | pass | words | overlap | tells | cost | secs | first fails
---|---|---|---|---|---|---|---|---|---
comelit-intercom-staten-island | claude | A | fail | 13,304 | 0.0% | 3 | $1.513 | 449 | exact warranty text missing or altered (see WARRANTY in tools/check_page.py); "AESS" appears on the page — write "Abstract Enterprises Security Systems" (BLUEPRINT rule 12); answer-first: first sentence must give the starting price $250 from START_PRICES (set by Anwar): 'Comelit intercom repair, upgrades and installation on Staten I
comelit-intercom-staten-island | moonshotai/kimi-k2.6 | C | fail | 12,530 | 0.0% | 1 | $0.189 | 806 | meta description is 148 chars (required 150-160); exact warranty text missing or altered (see WARRANTY in tools/check_page.py); "AESS" appears on the page — write "Abstract Enterprises Security Systems" (BLUEPRINT rule 12)
comelit-intercom-staten-island | deepseek/deepseek-v4.1-flash | B | fail | 17,471 | 0.0% | 3 | $0.044 | 181 | exact warranty text missing or altered (see WARRANTY in tools/check_page.py); "AESS" appears on the page — write "Abstract Enterprises Security Systems" (BLUEPRINT rule 12); answer-first: first sentence must give the starting price $250 from START_PRICES (set by Anwar): 'Comelit intercom service on Staten Island starts with a survey
apartment-building-security-systems-suffolk-county | claude | A | fail | 14,795 | 0.0% | 1 | $1.582 | 512 | exact warranty text missing or altered (see WARRANTY in tools/check_page.py); "AESS" appears on the page — write "Abstract Enterprises Security Systems" (BLUEPRINT rule 12); answer-first: first sentence must give the starting price $250 from START_PRICES (set by Anwar): 'Apartment building security systems in Suffolk County are quot
apartment-building-security-systems-suffolk-county | moonshotai/kimi-k2.6 | C | fail | 11,963 | 0.0% | 0 | $0.208 | 907 | rendered word count 11,963 (required 12,000-25,000); meta description is 177 chars (required 150-160); exact warranty text missing or altered (see WARRANTY in tools/check_page.py)
apartment-building-security-systems-suffolk-county | deepseek/deepseek-v4.1-flash | B | fail | 15,916 | 0.0% | 0 | $0.032 | 263 | exact warranty text missing or altered (see WARRANTY in tools/check_page.py); "AESS" appears on the page — write "Abstract Enterprises Security Systems" (BLUEPRINT rule 12); page states a three-year warranty; live convention is the one-year parts-only terms sentence
aiphone-intercom-staten-island | claude | A | fail | 13,828 | 0.0% | 3 | $1.561 | 482 | exact warranty text missing or altered (see WARRANTY in tools/check_page.py); "AESS" appears on the page — write "Abstract Enterprises Security Systems" (BLUEPRINT rule 12); answer-first: first sentence must give the starting price $250 from START_PRICES (set by Anwar): 'Aiphone intercom repair and installation on Staten Island is q
aiphone-intercom-staten-island | moonshotai/kimi-k2.6 | B | fail | 12,785 | 0.0% | 1 | $0.267 | 1316 | meta description is 163 chars (required 150-160); unbalanced <section>: 18 open vs 17 close; unbalanced <div>: 287 open vs 285 close
aiphone-intercom-staten-island | deepseek/deepseek-v4.1-flash | C | fail | 15,733 | 0.0% | 5 | $0.058 | 199 | exact warranty text missing or altered (see WARRANTY in tools/check_page.py); "AESS" appears on the page — write "Abstract Enterprises Security Systems" (BLUEPRINT rule 12); answer-first: first sentence must give the starting price $250 from START_PRICES (set by Anwar): 'Aiphone intercom repair and installation in Staten Island is q
apartment-building-security-systems-westchester-county | claude | B | fail | 14,029 | 0.0% | 0 | $1.597 | 506 | exact warranty text missing or altered (see WARRANTY in tools/check_page.py); "AESS" appears on the page — write "Abstract Enterprises Security Systems" (BLUEPRINT rule 12); answer-first: first sentence must give the starting price $250 from START_PRICES (set by Anwar): 'Apartment building security systems in Westchester County are 
apartment-building-security-systems-westchester-county | moonshotai/kimi-k2.6 | C | fail | 11,095 | 0.0% | 0 | $0.096 | 1153 | rendered word count 11,095 (required 12,000-25,000); meta description is 181 chars (required 150-160); exact warranty text missing or altered (see WARRANTY in tools/check_page.py)
apartment-building-security-systems-westchester-county | deepseek/deepseek-v4.1-flash | A | fail | 13,179 | 0.0% | 0 | $0.051 | 226 | exact warranty text missing or altered (see WARRANTY in tools/check_page.py); "AESS" appears on the page — write "Abstract Enterprises Security Systems" (BLUEPRINT rule 12); answer-first: first sentence must give the starting price $250 from START_PRICES (set by Anwar): 'Apartment building security systems in Westchester County are 
