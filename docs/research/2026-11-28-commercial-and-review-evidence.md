# Commercial and review evidence — 28 November 2026

Working research checkpoint, not a release of v4 or a validated pricing decision. Complements the 27 November operational workflow evidence. Public sources only; private merchant economics and founder data excluded. No partner quotes or live implementation tests obtained.

## 1. Comparable public price inputs

| Provider / country | Recurring or setup | Transaction / acquisition | Caveat and primary source |
|---|---|---|---|
| Lymon / ES | Quote per outlet, no minimum contract advertised | No order commission advertised | Acquiring fees, POS modules and support quote needed. https://www.lymon.es/pedir-y-pagar |
| Honei / ES | Demo/quote | Not publicly quantified in ordering source | Ask for ordering, pay-at-table, reconciliation, POS and loyalty separately. https://honei.app/ordering |
| Last.app / ES | QR fee up to EUR25 per billing period declines with volume; separate POS installation EUR500 + VAT | QR price table 4% + EUR0.20/sale | Help and pricing pages differ in phrasing; confirm actual plan, fee floor and included processing. https://www.last.app/precios?r=0 ; https://www.last.app/producto/qr-pedir-y-pagar ; https://help.last.app/lastadmin/configuracion-qr.html |
| Booksy / ES | EUR34.99 + VAT/month, EUR8/additional employee | Mobile 2% + EUR0.15; Tap to Pay 0.99% + EUR0.10; optional Boost 30% first visit | Included waiting lists, reminders, membership, marketing; compare online with online. https://biz.booksy.com/es-es/precios |
| Fresha / ES localized page | Exact local subscription currency/amount unresolved | Localized page lists 20% new marketplace acquisition fee with USD6 minimum | Locale is not proof of merchant billing country; obtain Spain quote, direct attribution terms. https://www.fresha.com/es/pricing |
| flowww / ES | Boss EUR59, Star EUR119, Ultimate EUR249 per month per clinic; unlimited professionals | Usage extras; payment terms quote | Clinical scope not equivalent to Oído; verify setup, API tier, tax. https://www.flowww.es/preguntas-frecuentes ; https://www.flowww.es/precios |
| AgendaPro / MX | API only on Pro | Payments separately priced | Verify exact current MXN quote and plan upgrade cost before promising integration. https://agendapro.com/mx/planes |
| Stripe / ES | Standard EEA cards 1.5% + EUR0.25 | Connect provider-controlled pricing: no extra platform account/payout fees; platform-controlled: EUR2/active account and 0.25% + EUR0.10/payout, subject to terms | International cards, disputes, FX and Connect setup differ. https://stripe.com/es/connect/pricing |
| MONEI / ES | EUR0.15/day in processing weeks | At entry volume 0.90% + EUR0.25 + network costs + 0.10% acquiring; Bizum 1.29% + EUR0.25 + EUR0.17 acquiring | Country availability Spain/Andorra; no Mexico/UAE promise. https://docs.monei.com/es/manage-account/monei-fees/ ; https://docs.monei.com/onboarding/onboarding-by-country/ |
| Mercado Pago / MX | Checkout fees depend on release schedule | Quote or account-specific rates required | Confirm card/SPEI and settlement terms in Mexico. https://www.mercadopago.com.mx/herramientas-para-vender/check-out |

No current signed pricing for qlub, Duve, bsport, or other quote-based suppliers. Do not infer zero fees from a missing field. No independently verified MRR obtained. No competitor's financing or GMV is a proxy for revenue.

## 2. Sensitivity and architecture consequences

Illustrative EUR7,200 monthly online GMV, excluding VAT, extra POS fees, refunds and different card mixes. Compare published Last QR transaction component vs Stripe standard European card component; this is NOT a full vendor-bundle replacement or a realized saving.

| Payments | Avg payment | Last transaction component | Stripe component | Difference before SaaS |
|---|---:|---:|---:|---:|
| 240 | 30 | 336 | 168 | 168 |
| 600 | 12 | 408 | 258 | 150 |

Formula: rate * volume + fixed fee * count. At EUR7,200, charging an illustrative EUR79 additional SaaS leaves EUR89 or EUR71 respectively before other differences; only relevant if the existing QR transaction cost is actually avoided. If payments currently use a cheaper terminal, comparison must use the existing terminal's incremental cost, not Last.

Stripe illustrative fixed-fee effect: EUR2 standalone tip costs EUR0.28 (14%); EUR6 costs EUR0.34 (5.67%); EUR30 costs EUR0.70 (2.33%). For a EUR60 bill, one charge costs EUR1.15, four EUR15 payments cost EUR1.90, +EUR0.75 fixed charges. Do not suppress the split feature to save fees; offer transparent choice, optimize for merchant-approved payment route, and avoid creating separate tip charge when lawfully collected in same payment. Tip ownership and allocation stay separate from sales revenue. No forced tip or added consumer fee.

MONEI card rate vs Stripe standard EEA card: both have EUR0.25 fixed fee; MONEI adds network rates to effective 1.0% before daily fees. Break-even network rate below 0.50% before daily fees, not universal cheaper. With EUR7,200 and 30 active days the threshold is roughly 0.4375%, assuming comparable card mix. Request sample statement, effective blended rate, reserve and refund treatment.

