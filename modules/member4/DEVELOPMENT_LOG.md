# Member 4 development evidence

## 11 December 2026 — Day 1

- Baseline: local main `34bc628`; Member 4 example files empty; shared navigation already points to `compare.html`.
- Created `feature/compare-page`, revised five-day plan and added comparator HTML/CSS/JS.
- Implemented three native, visibly labelled selectors populated from actual product data, category grouping, duplicate-choice prevention, selection summary, loading/error feedback, skip link and scoped responsive/focus styles.
- Used textContent for catalogue text and external scripts compatible with the existing CSP. Selection remains in memory; no personal or dietary preference data is persisted.
- Scope boundary: comparison table is Day 2. No cart integration, teammate messages, remote issue review or remote push completed yet.
- Shared layout findings from source inspection: footer inputs lack labels; footer styling includes red-on-green text and fixed widths. These need team follow-up and browser evaluation; no shared files changed.
- Verification passed: `node --check modules/member4/compare.js`; local script/stylesheet reference checks; temporary Node DOM harness covering catalogue population, empty guidance, two-product summary, duplicate prevention/release and fetch failure. These are structural/logic checks, not browser evaluation. Browser/WAVE, screen reader, keyboard and zoom checks remain pending; no conformance claim is made.

## Report outline and source collection

1. Overview: supermarket users, comparison needs and Member 4 responsibilities.
2. Design/development: native selectors, semantic table (Day 2), technology choices, integration and data handling.
3. Accessibility: actual findings, relevant WCAG criteria and levels, before/after evidence, manual checks and remaining limitations.
4. Evaluation/reflection: accurate comparison vs misleading recommendations; uncertain certifications/allergen data; implementation and testing costs; team contracts and genuine Git history.

Collect authoritative WCAG, BCS/ACM and applicable legal sources as the report develops. Record exact sources and access dates; source verification and report drafting remain pending.
