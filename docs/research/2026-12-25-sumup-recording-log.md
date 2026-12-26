# SumUp field test · recording log · 25 December 2026

[Benchmark and first 14 cases](2026-12-24-sumup-field-benchmark.md) · OIDO-5

**Decision for Oído.** Start with a cashier returning to the correct open bill. In the demo a different, much larger order was the first search result. The operator selected the second order, cancelled the card attempt and recovered the original bill. An open order, a payment attempt and a settled sale need distinct identities and states. The demo shows the screen outcome only.

## Coverage

Reviewed one frame at every whole second including the last partial second, plus both audio tracks. V1 IMG_7022.mp4 spans 194.6 s (195 samples), V2 IMG_7024.mp4 spans 15.77 s (16 samples). Both run at 30 fps. This covers 211 time points out of 6,311 frames. Shorter transitions may fall between samples. Times below are inclusive integer seconds from the start of each file. Adjacent samples with the same task are grouped. A visible control does not establish a successful operation. Mixed demo data, no evidence of real settlement. No raw media included.

## Menu map · reviewed 26 December

Use the section names to find the workflow. The [grouped recording log](#v1--operator-path-and-spanish-ui) below gives the evidence windows. **Seen** means visible in IMG_7022, including unopened rows. Links describe SumUp’s published behavior in Spain. Desktop, app and tablet paths can differ. The exact demo plan and software version are unknown. IMG_7024 is advertising only.

### Selling and finding a bill

| Area | Seen | What the documentation adds |
|---|---|---|
| Plano del espacio | Numbered tiles, elapsed time on Mesa 25. Select a free table for an empty basket or an occupied one for its bill. | [Floor plan](https://help.sumup.com/es-ES/articles/59qGomREx32OfMfV7HvWnH) covers creating, arranging and removing tables under TPV Plus. No table merge, transfer or deletion tested. |
| Checkout | Photo grid, horizontal categories, search and edit. Basket header has table, order ID, Tomar aquí, keypad, trash and overflow. Pizza has quantity, variant, discount, note and running price. Cash and card are direct actions. | [Order type](https://help.sumup.com/es-ES/articles/58dOVySPiAaE7JAeYKpvTv-configurar-opcion-para-consumir-en-el-local-o-para-llevar) exposes dine-in or takeaway in checkout overflow when enabled. [Multiple orders](https://help.sumup.com/es-ES/articles/Tlhm6Phrqa7sFAW2XWrDP) documents saving, reopening and synchronization. The video proves retrieval on one screen. |
| Open orders | Search by order, product or amount, Nuevo pedido, dates, distinct IDs, tables and totals. W-725 restored from the second row. | Verify sync independently on two registers. The list position is unsafe as an identifier. |
| Split | Perfil → Proceso de compra → Pagos divididos has a master switch and three method switches. Productos has a Plus badge. | [Split flow](https://help.sumup.com/es-ES/articles/5WnfPRzSgK2gbeJ7jQq5rC-divide-pagos-con-varias-formas-de-pago-para-una-unica-venta) starts from the arrow by Efectivo → Dividir. Choose amount, number of shares or items. Remaining balance updates as payments succeed. No split completed on camera. |

### Perfil

| Group | Visible controls | Scope and evidence |
|---|---|---|
| Account and support | Cambiar usuario, Asistencia prioritaria 24/7, Ayuda (Prio) | No switch or support request performed. |
| Datos del negocio · Planes y comisiones | Empleados · Tus planes | [Employees](https://help.sumup.com/es-ES/articles/56iouwpFNrV9xCFiWfSjLZ-employee-profiles) have individual access and role permissions. The demo does not identify who can refund or close a shift. |
| Formas de pago | Datáfono, Pagos en efectivo, Otros pagos (Plus), Enlaces de pago | [Other payments](https://help.sumup.com/es-ES/articles/2kAVjqkp887y18U0jjW3xK-registrar-otras-formas-de-pago-para-pagos-recibidos-fuera-de-sumup) records an external tender such as a transfer. [Payment links](https://help.sumup.com/es-ES/articles/2rTTr92lUebQ3nY9jAAy5m-usar-enlaces-de-pago) request remote payment. A recorded external payment and a link awaiting payment require different statuses. |
| Proceso de compra | Pagos divididos, Propinas | [Tips](https://help.sumup.com/es-ES/articles/636QHlMBt0BwjGuxOHr28X-propinas) are processed with business proceeds. No tip selection or allocation shown. |
| Pedidos | Tipos de pedidos, Pedidos múltiples, Gestión de tiempos (Nuevo) | The first two connect to checkout above. The timing submenu was never opened. Its exact rules remain unknown. |
| Accesorios | Ajustes de impresión, Escáner de códigos de barras (Plus) | [Order tickets](https://help.sumup.com/es-ES/articles/7e0T51o9BK4VVxmaKAxTyp-gestionar-la-impresora-de-tickets-de-pedidos) can route by category to different printers after parking or payment. [Scanner](https://help.sumup.com/es-ES/articles/11a9QFDwS80Lq4eqyDVq4W-escaner-de-codigos-de-barras) adds a product to the basket. No hardware configuration tested. |

### Catálogo

| Branch | Contents in the demo | Additional behavior or limit |
|---|---|---|
| Productos | Add, search by name, sort, filter, image, price or variant count, Mostrado en línea. Bonsai €0.01, Café €1.80, Café solo €1.10, Cámara vigilancia €49.99, Camisa. Later scroll includes Fanta, Fanta naranja and phones. Explorar points to services. | [Catalog](https://help.sumup.com/es-ES/articles/2hqYANyjlefUVDwUMBQ9Wq) separates products and services. Visibility is a label here. Guest availability was never checked. |
| Servicios | Empty state offers creation or conversion. Image, name, fixed pricing, IVA, 45 min duration, before/after margins, category, color, description, business/client location, search preview and edit. | [Service editor](https://help.sumup.com/es-ES/articles/5lYN3KTrMPAl9fuk3YZDol-a%25C3%25B1adir-servicios-al-catalogo-de-servicios) supports up to seven images and duration per bookable variant. **Conversion removes extras, container deposits, options, takeaway pricing and inventory.** No conversion or saved service shown. |
| Categorías | Visible counts include Actividades 14, Alarmas 1, Bebidas 5, Bonsai 1, Comidas 6, Cosméticos 1, copas 4. Another short label is unclear. Row overflow visible. | [Categories](https://help.sumup.com/es-ES/articles/56SB5i9gST1S60luVVMR37-organizar-productos-en-categorias) organize checkout shelves. Counts are for this demo only. Hidden rows and full dish lists cannot be reconstructed. |
| Inventario | Search, Todos, Pocas existencias, Agotado, Con seguimiento, clipped Sin se… filter. Bonsai stock 30, warning threshold 0, save. | Stock is managed in the catalog. No evidence that zero blocks sales or changing the threshold updates guest menus. |
| Modificadores | Conjuntos de extras and Todos los extras. Example toppings, Alcohol, Arreglos y Accesorios Florales, Salsas, Topping. Sauces include ketchup, mayonnaise, barbecue and mustard. Searchable extras include Bacon €1.20 and Barbacoa €0.50. Delete warning covers all linked sets and checkout. | [Extras](https://help.sumup.com/es-ES/articles/7BHPeATXa7dCYlymAQiAdA-crear-extras) customize an item during checkout. No confirmed deletion. |
| Conjuntos de opciones | Zumos, Alergias, Color, Size. Examples include orange/pear/apple, peanuts/almonds, Black/Red/Blue/Orange and Small through XL. | [Variants](https://help.sumup.com/es-ES/articles/D3Rq3LkfaPAMo1uaJvEVs) allow individual name/price or combinations across dimensions. A merchant-defined allergy option cannot establish ingredient safety. |
| Depósitos (Plus) | Sidebar row for container deposits. | [Container deposits](https://help.sumup.com/es-ES/articles/1hZQ40Z854HgUohsZirFlT-articulos-cobrar-y-reembolsar-depositos-de-envases) can be charged and refunded for returnable packaging. No return demonstrated. |
| Descuentos | Sidebar entry partly visible during scroll. Añadir descuento also appears on Pizza. | [Sales report](https://help.sumup.com/es-ES/articles/1br5lK4GCnWFYJ84SE83dp-mi-informe-de-ventas) accounts for discounts. Preset rules, stacking and permissions remain unverified on this version. |

### Bookings, cash and reporting

| Section | Seen | Documented extension |
|---|---|---|
| Bookings | Resumen, Calendario, Ajustes, Novedades. Hoy, month selector, calendar grid, Añadir, Cita and Franja horaria. Only the calendar and action menu are demonstrated. | [Bookings setup](https://help.sumup.com/es-ES/articles/6GembshgcVeKLylRyEynyR-configuracion-sumup-bookings) confirms business name and location, availability and services exposed to customers. The other tabs, booking confirmation and cancellation need a separate walkthrough. |
| Gestión de la caja | Actual shows available cash, opening balance, opening time, deposit, withdrawal and close. Informes Z has a monthly list. Informes X offers optional comment, Crear, Caja actual, Creado por ti and Creado por otros. | [Register management](https://help.sumup.com/es-ES/articles/5bJCay0Xfpqgb76hHHOjE6) covers all tenders under TPV Plus. [Cash tracking](https://help.sumup.com/es-ES/articles/5tfuRSzk9cd2IYBQSeQnnx) concerns cash movements. [X and Z comparison, US Spanish edition](https://help.sumup.com/es-US/articles/LZwliMLJLXxWff9nTYy4F-article-whats-the-difference-between-x-report-and-z-report) explains an interim snapshot versus a close-generated record. Confirm local details before relying on them in Spain. |
| Ventas | Daily total, search, filter, date groups, item summary, status, time and amount. Detail shows Reembolso, Recibo, lines, total, included tax and Pagos with cash amount and reference. | [Sales history](https://help.sumup.com/es-ES/articles/25bJtcE51JL4r3p3o60Bm4-historial-ventas) includes externally recorded payments. The cancellation becomes Error in the list. No refund or receipt delivery demonstrated. |
| Informes → Estadísticas | Hoy, Ayer, Esta semana, Este mes, Personalizado. Sales, sale count, units, average, refunds, discounts, best sellers, peak period, tender mix and QR for more detail. Today shows 1 sale and 5 units. Later chart shows 53 cash, 8 card and 1 other payment. | [Statistics](https://help.sumup.com/es-ES/articles/7pCkBDH2rQwoZJgmBc8Ddt-estadisticas-de-ventas) describes daily indicators. Payment counts need separate denominators from orders and units, especially after splitting. |
| Informes → Ingresos | Tab visible only. | [Income report](https://help.sumup.com/es-ES/articles/7zi3nFMMLXYh7tZrFmrHM1) covers daily sales, IVA, tenders, staff, categories and gift cards, with PDF export. Exact tablet controls unknown. |
| Retail display | IMG_7024 advertises 1.49% and €0 monthly. | [Spain prices](https://www.sumup.com/es-es/precios/) identifies a pay-as-you-go offer. Do not assign all Plus features to that rate or infer the device subscription. |

### Oído acceptance additions · proposed, pending execution

| Priority and related case | Fixture and expected outcome |
|---|---|
| P0 · SU-T15 / SU-T19 | Two registers open W-725 for €78.54. A settles €30. B must refresh before collecting more than €48.54. Cancel the second attempt, restore the balance and keep the first receipt. Settle once. Report one sale, two successful tenders and one cancelled attempt. |
| P0 before conversion · SU-T17 | Import a product with stock, options, extras, container deposit and takeaway price. Show a field-by-field impact preview before conversion. Back preserves every field. Confirm creates one service, retains historical sale lines and does not silently erase the source. |
| P0 before kitchen routing · SU-T19 | Park a food and drink order. Disconnect one printer, restore it, then pay. Retry only the failed station. No duplicate preparation ticket, charge or receipt. Label a manual reprint. |
| P1 · SU-T18 / SU-T20 | Sell two returnable containers, return one and retry the return. Exactly one deposit remains outstanding. Reconcile merchandise, deposit and refund separately. |

**Remaining evidence gaps.** Capture the lower profile settings, full category list, timing controls, discount rules, service conversion confirmation, non-calendar Bookings tabs and Ingresos detail. Use an isolated test account for checkout and hardware checks. No change to production behavior or test status is implied.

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
| 45–49 | Perfil loads, Cambiar usuario, support, Empleados and Tus planes. |
| 50–53 | Formas de pago → Datáfono, Pagos en efectivo, Otros pagos (badge aligned here), Enlaces de pago. Entitlements unverified. |
| 54–58 | Proceso de compra → Pagos divididos, Propinas. Pedidos → Tipos de pedidos, Pedidos múltiples, Gestión de tiempos (Nuevo). Accesorios includes printing and barcode scanning. |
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
| 108–110 | Conjuntos de opciones, including Zumos, Alergias, Color and Size. Reusable options distinguished from checkout extras. |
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
| 159–164 | Loading then accepted sale detail with product lines, Pagos, Reembolso, Recibo. Neither refund nor reprint executed. |
| 165–168 | Back to sales list. |
| 169–172 | Informes loads. Hoy €64.39, consistent with accepted cash sale. |
| 173–175 | Loading then Ayer €1,152. |
| 176–177 | Esta semana €1,216.39, equal to displayed today plus yesterday. |
| 178–181 | Este mes then Personalizado date picker. |
| 182–185 | Productos más vendidos, Periodo de más actividad, Formas de pago. |
| 186–192 | Catálogo → Productos. Scroll through the product list. |
| 193–194 | Gestión de la caja → Actual. |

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
