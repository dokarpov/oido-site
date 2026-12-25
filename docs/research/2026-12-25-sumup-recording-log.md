# SumUp field test · recording log · 25 December 2026

[Benchmark and first 14 cases](2026-12-24-sumup-field-benchmark.md) · OIDO-5

**Decision for Oído.** Start with a cashier returning to the correct open bill. In the demo a different, much larger order was the first search result. The operator selected the second order, cancelled the card attempt and recovered the original bill. An open order, a payment attempt and a settled sale need distinct identities and states. The demo shows the screen outcome only.

## Coverage

Reviewed one frame at every whole second including the last partial second, plus both audio tracks. V1 IMG_7022.mp4 spans 194.6 s (195 samples), V2 IMG_7024.mp4 spans 15.77 s (16 samples). Both run at 30 fps. This covers 211 time points out of 6,311 frames. Shorter transitions may fall between samples. Times below are inclusive integer seconds from the start of each file. Adjacent samples with the same task are grouped. A visible control does not establish a successful operation. Mixed demo data, no evidence of real settlement. No raw media included.

## V1 · operator path and Spanish UI

| Seconds | Visible state or action |
|---|---|
| 0–3 | Product grid, search/edit and horizontal categories left. Todos, Actividades, Alarmas, Bebidas, Bonsai, Comidas, Cosmet… visible across the strip. Mesa 3 / W-727 / Tomar aquí on right. Café solo €1.10. |
| 4–5 | Fanta €2.20 added, total €3.30. |
| 6–7 | Two cafés on one line €2.20. |
| 8–9 | Cámara vigilancia €49.99 brings basket to €54.39. |
| 10–13 | Drinks, sparse/blank grid, drinks again. Basket remains. Cause of blank state unclear. |
| 14–15 | Comidas, Pizza selected. |
| 16–17 | Pizza sheet with quantity, Estándar €10 / Con bebida €14, Añadir descuento, Nota del producto, Precio total, Añadir a la cesta. |
| 18–19 | €64.39 total. Aparcar pedido, Efectivo, Tarjeta. Increase matches standard pizza. |
| 20–21 | Procesando and transition to cash. |
| 22–24 | Pago en efectivo, zero amount, keypad including 00 and delete. |
| 25–27 | Partial input then €12,284.71 received, €12,220.32 change, Cobrar. Arithmetic balances but implausible input passes through. |
| 28–34 | Transacción realizada, Enviar recibo, Hecho. No proof of receipt delivery. |
| 35–37 | Plano del espacio, numbered tables, elapsed time on 25, loading. |
| 38–40 | Gestión de la caja → Actual, €504,086.88, Depositar efectivo, Retirar efectivo, Cerrar caja. |
| 41–42 | Informes Z list, diciembre 2026. |
| 43–44 | Informes X → Crear un informe X, Comentario (opcional), Crear, Caja actual. Copy says snapshot since opening without closing the drawer. No report created on camera. |
| 45–49 | Perfil loads, Empleados and settings. |
| 50–53 | Formas de pago → Datáfono, Pagos en efectivo, Otros pagos (badge aligned here), Enlaces de pago. Entitlements unverified. |
| 54–58 | Proceso de compra → Pagos divididos, Propinas. Pedidos → Tipos de pedidos, Pedidos múltiples, Gestión de tiempos (Nuevo). |
| 59–61 | Pagos divididos → Cantidades personalizadas, A partes iguales, Productos (Plus). Return. No split executed. |
| 62–63 | Cash reports again. |
| 64–66 | Catálogo → Productos. Search, sort, filter, Mostrado en línea, Los servicios tienen su propio sitio. |
| 67–70 | Servicios empty. Añadir servicio or Convertir productos en servicios. |
| 71–73 | Loading, service form with image, Nombre (Sesión de yoga example), Tipo de precio, Fijo, price and IVA. |
| 74–76 | Duración 0 hours 45 minutes. Margen de tiempo before and after the service, category, colors. |
| 77–81 | Descripción del servicio, Ubicación → Tu negocio or Ubicación del cliente, search preview/edit. |
| 82–85 | Empty services view again. No persisted service or conversion demonstrated. |
| 86–88 | Categorías with counts. |
| 89–92 | Inventario loads then filters appear. |
| 93 | Bonsai stock editor, 30 and Pocas existencias threshold 0, quantity control, Guardar. |
| 94–95 | Inventory again. No confirmed saved change. |
| 96–100 | Modificadores → Conjuntos de extras, including Alcohol, Arreglos y Accesorios Florales, Salsas, Topping. |
| 101 | Todos los extras and search. |
| 102–103 | Eliminar extra warns of removal from all sets and checkout. Cancelar / Eliminar. |
| 104–107 | Returns to list. Cannot determine deletion from dismissal. |
| 108–110 | Conjuntos de opciones, including toppings, Color and Size. Reusable options distinguished from checkout extras. |
| 111–114 | Gestión de la caja again. |
| 115–117 | Calendar month, Resumen, Calendario, Ajustes, Novedades. Add menu includes Cita and Franja horaria. No booking completed. |
| 118–123 | Floor plan and table selection. |
| 124–125 | Empty table then back to floor. |
| 126–129 | Mesa 25, Importe personalizado €78.54, back to floor. |
| 130–131 | Mesa 14 opens empty. |
| 132–133 | Chalet lujos, Horas €820, Día €18,000, Semana €80,000. |
| 134–135 | Item in basket. |
| 136–138 | Search by order, item or amount. Nuevo pedido. Mesa 14 W-728 €820 (23 Dec) and Mesa 25 W-725 €78.54 (17 Dec). Operator selects second row. |
| 139–141 | €78.54 bill restored. Switching and retrieval observed. Explicit use of Aparcar pedido remains unproven. |
| 142–145 | Pago, card prompt for €78.54. |
| 146–152 | English cancellation identifies user cancellation and says card was not charged. Dismiss. Separate Spanish printer notification. |
| 153–154 | Same €78.54 bill again. No second charge seen. |
| 155–158 | Ventas distinguishes Error €78.54 from Aceptado €64.39. Loss of cancellation detail in the list can confuse staff. |
| 159–164 | Loading then accepted sale detail with product lines, Pagos, Devolución, Recibo. Neither refund nor reprint executed. |
| 165–168 | Back to sales list. |
| 169–172 | Informes loads. Hoy €64.39, consistent with accepted cash sale. |
| 173–175 | Loading then Ayer €1,152. |
| 176–177 | Esta semana €1,216.39, equal to displayed today plus yesterday. |
| 178–181 | Este mes then Personalizado date picker. |
| 182–185 | Productos más vendidos, Periodo de más actividad, Formas de pago. |
| 186–192 | Product ranking/list. |
| 193–194 | Navigation drawer. |

