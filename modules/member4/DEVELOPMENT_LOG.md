# Member 4 development evidence

## 11 December 2026 — Day 1

- Baseline: local main `34bc628`; Member 4 example files empty; shared navigation already points to `compare.html`.
- Created `feature/compare-page`, revised five-day plan and added comparator HTML/CSS/JS.
- Implemented three native, visibly labelled selectors populated from actual product data, category grouping, duplicate-choice prevention, selection summary, loading/error feedback, skip link and scoped responsive/focus styles.
- Used textContent for catalogue text and external scripts compatible with the existing CSP. Selection remains in memory; no personal or dietary preference data is persisted.
- Scope boundary: comparison table is Day 2. No cart integration, teammate messages, remote issue review or remote push completed yet.
- Shared layout findings from source inspection: footer inputs lack labels; footer styling includes red-on-green text and fixed widths. These need team follow-up and browser evaluation; no shared files changed.
- Verification passed: `node --check modules/member4/compare.js`; local script/stylesheet reference checks; temporary Node DOM harness covering catalogue population, empty guidance, two-product summary, duplicate prevention/release and fetch failure. These are structural/logic checks, not browser evaluation. Browser/WAVE, screen reader, keyboard and zoom checks remain pending; no conformance claim is made.

## Day 1 follow-up

- Dedicated repository SSH identity verified as `reychelle-li`; Day 1 commit `ec6ae96` successfully pushed to `origin/feature/compare-page`. Author and committer are Rachel Abu-Angel. This supersedes the earlier pending-push note.

## 11 December 2026 — Day 2 work started early

The schedule labels this milestone Day 2 (planned for 12 December). Implementation and checks below actually took place on 11 December; commit dates are not altered.

- Added a native table for two or three products with a caption, column headers and 17 scoped row headers: price, pack size, stock, dietary/allergen/may-contain data, halal/kosher certifications, nutrition basis and all eight nutrients.
- Table stays hidden for zero/one selection and clears stale results when selection drops below two. Live status summarises the comparison; the full table is outside the live region. Focus is not moved when selections change.
- Optional facts no longer cause the entire catalogue to fail. Missing/invalid facts show “Not specified”; zero remains zero, false stock/certification states are explicit, and empty source arrays say “None listed”. The packaging notice remains visible.
- No best-value or health rankings. Per-pack prices and nutrition bases are explicit; mixed/unknown bases trigger a warning. No mass/volume conversion or guessed certification.
- Added local table overflow containment and a named, keyboard-focusable scroll region; full responsive refinement remains Day 3.
- Browser regression checks: PASS in headless Chrome 159.0.8154.59 using bundled Playwright and request-routed local files. Tests cover 0/1/2/3 selections, 17 scoped rows, representative actual catalogue values, mixed/unknown bases, defensive duplicate rejection/release, missing facts, negative nutrients, zero, true/false/unknown certifications, text-only rendering, HTTP/JSON errors, invalid duplicate product IDs and no uncaught browser errors.
- Initial keyboard checks: selector focus retained, skip link focuses main, and horizontal table scrolling works with ArrowRight at 320px. Member 4 main content does not overflow at that width. These checks do not establish whole-page conformance or actual screen-reader announcement quality.
- `node --check` and `git diff --check` passed. Browser assertions retained in `tests/compare.browser.cjs` with execution instructions.
- Visual evidence: `evidence/day2-comparison.png`, captured from the real catalogue with P001/P002/P009; main area inspected for readable table headings, values and mixed-basis warning. This screenshot excludes the shared header/footer and is not a full-page accessibility report.
- Still pending: WAVE (no extension/report available in this automated session), screen-reader checks, full manual keyboard/zoom evaluation, shared footer remediation by its owners, and teammate integration agreements. No automated-tool score or WCAG conformance claim is made.

## Report outline and source collection

1. Overview: supermarket users, comparison needs and Member 4 responsibilities.
2. Design/development: native selectors, semantic table (Day 2), technology choices, integration and data handling.
3. Accessibility: actual findings, relevant WCAG criteria and levels, before/after evidence, manual checks and remaining limitations.
4. Evaluation/reflection: accurate comparison vs misleading recommendations; uncertain certifications/allergen data; implementation and testing costs; team contracts and genuine Git history.

Collect authoritative WCAG, BCS/ACM and applicable legal sources as the report develops. Record exact sources and access dates; source verification and report drafting remain pending.
