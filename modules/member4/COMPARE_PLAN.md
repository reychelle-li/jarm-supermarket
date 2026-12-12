# Member 4 – Product Comparator plan

**Owner:** Member 4 · **Branch:** `feature/compare-page`
**Five working days:** 11–15 December 2026
**Review/submission buffer:** 16–17 December
**Deadline:** before 15:00 GMT / 16:00 Africa/Lagos, Friday 18 December 2026

## Scope and current baseline

Member 4 owns `compare.html`, `compare.js`, `compare.css`, testing evidence and the individual explanation of this contribution. The repository README allocates the Product Comparator to Member 4. At the start of 11 December these files did not exist; only empty example placeholders were present. Local main was at merge commit `34bc628` (PR #43); this is a local observation, not verification of current remote state.

Deliver a usable comparison journey for two or three products. Prioritise reliable functionality, accessibility and evidence over extra features. Preserve genuine dated commits; do not backdate or manufacture development history. Commit meaningful increments daily and push completed commits to GitHub. Local commits alone are not remote evidence.

## Implementation and integration

- Use HTML, CSS and vanilla JavaScript with the existing shared header/footer and global tokens. Keep the CSP and external deferred scripts; avoid inline handlers.
- Serve the repository root over HTTP. Load `../../assets/data/products.json`; use its product IDs and categories. Format GBP with `Intl.NumberFormat`.
- Native labelled selectors for three slots, with the third optional. Prevent duplicate selections and explain invalid choices.
- Use a real comparison table with a caption, column and row headers. Include price, pack size, availability, dietary information, allergens, may-contain information, certifications, nutrition basis and nutrient values.
- Give loading, empty and error states useful text. Announce selection updates without moving focus unnecessarily; define focus recovery for removal/reset.
- Display unknown information as “Not specified”. An empty allergen list is not a safety guarantee. Do not infer halal/kosher certification from missing values. Remind users to check actual packaging.
- Do not call lowest pack price “best value”: quantities differ. Do not label products “healthiest” from isolated nutrients. Display nutrition bases explicitly; only highlight comparable values and use text as well as colour.
- Agree catalogue/product-page entry points with Member 2 before editing their files. Agree cart payload/storage with Member 3 before connecting it. These are pending agreements, not completed communications.
- Direct selection must work independently of cart integration. URL selection and local persistence are optional after the core journey is tested. If added, validate IDs and handle unavailable storage; store product IDs only, not inferred dietary preferences.
- Check current upstream issues and Member 4 assignments before integration; remote issues have not yet been reviewed.

## Five-day schedule

| Date | Work and completion target | Suggested commit (adapt to actual work) |
| --- | --- | --- |
| Fri 11 Dec | Create branch and semantic page shell; implement labelled selectors with real catalogue data and selection summary; define acceptance criteria; begin evidence log and report outline. | `feat: add accessible comparator page and selection controls` |
| Sat 12 Dec | Render comparison table for 2–3 products; handle missing data, duplicate selection and data failures; perform initial keyboard and WAVE checks. | `feat: render product comparisons with robust data states` |
| Sun 13 Dec | Add removal/reset and focus recovery; responsive table; test zoom/mobile and announcements; capture before/after evidence. | `feat: improve comparator interaction and responsive accessibility` |
| Mon 14 Dec | Integrate agreed catalogue entry points; cart only if its contract is ready; test full journey; draft evaluation and responsible-computing discussion. | `feat: integrate comparator with catalogue navigation` |
| Tue 15 Dec | Fix and retest findings; complete evaluation table, contribution summary and individual report draft; open review-ready PR and prepare submission files. | `fix: resolve comparator accessibility findings and document results` |

16–17 December: team review, integration regression checks, reference/word-count checks and submission preparation. Submit before the deadline on 18 December rather than using that day for planned feature work.

## Acceptance criteria and verification

- Shared navigation reaches the page; one main landmark and descriptive heading; native controls have visible labels and focus.
- Two or three distinct valid products produce accurate values and table header relationships; zero/one selection has clear guidance.
- Selection changes, removal and reset are keyboard operable; focus remains predictable and status messages are announced.
- Missing values, failed fetches, invalid selection input and (if used) malformed URLs/storage do not cause misleading results or uncaught errors.
- At narrow widths and high zoom controls remain usable; any table scrolling is keyboard accessible and does not cause whole-page horizontal overflow in Member 4 content.
- Run WAVE plus manual keyboard, screen reader, zoom and mobile checks. Automated scores alone do not establish conformance. Record tool/browser/date, findings, applicable WCAG criteria/levels, fix, commit and retest outcome.
- Include shared layout findings in evaluation and notify its owners; distinguish Member 4 fixes from team-owned issues. Do not claim page-wide conformance while shared issues remain.

## Evidence and individual report

Maintain `DEVELOPMENT_LOG.md` alongside development: problem → decision → implementation/commit → test result → limitation/trade-off → supporting source. Save genuine screenshots and reports as tests are performed, including before/after evidence; never invent results.

The brief requires an individual 2,500-word report with Harvard references, screenshots, repository URL and identifiable personal contribution. Target 2,400–2,500 words: the transcript mentions ±10%, but the written brief says not to exceed 2,500. Use a suitable 12-point font and label/refer to figures and tables.

Suggested report allocation (2,500 words total):
- Project overview, users and personal role: 250 words.
- Design/development and justified choices: 650 words.
- Accessibility evaluation, refinements and limitations: 800 words.
- Critical evaluation/reflection, responsible computing, commercial/economic trade-offs and collaboration: 800 words.

Apply literature, WCAG and relevant BCS/ACM guidance to specific decisions throughout. Research and verify applicable legal obligations rather than making blanket compliance claims. Discuss fair comparisons, uncertainty in product data, accessibility, minimal persistence and the costs of testing/integration. Technical work is 30% of the rubric; accessibility is 25%, responsible computing 25%, academic quality 20%.

Use the supplied accessibility evaluation form as a starting structure, adding retest outcomes. The starter shop is an optional reference, not the required final scope. Check team Canvas discussion updates and preserve evidence of collaboration. Confirm the tutor (`mspbarry` / `b.ip@herts.ac.uk`) has repository access before submission. Submit personally contributed files clearly identified, with a full runnable team copy if useful.

## Status

- Day 1: completed and pushed as `ec6ae96` to `origin/feature/compare-page`.
- Day 2 implementation: comparison table, missing-data handling and browser regression checks completed; see `DEVELOPMENT_LOG.md`.
- Day 3 implementation: Remove/Clear-all, focus recovery and responsive regression checks completed on 12 December; see evidence log.
- Pending: WAVE and screen-reader evaluation, actual browser zoom/full-page manual checks, teammate interface agreements, remote issue review and later-day work.
