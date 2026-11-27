# Oído | Competitive research update — 27 November 2026

Status: desk research, not tested product parity or partner agreement. Public-source report; internal implementation, economics and founder materials excluded from this public repository. Original research date: 14 Oct 2026.

## 1. Functional landscape
| Product | Publicly documented workflow | Implication |
|---|---|---|
| Ágora | SmartMenu, table orders/payments, POS modules, partner network | Existing POS must be a source of truth; don't duplicate it |
| tSpoonLab | Kitchen procurement, stock, billing data API | Complementary integration; no kitchen ERP rebuild |
| Honei | Mobile orders, item/amount/equal split, loyalty, reconciliation | Direct head-to-head; payment transparency and reliability required |
| Lymon | QR ordering/payment, Bizum/wallets, 21 named POS integrations | No-POS-migration is feature parity |
| Last.app | POS, order API, integrations, loyalty webhooks | Strong first technical discovery candidate |
| qlub / Foodics | Table QR payments and marketplace integration | Gulf ecosystem; version-specific reconciliation constraints |
| Fresha | Beauty booking, payments, client management, marketplace | Own-channel attribution and data portability |
| Booksy | Booking profiles, duration/price variations, payments | Booking lifecycle is not a restaurant order |
| flowww | Beauty/wellness suite, branded app, clinic-based pricing | Avoid clinical-data scope in first beauty product |
| Koibox | Salon software, API keys and webhooks in pricing matrix | Local integration candidate; confirm plan and endpoints |
| AgendaPro | Beauty/wellness software, Mexico pricing and payments | Local appointment integration discovery |
| Mindbody | Studio API, sandbox, bookings ecosystem | Capacity and schedule integration |
| bsport | Studio management, bookings, billing, memberships | Transparent billing and resilient booking |
| Duve | Hotel guest journeys, upsells and PMS integrations | Hotel PMS must own room and guest assignment |
| HiJiffy | Guest messaging and Mews integration | Don't rebuild concierge/PMS |
| Square | Orders and Bookings API, webhooks | Horizontal reference; country and partner eligibility differ |

Further screening (not independently feature-audited here): Sunday, Revo, Qamarero, Glop, HIOPOS, CoverManager, Fudo, Soft Restaurant, Parrot, Poster, OlaClick, Clip, Sapaad, Restroworks, Treatwell, Bewe, Shortcuts, Momence, Virtuagym, Glofox, Mews, Cloudbeds, Canary, SimplyBook.me, Acuity, Calendly, Wix, FareHarbor, Bokun, Rezdy, Shopify POS, SumUp, Lightspeed, Jobber. Geography: Spain first; Mexico and UAE localization separately. Ranking is overlap, not market share.

## 2. Social listening
Non-representative qualitative observations, not a measured complaint distribution:
- Sunday Trustpilot: objection to convenience fees. Show full price and optional tip before confirmation.
- Fresha Trustpilot pages 2 and 8: merchant disputes over pricing changes, new-client attribution and cancellation/refund. Separate own-channel and marketplace acquisition; clear fees and export/exit.
- Booksy Trustpilot: report of ineffective cancellation fee due to expired card; no-show protection requires verified payment setup and exception handling.
- bsport Capterra: reports of freezes, unclear billing, cancellations and refund problems; positive support/payroll observations also present. Make booking and payment states recoverable.
- Duve Capterra: reports of stale room changes, missing messages and blocked guest registration. Freshness and fallback must be explicit.
These are candidate regression tests, not proof of systemic vendor defects. Next: record exact dates/rating, deduplicate, stratify merchant/guest, sample recent one-star and comparison reviews on each platform.

## 3. Commercial evidence
- Fresha: vendor reports $80m KKR growth investment, >$1bn valuation, >$140m revenue run-rate and 130k+ businesses, May 2026; not audited ARR or Oído market size.
- Last.app: investor announces €5m financing in 2023.
- bsport: vendor announces €30m Series B, Dec 2024.
- Foodics: company/PIF announce $170m Series C, 2022.
- qlub: Wamda reports $30m round July 2025.
- Fresha published 20% one-time new marketplace-client fee on UK/global pricing page; confirm regional fee/minimum. Other price sources linked below. No verified TrustMRR/Stripe-linked MRR established for these companies. No inference from GMV or investment to revenue.

## 4. Integration feasibility
Ágora documents an enableable HTTP integration API and POS-based SmartMenu processing; deployment may be on premises. Request scope, access, authentication, version and reseller terms. Last.app v2 public docs and developer portal: validate catalogue, tables/tabs, orders, payment posting and production access. tSpoonLab public REST resources: defer food-cost integration until merchant demand. Foodics documents two qlub integrations; one explicitly requires manual cashier closure, so test the actual version before assuming reconciliation. Koibox pricing advertises API/webhooks, scope unknown. Square Bookings docs list dependencies and booking webhooks; Mindbody offers developer sandbox, production permissions/fees must be verified. Duve/Mews demonstrates marketplace and data synchronization; no Oído integration claimed. Stripe Connect direct charges have distinct refund/chargeback and loss liability rules; merchant settlement model must be approved per country.

## 5. Merchant economics
Use incremental gross contribution (incremental sales x contribution margin + avoided commissions + verified redeployable labor savings - incremental processing/ops/refund costs) minus subscription, amortized setup and support. Avoid double-counting sales or treating all scans as incremental. Compare paired shifts or matched cohorts; report adoption, abandoned orders, error rate, refund cost, net margin, setup and support time. A price is justified only by repeated net value and paid renewal, not competitor pricing.

