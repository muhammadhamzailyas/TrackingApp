# Accessibility and Performance Audit

## Overview

This audit covers the homepage (`/`), annual reading goal (`/reading-goal`),
reading preferences (`/settings/preferences`), and animated action button demo
(`/demos/animated-action-button`). These are all application routes documented
in the project README.

The source and production build were inspected, the public deployment was
opened in a browser, the homepage was evaluated with the WAVE web report, and
the production build was exercised locally at a 390px mobile viewport with
keyboard input. Contrast ratios below were calculated from the CSS color
tokens using the WCAG relative-luminance formula. The existing test, lint, and
build commands were run before and after the code change.

This is a partial audit: Lighthouse was not available in the execution
environment, and WAVE could not evaluate the local build. Scores and results
that were not actually measured are marked as not measured.

## Baseline results

### Lighthouse

No Lighthouse baseline was run. The deployed URL was reachable, but there was
no Lighthouse CLI or local Chrome/Chromium executable available, and the
integrated browser did not expose a Lighthouse runner. Running
`npm exec --no -- lighthouse --version` confirmed Lighthouse was not installed;
the command stopped because the package was missing. No baseline Lighthouse
report or screenshot was generated.

| Mobile Lighthouse metric | Baseline |
| --- | --- |
| Performance | Not measured |
| Accessibility | Not measured |
| Best Practices | Not measured |
| SEO | Not measured |
| Largest Contentful Paint (LCP) | Not measured |
| Interaction to Next Paint (INP) | Not measured |
| Cumulative Layout Shift (CLS) | Not measured |
| Total Blocking Time (TBT) | Not measured |

### WAVE

The WAVE report for the deployed homepage reported **0 standard errors, 11
contrast errors, and 1 alert**. The alert is a redundant-link alert associated
with the separate `TrackingApp` brand link and `Home` navigation link, both of
which intentionally take users to `/`.

