# Broken Building Intercoms in New York City: HPD Violations and 311 Complaints by Borough, 2020-2027

**Author:** Abstract Enterprises Security Systems (New York State licensed low-voltage contractor; field work on building entry systems in NYC)
**Version:** 2027-01-01 · **License:** CC BY 4.0 · **Data:** NYC Open Data (public)

## Abstract
Using public New York City Open Data, we count Housing Preservation and Development (HPD) housing-code violations that cite intercom systems and 311 service requests classified as BELL/BUZZER/INTERCOM, 2020 through January 1, 2027. Over the full years 2020-2026, HPD recorded 25,256 intercom-related violations and New Yorkers filed 57,719 buzzer/intercom 311 requests. Bronx accounted for 33% of those requests. From 2025 to 2026, violations changed +31% and 311 requests changed +11%. We publish the borough-by-year tables, the ZIP codes with the most requests in 2026, and the exact queries so the counts can be reproduced and updated.

## 1. Background
Most multi-family buildings in New York City rely on a lobby intercom or buzzer to let tenants admit visitors and
deliveries. New York City's Housing Maintenance Code requires owners to maintain these systems where they are
provided, and HPD inspectors cite failures as housing-code violations. Tenants report failures through 311. These
two public records are the largest available measure of how often building intercoms fail in the city.

## 2. Data and methods
- **HPD violations:** dataset `wvxf-dwi5` (Housing Maintenance Code Violations). A violation is counted when its
  notice-of-violation description contains "INTERCOM" (case-insensitive). Year = year of inspection date. Borough from
  the dataset's borough id. Counts by HPD hazard class are reported (A non-hazardous, B hazardous, C immediately
  hazardous).
- **311 requests:** dataset `erm2-nwe9` (311 Service Requests from 2010 to Present), descriptor
  `BELL/BUZZER/INTERCOM`. Year = year the request was created. ZIP ranking uses calendar year 2026.
- Pulled with the Socrata SoQL API on 2027-01-01. Queries are listed in `queries.txt`. No records were edited;
  rows with no borough are left out of borough tables.

## 3. Results
### 3.1 HPD intercom violations by borough and year
| Borough | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 | 2027 (to Jan 1) |
|---|---|---|---|---|---|---|---|---|
| Bronx | 696 | 860 | 1,180 | 1,260 | 1,829 | 1,619 | 2,093 | 0 |
| Brooklyn | 911 | 1,071 | 896 | 922 | 1,044 | 1,116 | 1,379 | 0 |
| Manhattan | 518 | 767 | 752 | 795 | 983 | 991 | 1,401 | 0 |
| Queens | 145 | 221 | 218 | 244 | 397 | 340 | 442 | 0 |
| Staten Island | 7 | 12 | 15 | 37 | 24 | 24 | 47 | 0 |
| **All NYC** | **2,277** | **2,931** | **3,061** | **3,258** | **4,277** | **4,090** | **5,362** | **0** |

Hazard class mix, all years: class A: 5,453, class B: 19,409, class C: 394.

### 3.2 311 buzzer/intercom requests by borough and year
| Borough | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 | 2027 (to Jan 1) |
|---|---|---|---|---|---|---|---|---|
| Bronx | 1,377 | 2,175 | 2,449 | 2,791 | 3,339 | 3,364 | 3,318 | 0 |
| Brooklyn | 1,418 | 2,064 | 2,090 | 2,662 | 2,541 | 2,645 | 3,019 | 0 |
| Manhattan | 1,295 | 2,009 | 2,316 | 2,253 | 2,621 | 2,761 | 3,343 | 0 |
| Queens | 384 | 650 | 680 | 743 | 1,034 | 824 | 986 | 0 |
| Staten Island | 39 | 95 | 85 | 91 | 99 | 86 | 73 | 0 |
| **All NYC** | **4,513** | **6,993** | **7,620** | **8,540** | **9,634** | **9,680** | **10,739** | **0** |

### 3.3 ZIP codes with the most 311 buzzer/intercom requests, 2026
| ZIP | Borough | 311 requests |
|---|---|---|
| 11226 | Brooklyn | 392 |
| 10031 | Manhattan | 327 |
| 10467 | Bronx | 311 |
| 10032 | Manhattan | 288 |
| 10458 | Bronx | 286 |
| 10457 | Bronx | 277 |
| 10456 | Bronx | 274 |
| 10452 | Bronx | 270 |
| 10453 | Bronx | 259 |
| 10037 | Manhattan | 245 |
| 11212 | Brooklyn | 233 |
| 10468 | Bronx | 222 |
| 10459 | Bronx | 221 |
| 11213 | Brooklyn | 202 |
| 10030 | Manhattan | 198 |
| 10029 | Manhattan | 194 |
| 10039 | Manhattan | 191 |
| 10027 | Manhattan | 191 |
| 10011 | Manhattan | 190 |
| 10035 | Manhattan | 176 |
| 11207 | Brooklyn | 175 |
| 11225 | Brooklyn | 174 |
| 10040 | Manhattan | 165 |
| 10460 | Bronx | 161 |
| 11233 | Brooklyn | 158 |

## 4. Limitations
- Counts are not normalized by the number of housing units, so larger boroughs show more of both measures.
- One broken intercom can produce several 311 requests and more than one violation; neither count is a count of
  buildings.
- Text matching on "INTERCOM" can miss violations worded differently and include ones that only mention an intercom.
- 2027 is a partial year (to January 1, 2027); compare full years only.
- 311 categories and HPD inspection practice can change over time, which affects trends.

## 5. Data availability
Tables are provided as CSV files with this record (`hpd_intercom_violations_by_borough_year.csv`,
`nyc311_buzzer_intercom_by_borough_year.csv`, `nyc311_buzzer_intercom_top_zips_2026.csv`). Source data is public
at data.cityofnewyork.us under the NYC Open Data terms of use. This study is updated once a year as a new version.

## 6. How to cite
Abstract Enterprises Security Systems (2027). *Broken Building Intercoms in New York City: HPD Violations and 311 Complaints by Borough, 2020-2027*. Zenodo.
