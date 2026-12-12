# Comparator browser regression checks

Prerequisite: Node.js and Playwright with Chromium available in your environment. No production dependency was added.

From the repository root:

```sh
node modules/member4/tests/compare.browser.cjs
```

If Playwright is provided by a separate runtime, set `NODE_PATH` to its node_modules directory. To use a locally installed Chromium/Chrome instead of Playwright’s browser, set `PLAYWRIGHT_EXECUTABLE_PATH` to its executable. Set `COMPARE_SCREENSHOT` to an output PNG path to capture the main comparison area.

The test serves repository files through Playwright request routing at `http://jarm.test`, including the existing shared layout and CSP. It uses the actual catalogue for normal scenarios and controlled fixtures for error/missing-data cases. It does not test a deployed server, cart integration, WAVE results or screen-reader announcements.

Checks include two/three products, table structure and values, selection clearing, duplicate prevention/rejection, missing facts, mixed nutrition bases, failed/malformed data, safe text rendering, keyboard focus, skip link and table scrolling at 320px. Shared footer accessibility issues remain outside these assertions.

Day 3 checks also cover removal/reset, original-slot focus recovery, Enter/Space activation, forward Tab navigation, minimum button height and 320/768/1280px layouts at 100% and 200% root font size. This simulates text enlargement rather than actual browser zoom. Set `COMPARE_MOBILE_SCREENSHOT` to save a 320px main-content capture. Desktop capture remains controlled by `COMPARE_SCREENSHOT`.