The homepage report is available at
[WAVE: deployed homepage](https://wave.webaim.org/report#/https://tracking-app-ten-teal.vercel.app/).
Nested route reports could not be independently verified: changing the target
address in the WAVE report did not replace its embedded homepage content.

## Issues identified

- The light-theme accent `#aa3bff` had a **4.39:1** contrast ratio against
  white, below the WCAG AA minimum of 4.5:1 for normal text. Against the
  lightly tinted active-state surface, the ratio was approximately **3.82:1**.
  WAVE's 11 homepage contrast errors were consistent with this issue.
- WAVE flagged the adjacent brand and Home links as a redundant-link alert.
  Both are intentional home-navigation affordances, so both remain.
- Existing source inspection found semantic page landmarks, a single `h1` per
  page, labeled form controls, visible `:focus-visible` styles, reduced-motion
  handling, and status announcements for the action-button demo.
- No in-content images, media, remote fonts, or application/API requests were
  found in the current pages. The favicon is a local static asset; the checked
  in raster and demo SVG assets are not rendered in page content.
- There is no AI/chat feature, streaming response, or streaming cancellation
  behavior in this frontend-only application.

## Changes implemented

- Darkened the shared light-theme accent token to `#9c2ce0`, and updated its
  corresponding translucent background and border tokens. This preserves the
  purple theme while improving text contrast on both white and active-state
  surfaces.
- The new accent measures **5.45:1** on white and **4.69:1** on the active
  surface (`rgba(156, 44, 224, 0.1)` composited over white). White button text
  on the accent also measures **5.45:1**.
- No performance optimization was made without Lighthouse evidence. The
  application has no in-content images, external fonts, or app/API requests
  to optimize, and the built JavaScript is already 73.26 kB gzipped.

## Final results

### Lighthouse

No final Lighthouse run was possible. The source change is local and has not
been deployed, and no Lighthouse runner or Chrome/Chromium executable is
available here. Consequently, no final Lighthouse scores, Web Vitals,
Lighthouse report files, or Lighthouse screenshots can be reported.

### WAVE

The modified local build could not be evaluated through the WAVE web report:
the WAVE service returned “The URL provided is not valid or cannot be analyzed
by WAVE” for `http://127.0.0.1:4173/`. The public deployment still serves the
pre-change code, so rerunning WAVE against it would not verify the fix.

Final WAVE standard-error and contrast-error counts are therefore **not
measured**. The contrast calculations above verify the edited color pairs, but
they are not a substitute for WAVE's re-audit.

## Before-and-after comparison

| Measurement | Before | After | Evidence |
| --- | --- | --- | --- |
| Light accent on white | 4.39:1 | 5.45:1 | WCAG contrast calculation |
| Light accent on active surface | 3.82:1 | 4.69:1 | WCAG contrast calculation |
| WAVE homepage standard errors | 0 | Not measured | WAVE baseline only |
| WAVE homepage contrast errors | 11 | Not measured | WAVE baseline only |
| Lighthouse scores and Web Vitals | Not measured | Not measured | Lighthouse unavailable |
| Production JavaScript | 237.01 kB (73.26 kB gzip) | 237.01 kB (73.26 kB gzip) | Vite build output |
| Production CSS | 14.13 kB (3.27 kB gzip) | 14.13 kB (3.27 kB gzip) | Vite build output |

## Screenshots

No before/after Lighthouse screenshots or report files were created because
Lighthouse could not be run. The live homepage WAVE report is linked in the
[WAVE results](#wave) section; it is not a saved screenshot or a final report.

To produce the missing artifacts, save the Lighthouse HTML reports and
screenshots under `docs/audits/` after running the same mobile audit on the
current deployment and the updated deployment. Use the same Lighthouse version,
device configuration, and network conditions for both runs.

## WAVE results

| Page | Baseline errors | Baseline contrast errors | Baseline alerts | Final result |
| --- | ---: | ---: | ---: | --- |
| `/` | 0 | 11 | 1 | Not re-audited |
| `/reading-goal` | Not measured | Not measured | Not measured | Not re-audited |
| `/settings/preferences` | Not measured | Not measured | Not measured | Not re-audited |
| `/demos/animated-action-button` | Not measured | Not measured | Not measured | Not re-audited |

The homepage alert is the redundant `TrackingApp` and `Home` links to the same
destination. It is intentionally retained to preserve both the branded home
link and a clearly named Home item in the primary navigation. WAVE results for
all routes, including post-change contrast errors, must be confirmed after
deployment with the WAVE browser extension or web report.

## Keyboard accessibility

At a 390px viewport, a keyboard-only pass verified that:

- Tab order begins with the brand link, then Home, Reading goals, Preferences,
  Motion demo, and homepage section links.
- Enter on the Reading goals navigation link opens the goal page.
- The labeled target and completed-count inputs are reachable by Tab; values
  can be edited with keyboard input and saved with Enter.
- The goal was returned to its original 12-title target and zero-completed
  value after the test.
- The motion demo's success button is keyboard reachable and activates with
  Enter. Its “Loading. Please wait.” and success messages are exposed through
  status regions.
- All four local production routes rendered one main landmark and had no
  horizontal overflow at the tested 390px viewport.

This browser pass did not include assistive-technology testing or manual
200%-zoom verification. Form validation, storage failures, and the demo's
failure outcome were not part of this keyboard pass.

## Limitations

- Lighthouse was unavailable. The deployed URL was reachable, but Lighthouse
  and a local Chrome/Chromium executable were absent. Install/use Chrome and
  Lighthouse to collect real baseline and final scores; do not infer scores
  from bundle size or manual browser inspection.
- The public deployment has not been changed. After an authorized deployment,
  rerun Lighthouse and WAVE on the same four routes and update the unmeasured
  rows and report links above.
- For a repeatable Lighthouse run, use the same Lighthouse version and mobile
  settings for both revisions. For example, with Chrome installed:

  ```sh
  mkdir -p docs/audits
  npx lighthouse https://tracking-app-ten-teal.vercel.app/ \
    --form-factor=mobile --output=html \
    --output-path=docs/audits/home-baseline.html
  ```

  Repeat for each route. After building and serving the updated version with
  `npm run preview -- --host 0.0.0.0`, run the same command against
  `http://127.0.0.1:4173/` and each local route, saving the reports with a
  `-final.html` suffix. Save genuine screenshots of the Lighthouse results and
  page states alongside the reports.
- For WAVE on the local build, use the WAVE browser extension in a browser
  that can access the local preview. The WAVE web report used here could not
  analyze localhost.
- AI/chat/streaming-specific announcements, stop-generation controls, and
  cancellation behavior are not applicable because those features do not
  exist.