## V2 · retail display

| Seconds | Visible state |
|---|---|
| 0–1 | Terminal branding. |
| 2–3 | TPV Lite, small fiscal badge partly legible. |
| 4–6 | Soluciones de pago para tu negocio. |
| 7–9 | Advertised 1,49 % por transacción and 0 € de costes mensuales. |
| 10–15 | Brand loop. No POS interaction. |

The display does not establish applicable pricing, hardware model for the spoken amount, fiscal compliance or total cost.

## Listening transcript

Approximate offsets in seconds. A and B distinguish foreground voices, with uncertain attribution during overlap. Lightly edited for repetitions and acknowledgements. Brackets indicate uncertainty or omitted personal information. Background conversations excluded.

| V1 | Foreground speech |
|---|---|
| 0–10 | A “Search. New one. Uh-huh. Yeah. It’s good.” |
| 10–20 | A “And look, they, they put it with Media Markt. Uh-huh. Yeah.” |
| 20–30 | B “Efectivo, tarjeta.” A “Uh-huh. Pago en efectivo.” |
| 30–40 | A “Mm-hmm.” B “We already have this. We need to put it like … you know … like, like how we have it. Just look at everything, okay?” |
| 40–50 | A “Uh-huh.” B “This is informes.” A “Uh-huh.” B “This is like … the perfil de empleados.” |
| 50–60 | B “Datáfono, pagos en efectivo, otros pagos … pagos divididos.” [acknowledgement] |
| 60–70 | B “It’s settings … después esto … catálogo, productos, servicios.” A “Ajá, servicios.” B “Añadir servicio.” |
| 70–82 | B “This is like for [name] … like massage or whatever.” A “Uh-huh … colors … like customization, design.” [overlap] |
| 82–90 | B “Then … categorías, bebidas … inventario.” |
| 90–100 | B “This is all your, your stuff you have. How many bonsais we have … modificaciones, toppings, alcohol, arreglos.” |
| 100–110 | A “¿Todas las opciones a la izquierda?” B “¿Cuáles?” A “En menú … en el menú, calendario y … [agenda?]” |
| 110–120 | B “Sí … I’m … sí. I already did that. Calendario … plan de …” |
| 120–130 | B “This is how you, you plan your space … a ver, let’s see.” A “Y este es mesa … una mesa.” |
| 130–140 | B “[si quieren?] … yeah, añadir a cesta … you have this [bell/bill?] that marks what, what you have.” A “Nuevo pedido.” |
| 140–150 | B “Tarjeta.” A “Ajá.” [beep, crowd] |
| 150–160 | “Ventas.” “Ajá.” |
| 160–170 | “Todo.” |
| 170–180 | A “Informes.” B “Informes, hoy …” A “Productos más vendidos.” B “I’m gonna tell it to put everything …” |
| 180–194.6 | B “that this, this has, you know? … like all of it … that SumUp has.” A “The UX is good.” B “Yeah, it’s amazing.” A “It’s exactly what I would do … how it’s organized.” B “Yeah, okay.” A “Okay.” |

