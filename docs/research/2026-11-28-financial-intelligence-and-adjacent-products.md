# Financial intelligence and adjacent-product evidence — 28 November 2026
Working research record; not a v4 release or investment forecast. Supplements commercial and review evidence. Source access 28 November 2026; metric dates differ. Public evidence only.

## 1. Statutory financial evidence versus company claims
| Entity and period | Observed metric | Source / evidence grade |
|---|---|---|
| Fresha.com SV Ltd and subsidiaries (UK subgroup), FY2025 | Turnover GBP35,134,676; gross profit GBP27,109,625; operating loss GBP1,341,588; net loss GBP729,222 | UK Companies House audited group accounts filed 29 May 2026, printed p10. https://find-and-update.company-information.service.gov.uk/company/11326509/filing-history/MzUyNDI4OTUxMWFkaXF6a2N4/document |
| Same subgroup FY2024 | Turnover GBP18,127,624; gross profit GBP12,090,756; operating loss GBP23,072,934; net loss GBP22,526,837 | Same accounts; comparable entity and currency |
| Same subgroup FY2025 | Turnover includes GBP21,165,879 rendering services and GBP13,968,797 intercompany recharges | Note 4. Ultimate parent Fresha.com Holding Inc (BVI), note 30; do not equate UK subgroup with worldwide Fresha |
| Honei App, FY2025 | Revenue growth 372% year-on-year; reported loss EUR430,084 vs EUR468,589 in 2024 | Secondary sector reporting, 29 Oct 2026; underlying filed accounts not inspected; full article retrieval failed, indexed excerpts support these fields only. https://sivarious.com/proveedores/honei-ahonda-en-perdidas-pese-a-multiplicar-su-negocio-y-cerrar-inversion-20261029-0400/ |
| Toast, Sep 30 2026 | 189,000 locations; USD225bn trailing-12-month GPV; USD2.503bn annualized recurring run-rate vs USD2.016bn prior-year | SEC 10-Q, unaudited quarterly report, key business metrics; https://www.sec.gov/Archives/edgar/data/1650164/000165016426000216/tost-20260930.htm |
| Booksy International sp. z o.o., FY2025 | Third-party extracts differ: PLN228.33m revenue versus PLN298.82m total income; PLN30.64m net profit. Group figures in other aggregators differ again | Unreconciled metric/coverage; not approved for investor deck until Polish primary statement retrieved. https://krdf.pl/en/company/0000515914/booksy-international-sp-z-o-o?historyArea=documents&historyMode=changes ; https://tropia.pl/krs/0000515914-booksy-international |

Fresha subgroup calculated turnover growth 93.8%, gross margin 77.2%, operating margin -3.8%. These are not global SaaS margins. Earlier worldwide run-rate USD140m+ is vendor-reported and period/entity differ. Do not reconcile by FX alone. Original financial PDF text available; screenshot retrieval unsuccessful. Toast ARR definition includes annualized subscriptions plus adjusted payment services fees net of estimated transaction costs, not simply recurring subscription billings. GPV is not revenue.

## 2. TrustMRR early-stage comparables
Provider-linked reported data; not audited profitability or comprehensive company accounts. Snapshots below are from detail pages and archived excerpts, not live November synchronized metrics. Missing is not zero; no active subscriptions is a distinct observation. Directory listing and detail snapshot dates may differ, so do not calculate growth from them.
| Product | Country | Snapshot | Provider | MRR USD | Lifetime USD | Active subs / qualification |
|---|---|---|---|---:|---:|---|
| Calendesk | Poland | 2026-08-05 | Stripe | 21648 | 1064138 | 365 |
| Uff un Menú | Mexico | 2026-07-24 | Stripe | 114 | 2450 | 4 |
| QR Menu Maker | not stated | 2026-10-16 | RevenueCat | 9 | 120 | 4 |
| Wifi Menu | Romania | 2026-11-17 | Stripe | not displayed | 2 | none reported |
| DineCard | India | 2026-10-26 | DodoPayment | not displayed | not displayed | none reported, last 30d USD0 |
| Bookify | Romania | 2026-05-13 | Stripe | 24 | 126 | 1; key expired |
| PeachCalendar | France | 2026-08-09 | Stripe | not displayed | 2160 | one-off USD30 model |
| Notifycal | Spain | 2026-08-08 | Stripe | not displayed | 79 | none reported |
| StayMenu | Greece | 2026-07-24 | Stripe | not displayed | not displayed | none reported |
| Menulizer | Egypt | 2026-08-01 | DodoPayment | not displayed | not displayed | none reported |
Sources:
- https://trustmrr.com/startup/calendesk
- https://trustmrr.com/startup/uff-un-men
- https://trustmrr.com/startup/qr-menu-maker
- https://trustmrr.com/startup/wifi-menu
- https://trustmrr.com/startup/dinecard
- https://trustmrr.com/startup/bookify-appointment-scheduling-system
- https://trustmrr.com/startup/peachcalendar
- https://trustmrr.com/startup/notifycal
- https://trustmrr.com/startup/staymenu
- https://trustmrr.com/startup/menulizer
- https://trustmrr.com/faq
Additional screening: Fluxsales direct-order growth platform, BeautyFlow beauty CRM, Chatmizer multilingual messaging/orders/booking; indexed results available but detail pages fail. No precise revenue accepted.
No representative sample, no evidence that a specific feature caused higher MRR. No verified TrustMRR profile for primary enterprise competitors. Do not mix MRR, lifetime, GPV, funding, valuation and profit.

