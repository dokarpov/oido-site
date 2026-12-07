# Oído R01.19 — catalogue and price/action rail acceptance
2026-12-07 · isolated Framer review candidate. Source: official venue site https://lacuranderabcn.com/ — Barceloneta section (not Eixample), accessed in this iteration. Existing catalogue is not replaced by a newly generated menu. All 40 names/prices and displayed EN descriptions match between Home and review; 17 populated descriptions have existing ES/CA mappings; 23 have no merchant detail, hidden placeholder in Home and empty review. The official page provides dish composition for the 11 labelled source-supported items below; existing translations are paraphrases, not verbatim merchant copy. Six other existing descriptions are descriptive enrichment or service guidance, not claimed verbatim. Missing detail stays empty: do not infer ingredients or allergens. Venue approval required for exact ingredients, availability and translations. No live catalogue mutation.
 
| Item | EUR | Existing guest description (EN) | Provenance |
|---|---:|---|---|
| Pack Tacochela | 12.99 | Three tacos: choose Carnaza, Setas al Pastor or Cochinita Pibil. Add a Michelada for €3. | Source-supported composition |
| Pack Nachochela | 15.95 | Nachos with two cañas or soft drinks. Extra guacamole: €2.50. | Source-supported composition |
| Carnaza | 4.25 | Steamed, shredded beef with onion and coriander. | Source-supported composition |
| Cochinita Pibil | 4.25 | Pork marinated in achiote, with red onion. | Source-supported composition |
| Setas al Pastor | 4.25 | Mushrooms cooked in an adobo of three chillies. | Source-supported composition |
| Taco del día | 4.25 | Ask staff for today's filling. | Existing enrichment / guidance |
| Guacamole con totopos | 11.50 | Corn tortilla chips and guacamole. | Existing enrichment / guidance |
| Nachos | 14.95 | Totopos with cheese, beans and pico de gallo. Extra guacamole: €2.50. | Source-supported composition |
| Quesadillas | 6.90 | Two quesadillas. Add a topping from the menu for €1. | Source-supported composition |
| Michelada mexicana | 7.50 | Mexican-style michelada. | Existing enrichment / guidance |
| Michelada nacional | 6.00 | National beer michelada. | Existing enrichment / guidance |
| Pacífico | 4.50 | Mexican lager. | Existing enrichment / guidance |
| Negra Modelo | 4.50 | Mexican dark lager. | Existing enrichment / guidance |
| Margarita limón frozen | 8.90 | — | No item-specific description on source |
| Caña | 2.50 | — | No item-specific description on source |
| Copa | 3.50 | — | No item-specific description on source |
| Jarra | 7.00 | — | No item-specific description on source |
| Sangría copa 330 ml | 5.00 | — | No item-specific description on source |
| Coca-Cola | 3.00 | — | No item-specific description on source |
| Coca-Cola Zero | 3.00 | — | No item-specific description on source |
| Sprite | 3.00 | — | No item-specific description on source |
| Agua de Jamaica | 3.50 | — | No item-specific description on source |
| Mezcal de la casa | 5.00 | — | No item-specific description on source |
| Mezcales | 7.50 | — | No item-specific description on source |
| Mezcal premium | 9.00 | — | No item-specific description on source |
| Tequila Corrales | 4.00 | — | No item-specific description on source |
| Tequila de la casa | 6.00 | — | No item-specific description on source |
| Tequilas | 7.00 | — | No item-specific description on source |
| Tequilas reposados | 8.00 | — | No item-specific description on source |
| Margarita | 11.00 | Tequila and citrus, with Cointreau or agave depending on the version. | Source-supported composition |
| Curanderito | 11.00 | Tequila, lime and grapefruit soda. | Source-supported composition |
| Guêpe Vert | 11.00 | Spicy tequila, agave, cucumber, coriander and citrus. | Source-supported composition |
| Tommy’s Margarita | 11.00 | Tequila and citrus, with Cointreau or agave depending on the version. | Source-supported composition |
| Mezcalita | 11.00 | — | No item-specific description on source |
| Mezcal Mule | 11.00 | — | No item-specific description on source |
| Oaxaca Old Fashioned | 11.00 | — | No item-specific description on source |
| Aperol Spritz | 11.00 | — | No item-specific description on source |
| Bloody Mary Mezcal | 11.00 | — | No item-specific description on source |
| Jamaiquito | 11.00 | — | No item-specific description on source |
| Cura La Cruda | 11.00 | — | No item-specific description on source |