| V2 | Foreground speech |
|---|---|
| 0–5 | Ambient store noise. |
| 5–10 | A “Like those stands?” B “Yeah.” A “And look, they sell products as well.” |
| 10–15.77 | B “Yeah, they make …” A “This is really …” B “It’s just twenty-nine.” |

The speakers explicitly discuss left-side navigation and praise organization. These are tester impressions. They do not prove demand for every feature. In Oído expose the relevant jobs by role, preserve the origin, and give each reversible screen a visible left-side destination such as “Back to open orders”. No second tab row. Keep review navigation separate.

## Additional Oído cases · all NOT_RUN

Use the parent suite’s isolated fixtures, permissions and evidence requirements. Each case below is a proposed Oído behavior. No live charges, refunds, drawer operations or destructive catalog edits.

| Case and owner | Reproduction and pass criteria |
|---|---|
| SU-T15 P0 · OIDO-8/9 · 126–158 | Open W-725, switch to W-728, search for €78.54 and select W-725. Confirm table, visit ID and amount before card. Cancel with confirmed no-charge. Restore W-725 unchanged and unpaid. Back restores search and scroll. Clear search and verify W-728 still €820. Repeat with equal amounts, reordered results and a stale revision. Bind payment to immutable bill ID and version. Unknown outcome blocks retry until reconciled. |
| SU-T16 P0 for cash · OIDO-9 · 38–44 | Open €100 float, accept €64.39 cash, deposit €20, withdraw €10. Authorized interim report shows €174.39 expected cash and €64.39 sales. It leaves shift open. Unauthorized close denied. Confirm close once, retry after timeout, verify one immutable closing record, operator, reason for any discrepancy and no duplicate movement. |
| SU-T17 P0 before services · OIDO-11 · 67–85, 115–117 | Create 45-minute service with 10 minutes before and 5 after. For a 10:00 appointment reserve 09:50–10:50 for practitioner. Reject overlapping buffer, allow adjacent interval. Require customer address only for off-site service. Back preserves draft or explicitly discards. Verify one saved service after reload and one booking across calendar and guest views. |
| SU-T18 P0 before shared extras · OIDO-17 · 89–110 | Link one extra to two sets. Lower stock from 2 to threshold 1 then 0. Check warning versus unavailability. Preview removal impact on both sets. Cancel changes nothing. Authorized removal updates both menus, prompts stale carts to reselect, preserves historical receipts. Reject concurrent oversell. |
| SU-T19 P0 · OIDO-9 · 146–168 | Show confirmed cancellation separately from decline and unknown. Open accepted €64.39 sale. Reissue receipt with printer unavailable, then recover. No new sale or refund. Unauthorized refund denied. Authorized partial refund €10 retried with same key posts once, leaves €54.39 refundable. Back restores sales filters. |
| SU-T20 P1 · OIDO-16 · 169–192 | Seed €1,152 yesterday and €64.39 today within one local week, no other accepted sales. Exclude €78.54 cancelled and €820 open. Verify €1,216.39 weekly, reconcile by tender and transaction IDs, drill to sale and back with range intact. Repeat across local midnight and week boundary, indicate stale data while loading. |
