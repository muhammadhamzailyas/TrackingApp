# TrackingApp

TrackingApp is a small, reader-focused web application for manga, manhwa,
manhua, comics, novels, web novels, and books. It currently provides an annual
reading goal and locally saved reading preferences.

**Live application:** [tracking-app-ten-teal.vercel.app](https://tracking-app-ten-teal.vercel.app/)

## What TrackingApp does

The current MVP helps a reader set a yearly completed-title target and choose
reading defaults. It does not yet provide a title library or track reading
history.

## Screenshots

No application screenshots are currently checked into the repository. Useful
screenshots for a project review would show:

- The homepage and its section links.
- The Reading Goal page with representative progress.
- The Reading Preferences form.
- The animated button demo in loading, success, and error states.

To capture them, run the app with `npm run dev`, open each route in a browser at
a consistent viewport, and save genuine screenshots under
`docs/screenshots/`. Reference those files here with relative Markdown links
once they are added. Use sample values only; do not capture personal browser
data.

## Implemented features

- **Annual Reading Goal:** Edit a yearly title target and completed count, see
  progress, and explicitly save or discard changes. The goal is stored in
  browser `localStorage`; malformed, invalid, old-year, unavailable, and
  failed-storage cases are handled with visible feedback.
- **Reading Preferences:** Choose a default reading status, one or more
  preferred formats, a rating scale, and mature-content visibility. Preference
  values are typed and validated when read from or written to local storage.
  Draft changes can be saved or discarded.
- **Animated Action Button demonstration:** Try simulated success and failure
  actions at
  [`/demos/animated-action-button`](https://tracking-app-ten-teal.vercel.app/demos/animated-action-button).
  It demonstrates loading, success, and error feedback, prevents duplicate
  activation while loading, and supports keyboard use and reduced motion.

The rating-scale option is a preference only; there is no rating or review
entry feature yet.

## Technology stack

- React 19 and TypeScript
- Vite 8
- Plain CSS with shared light/dark theme variables
- Browser `localStorage` for Reading Goals and Preferences
- Vitest, jsdom, and React Testing Library for automated tests
- Vercel for static hosting and SPA route rewrites

## Project structure

```text
.
├── index.html
├── public/                     # Static icons
├── src/
│   ├── App.tsx                 # Path-based page selection
│   ├── components/             # Shared navigation and animated button
│   ├── demos/                  # Animated button assignment demo
│   ├── home/                   # Homepage
│   ├── preferences/            # Reading Preferences, validation, storage, tests
│   ├── reading-goals/          # Annual goal, validation, storage, tests
│   └── test/                   # Shared Vitest setup
├── vercel.json                 # SPA fallback rewrite
├── vite.config.ts
└── package.json
```

## Architecture

This repository currently contains a **frontend-only single-page application**:

1. `index.html` loads the React entry point in `src/main.tsx`.
2. `src/App.tsx` selects the page from `window.location.pathname`; shared
   navigation is provided by `SiteLayout`.
3. Reading Goals and Preferences keep their validation, storage, state, and
   page components in separate feature folders. Both persist data locally in
   the current browser.
4. Vite produces static files in `dist/`. Vercel's rewrite in `vercel.json`
   sends application paths to `/index.html`, allowing the React app to handle
   direct visits and refreshes.

There is no backend server, database, API route, authentication system, or
external service integration in the current implementation.

## Prerequisites

- Node.js `^20.19.0` or `>=22.12.0` (the versions supported by the installed
  Vite release).
- npm.

## Installation and local development

```sh
git clone https://github.com/muhammadhamzailyas/TrackingApp.git
cd TrackingApp
npm ci
npm run dev
```

Open the local address printed by Vite. The application routes are:

| Route | Page |
| --- | --- |
| `/` | Homepage |
| `/reading-goal` | Annual Reading Goal |
| `/settings/preferences` | Reading Preferences |
| `/demos/animated-action-button` | Animated Action Button demo |

## Environment variables

No environment variables are required. The current app has no API credentials,
server configuration, or build-time environment settings.

| Variable | Required | Purpose |
| --- | --- | --- |
| None | No | The app runs without environment variables. |

## Tests and build

```sh
npm test
npm run lint
npm run build
```

To serve the production build locally:

```sh
npm run preview
```

## Vercel deployment

The public deployment is [tracking-app-ten-teal.vercel.app](https://tracking-app-ten-teal.vercel.app/).
The homepage and application routes were checked directly, including refreshes
on nested paths.

For a Vercel project connected to this repository:

1. Select the Vite framework preset.
2. Install dependencies with `npm ci`.
3. Build with `npm run build`.
4. Set the output directory to `dist`.
5. Ensure the deployed commit includes `vercel.json`; it rewrites requests to
   `/index.html` for the SPA.
6. No environment variables need to be configured.

After deployment, open and refresh `/reading-goal`,
`/settings/preferences`, and `/demos/animated-action-button` directly to verify
the rewrite and the deployed app.

## Important technical decisions

- **Local persistence:** Goals and preferences use `localStorage`; this keeps
  the MVP simple and avoids adding an unimplemented backend. Data is specific
  to the current browser and is not synchronized between devices.
- **Explicit saves:** Editable preferences and goal values remain drafts until
  the user saves. Failed storage writes do not report success.
- **SPA routing without a router dependency:** The existing small set of pages
  is selected by pathname, while Vercel rewrites nested requests to the app
  entry point.
- **CSS motion:** The button uses CSS transitions and a CSS spinner instead of
  an animation dependency. State feedback uses roughly 160–180 ms transitions;
  the spinner rotates every 800 ms with linear easing. Reduced-motion
  preferences disable the motion.
- **No backend security layer:** There are no API endpoints or paid external
  calls to rate-limit or protect. Client-side validation protects persisted
  browser data, not a server API.

## Limitations and planned functionality

The current app has no backend, database, user accounts, title library,
reading-history tracking, rereads, rating/review entry, or AI recommendations.
These are future product ideas, not implemented features. Reading Preferences
currently stores a rating-scale choice and mature-content preference; it does
not apply them to a title library.

There are no streaming handlers, so Vercel `maxDuration` settings do not apply.
The app also has no API credentials or environment variables.

## AI-Assisted Development

GitHub Copilot was used as a development assistant for repository exploration,
implementation drafts, and test-focused iteration. Prompts became more
specific over time: broad feature requests were refined into explicit
behaviors, available values, persistence rules, error cases, accessibility
requirements, scope boundaries, and verification steps. The
`PROMPT_LADDER_COMPARISON.md` documents that prompt sequence and its limits; it
was a sequence of related requests, not six independent controlled runs.

Generated work was reviewed against the existing project and requirements.
For Reading Preferences, the vague and structured branch implementations were
compared; the structured implementation was selected because it validates
stored values, handles storage failures, separates drafts from saved values,
keeps at least one format selected, and includes focused tests. Manual review
also identified and corrected dark-theme feedback colors to use the existing
theme foreground. Reading Goals was retained rather than replaced, and no
backend, database, or AI feature was invented.

Verification used the existing tests, ESLint, TypeScript/Vite production
build, and browser checks of the pages, save flows, direct routes, and motion
states. AI assistance did not replace code review or those checks.
