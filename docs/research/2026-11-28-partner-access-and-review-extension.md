# Partner access and review extension — 28 November 2026
Public documentary research; no partner approval or actual sandbox execution. Supplements the preceding checkpoints.

## Procurement findings
- [MONEI Connect developer docs](https://docs.monei.com/monei-connect/): test mode can exercise onboarding, API and notifications before merchant contract signing. Merchant-specific account header plus partner authentication required. Next: obtain authorized partner test key and prove tenant isolation, unknown payment recovery and signed webhook replay. [Partner overview](https://docs.monei.com/partners-connect/about/).
- [AgendaPro public API](https://ayuda.agendapro.com/es/articles/6541935-api-publica-para-que-y-como-usarla): Pro plan, 1,000 queries/day, USD0.004 per excess query according to current help. At 1,500 requests/day for 30 days, illustrative excess USD60/month, before Pro subscription; confirm billing and v3-specific quotas. Prefer event-driven synchronization plus bounded refresh, not full calendar polling. [Plans Spain](https://agendapro.com/es-es/planes).
- [Koibox developer guide](https://docs.koibox.cloud/intro/first-steps/): active Platinum plan required. [Responsible use](https://docs.koibox.cloud/intro/responsible-use/) reserves access revocation for abuse. Compare incremental upgrade cost and scopes; merchant-authorized link fallback if no API.
- [Foodics integration availability](https://help.foodics.com/hc/en-us/articles/9527870053404-Integration-Availability): Advanced plan or API license required. [Marketplace](https://www.foodics.com/marketplace/) partner application; personal integration and marketplace approval are separate. Obtain country-specific written terms.
- [Last/Honei](https://help.last.app/lastadmin/integraciones-honei.html) and [Last/Lymon](https://help.last.app/lastadmin/integraciones-lymon.html): existing partner-specific installation paths. Lymon lists 21 POS and explicitly notes not every POS supports all capabilities. https://www.lymon.es/integraciones. [Distributor programme](https://www.lymon.es/partners) offers setup/validation support; commercial channel is a competitive capability.
- [Honei API reference](https://honei.app/docs/api-reference) documents staging and production paths, including terminal-specific integration. Evaluate as comparison, not authorization to integrate.

## Review extension (qualitative, selected, not prevalence)
Individual review dates shown below are publication labels from Capterra page, not experience dates. Titles/roles used to distinguish entries, no names copied. Capterra records incentives; they are not independent adjudication.
| ID | Vendor | date | stars | role | observation | incentive |
|---|---|---|---|---|---|---|
| C01 | Booksy Biz | 2026-10-30 | 4 | hairstylist | easy scheduling; slower support and demand for per-employee reports | gift card |
| C02 | Booksy Biz | 2026-08-21 | 5 | customer perspective | reminders and deposits useful; lacked preferred wallet during deposit | gift card |
| C03 | Booksy Biz | 2026-01-26 | 5 | barber | calendar and expense tracking useful; cost/support concerns | none |
| C04 | Booksy Biz | 2026-01-26 | 5 | spray tan artist | attractive booking page but difficult setup and unreliable settings; written sentiment differs from rating | gift card |
| C05 | Duve | 2026-09-03 | 1 | hotel operator | alleged inbound messaging and PMS sync failures | check original |
| C06 | Duve | 2024-07-07 | 1 | GM | alleged continued charging after cancellation | none |
| C07 | Duve | 2018-11-05 | 5 | front desk/reservations manager | small property found earlier Wishbox simple | historical, check original |
Sources https://www.capterra.com/p/142741/Booksy/reviews/ ; https://www.capterra.com/p/174666/Wishbox/reviews/ . Exclude C07 from current-period sample. No individual stable permalinks available. Additional dated bsport migration report (Aug 12 2026): https://www.capterra.com/p/197172/bsport/reviews/ ; Fresha fee and navigation themes: https://www.capterra.com/p/142138/Shedul-com/reviews/. Treat as qualitative theme until individual metadata recovered.
Action: QA-05 wallet fallback, QA-20 per-employee authorized view, QA-22/25 settings and schedule consistency, QA-17/28 PMS and status, QA-30 cancellation billing cutoff, QA-02/27 import validation and expired pass handling. Preserve both positive and negative evidence. No statistically valid review rates.

## Release boundary
Open: actual quotes, authorized sandbox credentials, systematic review corpus, verified latest Oído application/backend, original external UI media bytes and optical approval. No claim of completed market research or finalized product. Final branded edition remains pending; consolidated review baseline may be shared privately.