For a merchant paying an additional EUR79/month and making EUR6 contribution per incremental sale, at least 14 additional sales/month are needed before other costs; alternatively 5.27 genuinely redeployable hours at EUR15/hour. Both inputs are scenarios, not merchant evidence. Never count all QR revenue or time saved as incremental cash. Measure matched shifts, prior order channel, actual labor redeployment, repeat usage, refund rates and support cost.

## 3. Review evidence sample (small, non-random)

Inspection of accessible archived Trustpilot pages; dates below are reported experience dates (not retrieval dates). Pages were accessed 28 November but archived content contains May–August 2026 examples. No prevalence, causal effect or representative sample claim. Themes paraphrased, not verbatim. Codes identify entries by platform + date + subject; names omitted. Mixed-valence evidence chosen for relevance, not statistical comparison.

| ID | Platform | Date | Stars | Role inferred from text | Theme |
|---|---|---|---:|---|---|
| S01 | Sunday | 2026-06-22 | 1 | diner | extra fee perceived as poor value |
| S02 | Sunday | 2026-06-12 | 5 | diner | shared bill easier |
| S03 | Sunday | 2026-05-31 | 5 | diner | independent early departure and partial settlement |
| S04 | Sunday | 2026-05-26 | 1 | diner | objects to guest paying platform fees |
| S05 | Sunday | 2026-05-20 | 5 | diner | quick group checkout and accurate allocation |
| S06 | Sunday | 2026-05-21 | 5 | diner | avoids waiting |
| S07 | Sunday | 2026-05-16 | 1 | server | perceived lower tips and hidden fee concern |
| S08 | Sunday | 2026-05-02 | 5 | diner with industry experience | split and private tip selection |
| S09 | Sunday | 2026-03-25 | 4 | diner | simple interface and accepts small fee |
| S10 | Sunday | 2025-12-02 | 1 | diner | fee unclear until late checkout |
| B01 | Booksy | 2026-07-01 | 4 | guest | easy travel booking; wants calendar sync |
| B02 | Booksy | 2026-06-01 | 5 | business | reporting and no manual DM booking |
| B03 | Booksy | 2026-08-03 | 5 | business | early client acquisition |
| B04 | Booksy | 2026-07-30 | 5 | stylist | acquisition and fuller calendar |
| B05 | Booksy | 2026-07-23 | 5 | business | schedule visibility |
| B06 | Booksy | 2026-07-21 | 1 | business | disputed existing-client Boost attribution |
| B07 | Booksy | 2026-07-13 | 1 | guest | outdated availability and support |
| F01 | Fresha | 2026-08-06 | 5 | business | support resolved sauna capacity configuration |
| F02 | Fresha | 2026-08-06 | 5 | business | support assisted account procedure |
| F03 | Fresha | 2026-08-06 | 5 | spa | rapid issue escalation |

Sources: https://www.trustpilot.com/review/sundayapp.com ; https://www.trustpilot.com/review/booksy.com ; https://www.trustpilot.com/review/fresha.com?page=2. Source archives and live index differ; do not combine profile rating counts across dates. Further search-index signals not counted as individual rows: Fresha fee attribution dispute, bsport incomplete migration and billing issues alongside positive migration/support accounts, Duve messaging/integration limitations. https://www.capterra.com/p/197172/bsport/reviews/ ; https://www.capterra.com/p/197172/bsport/reviews/?page=3 ; https://www.capterra.com/p/174666/Wishbox/reviews/ . No review claims independently adjudicated.

## 4. Transfer to product decisions

- Preserve direct, anonymous bill splitting and private, optional tipping; transparent final amount before authorization (S01–S10). Countermetric: actual server tip value per shift, not just tip conversion.
- Own-channel booking attribution must be visible and auditable; don't promise discovery-marketplace acquisition (B03–B06). Calendar confirmation/export and no manual DM workload are meaningful benefits (B01–B02).
- Treat availability as an authoritative timestamped record; if stale, revalidate and provide escalation (B07).
- Human support is competitive functionality, not an afterthought (F01–F03). Instrument support minutes, issue resolution and publish a migration reconciliation checklist.
- Separate no-show collection, refunds, fee disputes and merchant reports. No forced guest fees in pilot hypothesis.

## 5. Procurement gate (no outreach sent)

Request from each selected vendor: country, account eligibility, trial/sandbox, technical partner fee, merchant tier upgrade, API scopes, rate limits, webhook signature/replay, write idempotency, source of truth, cancellation/refund rules, settlement and payout, data export/exit, DPA, SLA and escalation. 
- ES restaurant: select actual installed POS first; request Last/Ágora/Revo and MONEI/Stripe quote for same volumes, card mix and payment frequency.
- ES beauty: Koibox/AgendaPro API tier and calendar operations, Booksy/Fresha link-only fallback when writes unavailable.
- MX: Fudo external ordering approval, AgendaPro Pro price, Mercado Pago merchant settlement.
- UAE: Foodics/Restroworks partner sandbox, region-eligible PSP, documented capture/closure.
- Hotels/studios: Duve/Mews and bsport technical scope and commercial minimums before any native build.
Use synthetic test merchant and no real charge until authorization. No contact or credentials published.

## Gate status
Published-price comparison extended, 20 dated review examples coded, scenario sensitivity added. NOT complete: stratified multi-platform review sampling and stable individual review permalinks, actual vendor quotes and comparable contract costs, financial evidence, screenshot bytes and optical review, authenticated demo and Diego backend. Existing v3 documents and production unchanged. No live feature pass inferred.
