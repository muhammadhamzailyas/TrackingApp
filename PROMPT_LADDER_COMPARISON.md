# Reading Goals Prompt Ladder: Conversation-Based Comparison

## Scope and evidence

This report compares the six successive user prompts and the assistant responses visible in this conversation. The sequence is not six independent implementation runs: the first prompt led to clarification and a single feature implementation; the remaining prompts arrived after that implementation already existed. This distinction limits what can be attributed to each prompt revision.

## Version 1 — Baseline

**Prompt:** “Build a reading goals feature for my app.”

**Change:** None; this was the baseline.

**Output compared with a prior version:** The assistant inspected the Vite starter, found no goals or reading-progress model, and asked about the goal unit, period, progress source, and number of goals. After the user clarified one manually updated annual goal for completed titles, persisted locally and kept separate from library/history models, the assistant implemented it. The implementation used a default of 12 titles, editable progress, localStorage, validation, save/discard behavior, and tests.

**What remained weak:** The original prompt did not specify the metric, timeframe, progress source, data persistence, or scope. The 12-title default was an assistant-chosen assumption, not a value supplied by the user. The implementation was therefore shaped by the clarification exchange and repository instructions as well as by the original prompt.

**Next experiment:** Compare a self-contained prompt that states the goal metric, period, manual progress source, and integration boundaries.

## Version 2 — Goal and manual progress

**Prompt change:** Specified an annual target for titles completed and that users manually update progress.

**Output compared with Version 1:** The assistant found that the implementation already met these requirements, reran tests, lint, and build, and reported success. It did not make another implementation change.

**What remained weak:** Since the feature had already been built after the Version 1 clarification, this was not a fresh run demonstrating that the added prompt details improved code. Viewed alone, it left defaults and annual reset behavior unspecified; local persistence and standalone scope came from the preceding clarification, not this prompt revision.

**Next experiment:** State whether progress should be manually entered or derived, and identify the intended users.

## Version 3 — Audience and no automatic history

**Prompt change:** Described readers who want simple yearly targets without automatic reading-history tracking.

**Output compared with Version 2:** The assistant explicitly confirmed the manual count did not rely on history and made no code changes.

**What remained weak:** The output was a confirmation rather than a new implementation. The audience statement clarified motivation but did not change observable behavior or verification.

**Next experiment:** Add the application context and state whether a library or history model exists.

## Version 4 — Project and architecture context

**Prompt change:** Named TrackingApp’s supported reading formats and stack, and stated that no library or reading-history model exists.

**Output compared with Version 3:** The assistant confirmed that the current feature was standalone and did not add backend or history integration.

**What remained weak:** Again, there was no new code delta. The prompt did not itself require local persistence, validation, accessible controls, or specific test cases; those requirements were already present in repository guidance and the earlier clarification.

**Next experiment:** Specify the desired response format separately from implementation requirements.

## Version 5 — Structured response format

**Prompt change:** Required five response sections: feature overview, UI components, interaction flow, data/state management, and implementation steps.

**Output compared with Version 4:** The assistant returned a plan organized under those headings, making the response easier to scan.

**What remained weak:** This constrained presentation, not feature behavior. The assistant recapped the existing implementation instead of making changes, which was appropriate to the requested format but did not increase implementation completeness.

**Next experiment:** Add measurable behavioral boundaries and explicit exclusions.

## Version 6 — Explicit behavioral boundaries

**Prompt change:** Restricted the feature to one annual goal at a time, defined the period as January through December, required manually updated completed-title counts and local persistence, and prohibited backend APIs, database tables, history models, external services, and unrelated work.

**Output compared with Version 5:** The assistant’s plan explicitly addressed the single-goal, calendar-year, local-only scope and confirmed that the existing implementation matched it.

**What remained weak:** The response was still a plan, not a new code run. The prompt did not define a target default; the implementation continued to use 12. Nor does the conversation show six isolated branches or six independent test/build results.

**Next experiment:** Use this specificity at the beginning of a clean implementation run, and define the default target and rollover/recovery behavior explicitly.