## 6. Product validation and architecture principles
Shared browser storefront + reviewed, versioned offer + contextual actions; restaurant, appointment, class and hotel modules differ in state and source of truth. External POS/booking/PMS owns its operational records; licensed PSP owns payment confirmation and settlement. No automatic publication of uncertain prices/allergens, no duplicate charges, no stale booking confirmation, no forced app or QR. Run supervised pilots, first restaurant and beauty, then hotel/studio when evidence justifies. Use a single adapter contract with capability negotiation and explicit manual fallback. Pilot success requires real completed value events, reliable reconciliation, repeat usage and willingness to pay. Demo data is not traction.

## Source registry (accessed 27 Nov 2026)
- https://www.agorapos.com/integraciones/
- https://www.agorapos.com/manual/agora-restaurant/html/ActivarModulos.html
- https://www.agorapos.com/manual/agora-restaurant/html/WA_Herramientas_ConfiguracionPagoYPedidos_PedidoenMesa.html
- https://www.agorapos.com/pricing/
- https://www.agorapos.com/software-tpv-restaurante/carta-digital/
- https://www.tspoonlab.com/docs/en/collections/1621268-rest-api-developers
- https://honei.app/ordering
- https://www.lymon.es/integraciones
- https://www.lymon.es/pedir-y-pagar
- https://developers.last.app/docs/index.html
- https://www.last.app/en/pricing
- https://www.foodics.com/marketplace/
- https://help.foodics.com/hc/en-us/articles/11636164229916-Qlub
- https://help.foodics.com/hc/en-us/articles/12217573834780-Qlub
- https://www.fresha.com/pricing
- https://biz.booksy.com/es-es/precios
- https://biz.booksy.com/es-es/funcionalidades
- https://www.flowww.es/precios
- https://koibox.cloud/pricing/
- https://agendapro.com/mx/planes
- https://developers.mindbodyonline.com/
- https://developer.squareup.com/docs/bookings-api/what-it-is
- https://developer.squareup.com/reference/square/orders/webhooks
- https://duve.com/llm-info/
- https://duve.com/integrations/mews/
- https://www.hijiffy.com/integrations/mews
- https://support.stripe.com/questions/what-should-i-know-about-using-direct-charges
- https://www.trustpilot.com/review/sundayapp.com
- https://www.trustpilot.com/review/fresha.com?page=2
- https://www.trustpilot.com/review/fresha.com?page=8
- https://www.trustpilot.com/review/booksy.com
- https://www.capterra.com/p/197172/bsport/reviews/
- https://www.capterra.com/p/174666/Wishbox/reviews/
- https://www.fresha.com/en-GB/blog/fresha-secures-80-million-investment-from-kkr-at-1-billion-valuation
- https://nautacapital.co/news-insights/last-app-secures-eu5m-funding-to-power-restaurants-across-europe
- https://pro.bsport.io/blog/30m-series-b-to-propel-wellness-studios-into-the-future-thanks-to-ai
- https://www.foodics.com/press/saas-series-c-funding/
- https://www.wamda.com/en/2025/07/qlub-closes-30-million-round-backed-shorooq-e-mubadala

## Remaining verification
No vendor login, contract, authenticated sandbox test, systematic review census, current full financial statements or paid pilot evidence in this update. Confirm before implementation or investor claims.

## Supplement — regional, studio and adjacent workflows
- Mexico: Soft Restaurant 12 documents an e-menu QR, scheduled orders and remote card payment links sent through WhatsApp. Its digital-menu add-on supports waiter authorization and suggested items. https://softrestaurant.com/docs-manual-interactivo-soft-restaurant-12 ; https://softrestaurant.com/addons/menu-digital
- Studio: bsport describes class/appointment booking, membership, class passes, waiting lists, payments and branded apps. https://pro.bsport.io/es/caracteristicas
- Solo service: SimplyBook.me publishes authenticated booking API documentation. https://simplybook.me/es/api/developer-api/tab/rest_api
- Experiences: FareHarbor exposes partner availability, price and booking APIs; confirm restrictions, commercial access and agreement. https://developer.fareharbor.com/api/external/v1/ ; https://help.fareharbor.com/hc/en-us/articles/53778629402651-Working-with-External-APIs
- Retail: Square's commerce APIs cover orders, catalogue, payments and inventory, including pickup and in-store fulfillment. https://developer.squareup.com/docs/commerce

### Published price benchmarks, not procurement quotes
Last.app lists €50/95/175 and €46/87/162 monthly per location plus VAT in different sections of its pricing page; confirm billing period, €500 setup and QR transaction fee of 1.5%. Booksy Spain lists €34.99/month + VAT and €8 per additional team member, plus optional Boost 30% first visit fee. flowww lists €190/290/390 onboarding prices excluding VAT and API access in its highest tier. AgendaPro Mexico lists MXN 1,500 Premium and 4,500 Pro per month excluding VAT, with API in Pro. This is not an equivalent-bundle comparison: request actual quotes, integration rights and processing terms before committing. Sources: https://www.last.app/en/pricing ; https://biz.booksy.com/es-es/precios ; https://www.flowww.es/precios ; https://agendapro.com/mx/planes
