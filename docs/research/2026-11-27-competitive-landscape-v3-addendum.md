# Oído — public research addendum v3 (27 November 2026)

Supplements [v2 research](2026-11-27-competitive-landscape.md). Documentary evidence only; no new integration, paid pilot, or production payment claims.

## New evidence and implications

| Source | Finding | Product implication |
|---|---|---|
| [Honei ordering](https://honei.app/ordering), [split](https://honei.app/split-pay), [terminal docs](https://honei.app/docs) | POS-linked order/payment, item/amount/equal split, customer loyalty and reconciliation; terminal integration documented | Distinguish terminal capability from hosted checkout; concurrency, settlement visibility, optional guest identity |
| [Honei financing](https://www.europapress.es/catalunya/noticia-tecnologica-honei-cierra-ronda-semilla-145-millones-20241202131111.html) | €1.45m seed round reported 2 Dec 2024 | Direct regional competitor, not an ARR estimate |
| [Lymon integrations](https://www.lymon.es/integraciones), [restaurant solution](https://www.lymon.es/soluciones/restaurantes) | 21 listed POS connections, multiple service modes; automated language translation and allergen filters | POS neutrality and translation are parity. Verify per-adapter capabilities and merchant-approved allergen accuracy |
| [Fresha business](https://www.fresha.com/for-business), [pricing](https://www.fresha.com/pricing) | Calendar and marketplace attribution, vendor-reported 130k+ businesses | Appointment lifecycle, deposits and direct-channel attribution |
| [bsport reviews](https://www.capterra.com/p/197172/bsport/reviews/) | Selected reviews report migration and billing problems alongside positive booking and support reports | Validate import reconciliation and replay-safe bookings; not a prevalence estimate |
| [Sunday reviews](https://www.trustpilot.com/review/sundayapp.com), [Booksy reviews](https://www.trustpilot.com/review/booksy.com) | Selected fee surprise and failed cancellation collection complaints | Show complete amount before authorization; explicit payment failure state |
| [QR account gate discussion](https://www.reddit.com/r/enshittification/comments/1mxb3ar/first_it_was_qr_code_menus_at_restaurants_now_its/), [QR failure discussion](https://www.reddit.com/r/Productivitycafe/comments/1se1uzk/do_you_prefer_qr_menus_at_restaurants_or_paper/), [paper menu discussion](https://www.reddit.com/r/restaurant/comments/1y16if5/just_give_me_a_menu/) | Selected qualitative signals, Aug 2025, Apr and Nov 2026 | Preserve staff/paper fallback; no forced guest account |
| [AEAT FAQ](https://www3.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/preguntas-frecuentes/cuestiones-generales-objeto.html) | Current FAQ cites RDL 43/2026 dated 24 Nov; adaptation deadline before 6 Oct 2028 | Distinguish PSP receipt from fiscal invoice; legal classification and issuer ownership must be confirmed |
| [EU mandatory food information](https://food.ec.europa.eu/food-safety/labelling-and-nutrition/food-information-consumers-legislation/mandatory-food-information_en?prefLang=ga) | Non-prepacked food allergen disclosure required under Regulation 1169/2011 | Never infer absence of allergens; merchant approval and provenance |
| [Stripe UAE Connect restrictions](https://support.stripe.com/questions/connect-availability-in-the-uae?locale=en-GB) | UAE platform Custom connected accounts must be UAE-based with destination charges or separate charges/transfers | Do not reuse Spain direct-charge design unchanged; country-specific approval |
| [FareHarbor external API](https://developer.fareharbor.com/api/external/v1/), [provider terms](https://marketing.fareharbor.com/legal/tos-providers/) | Partner-authenticated inventory, price and booking; possible API fee | Verify commercial access and availability before experience bookings |

## Visual evidence register
Public vendor illustrations (not authenticated product testing): [Honei mobile ordering](https://www.honei.app/servicios/pedir-y-pagar), [Fresha calendar](https://www.fresha.com/for-business/salon/best-salon-software), [bsport dashboard](https://pro.bsport.io/fr), [Soft Restaurant tablet](https://softrestaurant.com/addons/menu-digital), [Duve mobile ordering](https://duve.com/digital-menus-and-mobile-ordering/). Image-byte export was unsuccessful; no synthetic screenshots substituted. Founder photographs and internal CTO materials excluded from this public repository.

## Next gates
One POS adapter selected by actual merchant's installed software; test service modes and concurrent partial payment, fiscal and PSP references, opt-in guest flow, approved allergen content. Booking and studio extensions require atomic slot/capacity holds. No real payments without licensed PSP and authorized merchant settlement. No statistical complaint frequency or independently verified MRR claimed.
