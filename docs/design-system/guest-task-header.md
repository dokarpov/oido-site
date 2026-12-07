# Guest task header — Oído R01.13
7 December 2026 · user correction IMG_5823 · candidate, pending optical approval

## Decision
The arrow's hit area is not a visual column. Align the actual arrow stroke with the content left edge; title immediately follows the visual icon. Preserve task context, existing navigation and the approved Funnel typography. No global brand header or separate back row on focused guest surfaces.

## Canonical implementation
Framer candidate: https://framer.com/projects/8rcVac4LFrRY4pIvMAz4
Runtime: OidoTokens.tsx exports OidoTaskHeader(title, backLabel, onBack). Home OidoLab uses it for Cart, History, Repeat/edit, VisitPayment; OidoScenario uses it for basket/edit and orders. All six former header layouts replaced. Native master https://framer.com/projects/8rcVac4LFrRY4pIvMAz4?node=AHZiSu1G8, Title string and Back event; state gallery https://framer.com/projects/8rcVac4LFrRY4pIvMAz4?node=DXtDtn5rv.
Visual geometry: 24px icon box; 44x44px hit area; hit extends 10px into existing left gutter; title starts 34px after content edge, approximately 10px after icon box; no additional flex gap; 12px bottom padding and existing 1px neutral line. Funnel Display weight 600, 26–32px responsive, line height 1.15. Runtime heading wraps, native master currently fixed-height visual specimen. Do not copy negative margins to containers lacking gutter or clipping them. Native master action exposed, actual consumer navigation belongs to runtime callback. Do not expose internal QA order IDs on guest repeat/edit. Preserve payment, ordering, catalogue, add-ons and financial rules.

## Acceptance
- Compare visible glyph edge (not hit frame) with content axis at 320, 390, 430, tablet and desktop; target optical offset <=3px, title gap 8–12px from visible icon box.
- Verify hit target remains 44x44 without overlap, clipped focus or accidental title activation. Keyboard focus, pressed feedback, back history and scroll restoration; dirty edit preserves draft, busy payment cannot leave via existing guard.
- Test long localized title EN/ES/CA, zoom, short viewport, reduced motion; no clipping or collisions. Keep existing typography and neutral divider.
- Compare actual Home and review consumers to native specimen; no extra progress bars/IDs/history or new navigation functions. A static image is not runtime interaction acceptance.

## Evidence
Actual renders inspected: [My orders 390](https://framerusercontent.com/screenshots/on-demand/6842ced8-3066-4612-b31d-017bac858282.jpg), [My orders 320](https://framerusercontent.com/screenshots/on-demand/e05df507-f4d7-4b96-88df-746d6e701453.jpg), [basket 390](https://framerusercontent.com/screenshots/on-demand/c745efeb-11b7-4092-a60b-33eecc8427c9.jpg), [repeat 320](https://framerusercontent.com/screenshots/on-demand/a71b4dbe-561f-4f2d-ade4-60c99f76e65e.jpg), [bill 390](https://framerusercontent.com/screenshots/on-demand/50c0dd22-91c5-4dba-8e3a-5297b9a0504e.jpg), [review orders](https://framerusercontent.com/screenshots/on-demand/bc554dcf-1e0e-4b9f-ab10-7ec58d916438.jpg), [native gallery](https://framerusercontent.com/screenshots/on-demand/2aa852ad-8e0a-4f44-8d6b-a0e06994162b.jpg).
Existing 83/83 deterministic business logic checks passed after shared header extraction; last repeat change removes QA copy only. OidoTokens and OidoScenario reported no diagnostics at write; OidoLab still reports existing OidoHeader.tsx resolution issue. Home fixtures restored. Actual runtime hit/focus, translations, native long-title adaptation, remaining payment screens, physical Safari and independent release review not verified. Original project untouched, no publish.
