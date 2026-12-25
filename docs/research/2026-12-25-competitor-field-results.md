# Competitor field results · 25 December 2026

**Priority decision.** Check the sellable menu before accepting a guest order. The same venue has a €0.60 difference on a two-piece dish, and Oído allows a second €1 choice with no named topping. These are separate questions for the owner. Keep the existing authority for prices and do not import a competitor’s prices automatically.

## Evidence register

Two competitor systems were identified in this batch. Ágora POS and SmartMenu are surfaces of one system. Oído is the comparison product. Hardware advertising is separate from task execution.

| Source | Coverage | What was demonstrated | Open question |
|---|---|---|---|
| SumUp POS · IMG_7022.mp4 · 194.60 s | 195 whole-second samples and edited foreground transcript | €64.39 cash demo, lookup of W-725 alongside W-728, €78.54 card cancellation and return to the same bill. Sales list reduced cancellation to Error. | No real settlement, split execution, refund, print delivery or explicit park action established. |
| SumUp retail loop · IMG_7024.mp4 · 15.77 s | 16 whole-second samples and edited foreground transcript | Terminal and TPV Lite positioning, advertised fees | No checkout, validated quote or fiscal verification. |
| Ágora POS · IMG_6489.mp4 · 19.47 s | Prior samples only | About 8–12 s, password prompt then floor plan | No proof of credential validity or elapsed task time. |
| Ágora administration · IMG_6494.mp4 · 50.33 s | Prior samples only | Desktop at ~5 s, blank window ~10–15 s, admin sign-in ~20 s, dashboard ~35 s, reports ~45 s | Cause of transition and loading time unverified. |
| Ágora administration · IMG_6495.mp4 · 36.30 s | Prior samples only | Tools, administration and reports directory ~0–33 s | Visible destinations do not confirm permissions or report accuracy. |
| Oído Till · IMG_6496.mp4 · 86.90 s | Prior samples only | Owner console ~8.7 s, Today ~17.4 s, Till ~26 s, wrong-code and missing-code states ~43 and ~85 s. No successful Till entry seen. | OIDO-29 blocked. Separate missing provisioning from invalid credentials. |

The [SumUp log](2026-12-25-sumup-recording-log.md) covers 0–194 and 0–15 without missing or duplicated whole seconds. Its transcript marks uncertainty. The four December 15 originals were unavailable for replay. Their 193 seconds are represented by [prior field notes](https://linear.app/oidoo/issue/OIDO-5#comment-9737605d-3ce3-4ec4-ad6b-07a1ee284b9d) and [Till evidence](https://linear.app/oidoo/issue/OIDO-29). No transcript or continuous visual coverage claimed for those four. Keep credentials, raw frames and table links out of Git.

## Same-venue browser test · 25 December

Opened the guest menus linked from the field notes. Used only navigation and unsaved customization. No basket addition, order, staff login or payment. The table context and languages differ. Prices below describe what each surface displayed at test time.

| Test | Result | Interpretation |
|---|---|---|
| AG-01 · SmartMenu English | 14 category links including ESPECIAL FIN DE SEMANA, versus 13 recorded on Dec 15. Opened STARTERS, returned to the menu, opened SPECIALS and QUESADILLAS 2ud (category 23, product 1141). | Count is session-specific. Category availability and locale must be checked before inferring an import omission. |
| AG-02 · SmartMenu item | €7.50. Eleven named extras. Beans, jalapeños and pico de gallo €2 each. Guacamole, mushrooms, pastor, carnaza, cochinita and birria €2.50 each. Carne asada and lengua €3 each. Displayed “Allergen free”. | The label is observed UI copy only. Never infer ingredient safety from an empty field or copy an unverified claim. |
| OI-01 · Oído Spanish | Eight category controls. Opened QUESADILLAS, 2 UNDS., €6.90. Five optional €1 controls. Four labels are Cochinita, Carnaza, Setas al Pastor and De dia. The fifth reads “Añade un topping de la carta por 1€”. | The prompt behaves like a priced item. Whether a generic extra is intentional is unknown. |
| OI-02 · Cumulative selection | Select prompt alone → €7.90. Also select Cochinita → €8.90. Close and reopen → €6.90. | Confirmed additive preview and discarded unsaved choices. No charge occurred. |
| OI-03 · Control run | Cochinita alone → €7.90. Increase quantity to 2 → €15.80. Close → same table and disabled empty basket action. | Named extra scales with quantity. The extra €1 in OI-02 is attributable to the prompt, independent of quantity. |
| AG-03 · Nachos | SmartMenu listed full cheese and pico de gallo nachos €17 and half €10. | No equivalent portion verified in this Oído run. Do not equate a drinks pack with a standalone dish. |

### Acceptance decisions

1. **OIDO-6 · catalog review.** Preserve source phrase, amount, SKU, portion and provenance. Flag an instruction carrying a price alongside named toppings. The owner chooses instruction, distinct generic extra with fulfillment details, or unresolved. Keep the affected edit in draft while unresolved. Never silently remove a legitimate extra or overwrite a live price.
2. **OIDO-7 / OIDO-21 · guest and kitchen.** If the owner confirms instruction-only, render it as help. It contributes zero cents and sends no modifier. With the current €6.90 fixture one Cochinita yields €7.90, two portions €15.80. If a distinct generic extra is confirmed, require an unambiguous kitchen selection and explicit combination rules. Verify edit, remove, language switch, back, reload and receipt totals in isolation.
3. **OIDO-8 / OIDO-9 · staff.** Preserve spatial table lookup and direct return. The earlier Ágora stills show over 25 expanded actions across kitchen dispatch, ticket changes, promotions, printing, drawer and shifts. Expose relevant actions by task and permission. For a cancelled payment preserve the selected unpaid bill. For unknown status block repeat collection until reconciliation.
4. **OIDO-29 · access.** Test absent, invalid and revoked codes separately from authorized owner provisioning on the same terminal. No owner bypass. A simulated cashier session does not close this gate.

## What has actually passed

[SumUp cases 01–14](2026-12-24-sumup-field-benchmark.md) and [15–20](2026-12-25-sumup-recording-log.md) specify 20 Oído scenarios. The [Framer draft](https://framer.com/projects/Ggw34TThApU5srWxdeBs?node=TxK3vtWH6) addresses parts of SU-T04/06/07/15/19. [OIDO-9 checkpoint](https://linear.app/oidoo/issue/OIDO-9#comment-c8795169-4668-40f6-a671-9e175cc0096b) records 24 isolated logic assertions and three breakpoint reviews. Those checks do not cover a real terminal, server persistence, receipt delivery or refunds. The live browser results above cover guest preview only.