## 3. Product teardown additions and acceptance trace
| Product | Documented feature | Implication / proposed regression |
|---|---|---|
| Uff un Menú | Mexico vendor page offers catalogue customization, merchant-controlled availability, WhatsApp order payload, Wallet loyalty, branded subdomain and analytics. Site lists MXN500/month or MXN7000 one-time (confirm billing currency/terms). | Low-cost catalogue competition includes retention and messaging already. QA-01/04/08/20/26: item availability changed after guest added cart; revalidate before handoff; WhatsApp sent != order accepted, no automatic paid/GMV status. Test owner rights and export. https://www.uffunmenu.com/ |
| Calendesk | Public availability by employee and date with timezone conversion; authenticated admin POST booking with employee/service/user IDs, group/recurring appointments, notifications control; booking/user/payment webhooks. | Integration candidate for generic services and independent professionals. QA-22/23/24/25/27: verify authoritative slot reservation, repeated webhook, timezone DST, cancellation and payment/booking divergence; partner terms and exact scopes not confirmed. https://api.calendesk.com/docs ; https://calendesk.com/online-booking-system-api |
| Calendesk | Subscription entitlements consumed on booking; existing members can use a separately authenticated flow; own domain and embeds. Standard USD79 monthly equivalent annual billing, USD97 monthly billing on vendor page. | QA-26/27: do not force guest accounts for basic menu or booking; membership access requires identity and balance verification; avoid unlimited-use entitlement bugs. https://calendesk.com/help/how-to-offer-subscriptions-or-one-time-payments-for-your-customers ; https://calendesk.com/help/how-to-sell-subscriptions-on-a-website-built-outside-calendesk ; https://calendesk.com/pricing |
| Honei | Reconciliation compares POS-recorded tender with terminal/cash/booking/bank records; exceptions and ERP export advertised, deposit links linked to final restaurant bill. | P0 QA-10/12/16/20, V3-04: four-way reference match POS bill, PSP payment, settlement, accounting record. Match net settlement to fees/refunds/batch; classify missing/late/mismatched payment, never mark reconciled until evidence. Deposit already paid must reduce remaining obligation exactly once. https://honei.app/reconciliacion ; https://honei.app/payment-links |
| StayMenu | QR guest service requests with staff real-time alerts advertised | QA-06/07/17: service request not order; staff acknowledgement, escalation, duplicate protection, guest-visible status, no fabricated completion. https://trustmrr.com/startup/staymenu |

### Proposed evidence-led commercialization gate
Merchant's monthly incremental contribution must be measured separately from payment volume. First sell time-bounded restaurant and service pilot using existing workflow, not broad promise to replace POS. Compare catalog-only vs operational offer with same acquisition channel, measure paid conversion, continued use, setup/support time, reconciliation exceptions and value event. Require renewal evidence before raising price or building additional native modules. These are proposed validation gates, not findings of a live experiment.

## 4. Asset and publication gate
TrustMRR exposes original landing screenshot for Uff un Menú (1920x6563 according to page; not measured locally): https://d21oz30g4w22sz.cloudfront.net/startup-screenshots/uff-un-men/1783245189466-ef6f0062-44ff-4bdc-9ba1-c42ea44fc21d-landing-page.png . Web image retrieval failed (cache miss); curl DNS and separate download failed. No local image bytes, dimensions or optical approval. Calendesk help pages contain actual vendor product images; source candidates https://calendesk.com/help/how-to-set-up-prepayments-for-bookings and https://calendesk.com/help/how-to-offer-subscriptions-or-one-time-payments-for-your-customers . Need original bytes, attribution and source context. Vendor screenshots are documentary evidence, not authenticated UX tests.
Canonical document rules prohibit new Inter, require original-source font fidelity and page-by-page optical QA. Do not update final decks yet. No partner access, vendor quotes, systematic representative review sample, or Diego backend verified. No live deployment or payment test. No external correspondence sent.
