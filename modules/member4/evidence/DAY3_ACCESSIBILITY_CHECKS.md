# Member 4 accessibility checks — 12 December 2026

Scope: comparator main content. Playwright ran the repository HTML, CSS, JavaScript and real catalogue through local request routing, with fixtures for error scenarios. Chrome 159.0.8154.59, headless desktop browser. These results are targeted regression evidence, not a completed conformance audit.

| Finding or decision | Verification and result | Relevant guidance | Remaining limitation |
| --- | --- | --- | --- |
| Remove deletes its own button; leaving focus there would lose the user's navigation position. | Enter/Space removal tested; focus returns to that product's selector. Remaining selections keep their original slots. PASS. | WCAG 2.4.3 Focus Order, Level A. | Test manually with screen readers and additional browsers. |
| Clear all hides its activated button and the table. | Clear-all emptied all slots, restored available choices, updated feedback and focused Product 1; subsequent Tab reached Product 2. PASS. | WCAG 2.4.3 Focus Order, Level A. | Targeted journey only; not all shared navigation audited. |
| Sticky row labels obscured product values on a narrow screen with enlarged text. | Initially FAIL at 320px/200% root text size. Made labels non-sticky below 45rem. Retest at 320/768/1280px and 100%/200% passed main-content overflow and last-cell visibility assertions. | WCAG 1.4.10 Reflow, Level AA. | Root-text enlargement and viewport resizing are proxies, not an actual browser zoom audit. Table scrolling does not exempt individual cells from reflow considerations. |
| Comparison table requires a two-dimensional relationship. | Retained semantic table; horizontal overflow stays in named focusable region; keyboard ArrowRight scroll tested. PASS. | W3C Reflow guidance allows two-dimensional scrolling for data tables where necessary. | Full-page overflow remains affected by shared footer widths. |
| Selection/removal/reset results need to be available without focusing a message. | Existing role=status region receives count and action messages. Text assertions passed; complete table is outside live region. | WCAG 4.1.3 Status Messages, Level AA. | Actual spoken announcements, timing and repetition have not been tested. |

## Evidence and reproduction

- Earlier interface: `day2-comparison.png`.
- Updated desktop and 320px mobile main-content captures: `day3-desktop.png`, `day3-mobile.png`.
- Reproducible browser checks: `../tests/compare.browser.cjs`; runtime setup in `../tests/README.md`.
- The captures exclude the shared header/footer. No WAVE report or automated conformance score is represented here.

## Guidance reviewed

W3C (n.d.) *Understanding SC 2.4.3: Focus Order (Level A).* Available at: https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html (Accessed: 12 December 2026).

W3C (n.d.) *Understanding SC 1.4.10: Reflow (Level AA).* Available at: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html (Accessed: 12 December 2026).

W3C (n.d.) *Understanding SC 4.1.3: Status Messages (Level AA).* Available at: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html (Accessed: 12 December 2026).

These Understanding documents explain the criteria; they are informative guidance rather than the normative WCAG specification.
