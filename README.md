# TrackingApp

TrackingApp is a reader-focused React application for manga, manhwa, manhua,
comics, novels, web novels, and books.

## What is implemented

- **Annual reading goal:** Set a yearly completed-title target, update progress,
  and save or discard changes. Data is stored locally in the browser.
- **Reading preferences:** Choose a default reading status, preferred formats,
  a rating scale, and mature-content visibility. Preferences are validated and
  saved locally.
- **Animated action button demo:** Try simulated success and failure actions at
  [`/demos/animated-action-button`](http://localhost:5173/demos/animated-action-button).

Library management, reading history, reviews, and recommendations are planned
but are not implemented in this MVP. The rating scale is a preference; rating
and review entry is not yet available.

## Technologies

- React 19 and TypeScript
- Vite
- Plain CSS with shared light/dark theme variables
- Vitest, jsdom, and React Testing Library

## Local development

Requirements: Node.js and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Main sections:

- `/` — home
- `/reading-goal` — annual reading goal
- `/settings/preferences` — reading preferences
- `/demos/animated-action-button` — motion assignment demonstration

## Quality checks

```sh
npm test
npm run lint
npm run build
```

`npm run preview` serves the production build locally after `npm run build`.
The app is a static Vite SPA; a production host should rewrite page URLs to
`index.html` so direct visits to nested paths work. No deployment has been
configured or performed.

## Animated button motion and accessibility

Hover, focus, button feedback, and state indicators transition over roughly
160–180 ms, using ease-out cubic-bezier timing for movement and opacity. The
loading spinner rotates over 800 ms with linear easing. The
`prefers-reduced-motion` media query removes transitions, transforms, and
spinner rotation.

The demo uses native buttons, so keyboard activation works without custom key
handling. Focus is visibly outlined, duplicate activation is blocked while an
action is pending, and a visible status region announces loading and the
success or error result.

## AI-assisted development

AI assistance was used to explore and implement features. Both Reading
Preferences approaches were manually reviewed; the structured version was
retained for its runtime validation, explicit save/discard behavior, storage
error handling, accessible native controls, and focused tests. During
integration, dark-theme feedback styling was changed to use the existing theme
foreground color. Reading Goals and its tests were preserved, and the final
routes, saved preferences, responsive layouts, and motion behavior were
verified without adding a new design system.