## Overall comparison

The most useful additions were behavioral and scope constraints: annual completed-title counting, manual progress, a single goal per calendar year, local persistence, and explicit exclusions against backend/history work. These reduce ambiguity about where progress comes from and prevent unnecessary architectural expansion.

The audience and supported-format context improved product framing, but did not visibly change the implementation. The requested response outline improved readability, not code. In the actual conversation, the strongest change was the clarification exchange after the baseline: it answered the assistant’s material design questions and enabled implementation.

The implementation added the goal model and default in [`src/reading-goals/goal.ts`](src/reading-goals/goal.ts), validation and local persistence in [`validation.ts`](src/reading-goals/validation.ts) and [`storage.ts`](src/reading-goals/storage.ts), and draft/save/discard behavior in [`useAnnualReadingGoal.ts`](src/reading-goals/useAnnualReadingGoal.ts). Its UI is in [`ReadingGoalPage.tsx`](src/reading-goals/ReadingGoalPage.tsx). Repository rules in [`GEMINI.md`](GEMINI.md) also required runtime validation, safe storage failures, explicit saves, accessible controls, and tests; those are another influence on the output.

### An improvement that did not help

Adding the audience and technical context in Versions 3 and 4 did not produce new code or tests because the feature already existed. The assistant repeated that it matched the requested scope. This is not evidence that the details were useless in a fresh run; it is evidence that this conversation’s prompt ladder was sequential and context-dependent, not a controlled comparison of independent generations.

## Verification and limitations

The implementation run ultimately reported 16 tests passing, lint and production build passing, and a successful browser check that saved a manual count and restored the saved value after discard. Earlier, the first test run had 15 passing tests; review found that recovered prior-year data advertised saving while the button was disabled, and a regression test was added with the fix. Later prompt-only turns did not rerun or independently reproduce all of these checks.

The comparison is limited by the evolving conversation context, the initial clarification exchange, repository-level instructions, and the absence of independent implementation runs for Versions 2–6. Consequently, it supports conclusions about which requirements clarified the desired solution, but cannot isolate the causal effect of any single prompt addition.

## Reusable prompt

> Implement a standalone annual reading-goals feature for TrackingApp using the existing React and TypeScript architecture. Users track one goal at a time for the current calendar year (January 1 through December 31). The goal is a target number of completed titles across manga, manhwa, manhua, comics, novels, web novels, and books; users manually edit both the target and the completed-title count. Do not derive progress from reading history or a library.
>
> Use a default target of 12 titles and initial progress of zero. Show the year, target, completed count, and progress toward the target. Validate that the target is a positive whole number and completed count is a non-negative whole number. Keep the feature client-side and persist it in localStorage only after an explicit save. Do not add backend APIs, database tables, Prisma models, reading-history/library models, external services, or unrelated features.
>
> Validate all stored data at runtime. On missing, malformed, invalid, unavailable, or previous-year storage, keep the page usable with a current-year default and explain the recovery state; do not overwrite existing data until the user explicitly saves. Keep draft values separate from the last successfully saved goal. Discard restores the saved values, and a failed write must not update the saved baseline or display success.
>
> Use strict TypeScript, typed goal values, controlled inputs, semantic labels and fieldsets, keyboard-accessible native controls, and visible focus indicators. Reuse existing CSS variables and light/dark theme conventions. Keep validation, storage, state management, and presentation appropriately separated without unnecessary abstractions or runtime dependencies.
>
> Add focused automated tests for validation, malformed and invalid stored data, unavailable storage, failed writes, annual rollover, save/discard behavior, and user interactions. Run the test suite, lint, and production build. In your final summary, list changed files, assumptions, and only checks that actually passed.

## Conclusion

The conversation demonstrates that specific, testable behavior and explicit scope are more useful than adding context or formatting alone. It also demonstrates why prompt experiments need independent runs: once the implementation existed, later prompt revisions mostly changed the response, not the feature. Human review caught a rollover/save-state inconsistency, and verification confirmed the final behavior; neither prompt detail nor a successful build removes the need for that review.
