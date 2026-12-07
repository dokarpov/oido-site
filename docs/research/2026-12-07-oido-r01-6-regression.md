# Oído R01.6 — regression checkpoint, 7 December 2026
User screenshot IMG_5754: visible content through the gap above sticky category chips while scrolling. Editable candidate only: https://framer.com/projects/8rcVac4LFrRY4pIvMAz4?node=augiA20Il . Original untouched, no publish.

Implemented in existing OidoLab.tsx and OidoScenario.tsx: separate opaque sticky wrapper and horizontal inner scroller; removed top padding from scrollport with first-child spacing preserved; category switching corrects scroll position; removed independently animated review header and changing sticky offset. Actual initial Home and review renders inspected at phone, tablet and desktop. Isolated Chromium DOM geometry harness using the patched CSS: 18 viewport/locale combinations (320×568, 390×844, 430×932, 844×390, 768×1024, 1440×900; EN/ES/CA); 180/180 scroll position checks, last category reachable in all cases. This is not a full Framer runtime or Safari replay.

Acceptance Lab executed via actual OidoLab render. Before: 60/61, one grouping assertion failed because old fixture lacked visit/venue; real pickup grouping defect also identified. After: 74/74. Corrected fixture to include visit/venue; grouping only merges table orders with matching venue/table/visit, otherwise distinct order. Added 13 deterministic regression assertions (4 group isolation, 4 unavailable modifiers/repeat/edit, 5 search/recommendations/allergy). Added stock mapping Sprite/Coca-Cola Zero and quesadilla fixture links; repeat and edit revalidate available selected options. Search normalizes accents, multiword matches names and confirmed visible descriptions; missing-copy placeholder excluded. Recommendations rank unique current source products, exclude items already in current draft and sold-out; no new revenue or merchant endorsement claim. Edits preserve structured allergy note and mark its review pending on revision; staff acknowledgment still not implemented/tested end-to-end. White acknowledgement surface restored, removed green background of main scroll container; mobile status steps use current status and accessible progressbar instead of broken word wraps. No menu data or fonts changed in this iteration.

## Actual Framer evidence
- Baseline QA 60/61: https://framerusercontent.com/screenshots/on-demand/5638df41-3c76-4a9c-89de-22858d95d896.jpg
- Final QA 74/74: https://framerusercontent.com/screenshots/on-demand/1db6d414-982d-4d51-8209-c84cd2f830a4.jpg
- Home phone: https://framerusercontent.com/screenshots/on-demand/2dfe5f43-30f7-4be2-b164-9be5177f54b2.jpg
- Home tablet: https://framerusercontent.com/screenshots/on-demand/2ae82f29-fdb6-4e2b-b0dd-369d303587b3.jpg
- Home desktop: https://framerusercontent.com/screenshots/on-demand/ee94a59c-e903-4164-912c-d590a6e5e6df.jpg
- Configurator: https://framerusercontent.com/screenshots/on-demand/5962541f-f4b7-45a4-acdc-32238ec34afa.jpg
- Configured cart €15.99: https://framerusercontent.com/screenshots/on-demand/bed4370c-8bfa-4ba3-9c2c-ac61afbb32e8.jpg
- White sent state: https://framerusercontent.com/screenshots/on-demand/507b00af-cc00-4593-8fa9-29273e89b57d.jpg
- History: https://framerusercontent.com/screenshots/on-demand/8834c4a7-0bcc-448a-bf3f-f97e715e22d5.jpg
- Payment requested: https://framerusercontent.com/screenshots/on-demand/ad48f134-695b-4b49-864e-302758c36efe.jpg

## Open gates
Home start restored to Guest, normal menu, fixture false. Source saved/read back. Existing Framer module resolution diagnostics for OidoHeader.tsx / OidoTokens.tsx persist; actual renders succeeded. No real iPhone Safari scroll replay, live QR session, PSP/POS/receipt, role-to-role transaction, motion performance, all native component adoption or complete all-priority acceptance. Payment screenshot represents requested payment, not confirmed or unknown outcome. Do not mark P0 stages done. Continue with actual end-to-end runtime evidence, including allergy acknowledgment, analytics authority and all-role tests.