## Design-system rule
One full-width text column, then one nonwrapping price/action rail; price left, action right on same centerline. Use OidoLinePriceRail with stable 112px trailing control slot, 12px gap, 44px height, 20px semibold tabular price. Text left-aligned even when short; no right-align inheritance, no reserved description space if absent. No description ellipsis or invented text to fit. OidoAddAction 44px hit/40px disc, same alignment as collapsed QuantityControl; configured items preserve dialog action, simple item increments, selected count uses independent stepper; unavailable at zero uses disabled minus and separate status, existing stale quantity may decrement only. Bundle delta is a distinct OidoQuickAddonRow: inline sign/action text and nonwrapping signed amount right; no standalone higher-priced Michelada upsell if bundle offer applies. Basket uses extended line total; menu and recommendations use unit price; multiple configured variants keep distinct keys. No forced price rail on payment or staff financial summary (OidoAmountRow). No trailing separator within group; retain necessary between-row lines. No change to authoritative pricing or purchase math.
 
Native Menu item jEIijHgU5 Available/Added/Unavailable now inherit price/action frame; native basket WKYrdUboy and quick addon x_BpWpwoK already follow their distinct rail. Runtime Home menu, basket and recommendations; Scenario ItemRow and BasketLine. Existing modifier counted rows remain inline stepper pattern. Native missing-description specimen and larger currency/localized visual stress not fully verified.
 
## Evidence
- Final Home menu 320 https://framerusercontent.com/screenshots/on-demand/912015d0-334f-400b-a2a5-b45b889e695b.jpg ; 390 https://framerusercontent.com/screenshots/on-demand/fd9e002b-4d29-4554-aecd-e24741a3f5df.jpg
- Home selected bundle https://framerusercontent.com/screenshots/on-demand/576a05eb-3905-4945-861a-4dfb8999fea1.jpg ; 320 unselected https://framerusercontent.com/screenshots/on-demand/75363939-567f-4dff-9e8c-874796f6c690.jpg ; multiple https://framerusercontent.com/screenshots/on-demand/62fd8e47-d269-4e09-890c-968110e006b0.jpg (before last icon geometry correction)
- Review menu https://framerusercontent.com/screenshots/on-demand/4838219c-bb22-4597-b396-4da43cb676d0.jpg ; review basket https://framerusercontent.com/screenshots/on-demand/4a59608e-645e-4a02-994e-2f40d7d8dd30.jpg
- Native available https://framerusercontent.com/screenshots/on-demand/d8c0be23-0f80-4f24-b77b-92a5b05dfee8.jpg ; added https://framerusercontent.com/screenshots/on-demand/65b4339b-ef9b-4b39-8810-4dff30c11dda.jpg ; unavailable https://framerusercontent.com/screenshots/on-demand/75c492fc-1648-4ae5-98be-5d68a198c4c6.jpg
- Actual Lab 86/86 logic https://framerusercontent.com/screenshots/on-demand/cd67a86f-d060-4f19-b76e-46339ec42d09.jpg before final review-only disabled glyph update. Home import OidoHeader diagnostic persists, Tokens and Scenario clean at final writes. No live device interaction, all 40 cards not individually visually rendered, no production publish. 
## Acceptance
Compare every actual consumer at 320/390/430/768, short and long EN/ES/CA names, absent and multi-line descriptions, price with decimal comma and larger amounts, 0/1/99/disabled quantities, multiple configurations, sold out and stale cart, add/remove bundle delta. Check y-center of price and action within 2px, no horizontal overflow, stable price left and action right, 44px touch targets, focus/press/zero-to-one transition, no text reflow from changing action, exact merchant copy and preserved amount. Do not mark accepted from screenshots or deterministic checks alone.
