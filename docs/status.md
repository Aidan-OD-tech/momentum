# Status

Current state of the build (last updated 2026-12-15). The course is over; Momentum is now Aidan's own project, with no deadlines. The reasons behind each choice are in [decisions.md](decisions.md); the full milestone-by-milestone record is in git history.

## Milestones

| | Milestone | State |
| --- | --- | --- |
| M1 | Foundation and working-step screen | merged (PR #1) |
| M2 | Core loop on sample data: home, working step, pause and notes, completion and undo, timer, side panels, final check, review | merged (PR #2) |
| M3 | Brief entry, building, plan review and editing, error screens, preview deploy | merged (PR #3) |
| M4 | AI plan generation (server-side, structured output) | merged (PR #4) |
| M5 | Evaluation readiness: sample-brief flag, one tracked event, heuristic and accessibility review, session guide | merged (PR #5) |
| M6 | Fixes from the evaluation | merged (PR #6) |
| M7 | Several assignments: prioritized home list and a week's briefs at once | merged (PRs #7–#10) |
| | After M7: quick fixes from the heuristic evaluation, fixes from a run of five test briefs, and smaller-feeling plans | merged (PRs #17–#18, #20), live |
| **M8** | **Evaluation and fixes: see "Open work (M8)" below** | **next** |

## What's built

- **Brief to plan.** Paste a brief (or up to 8 at once), get one plan per brief from the model, one request at a time, then review and edit each plan before starting.
- **Working through a plan.** One step at a time, with pause and a return note, optional timer, side panels for the full plan and the brief, undo of the last step, and a final check.
- **Home list.** Every assignment, soonest deadline first, with an approximate time left; "Up next" is the first started assignment in that order (the top one if none is started); plans not started are grouped as "Ready to review". Finished assignments stay in a collapsed list.
- **Storage.** Everything stays in this browser (`momentum:v1`); nothing is stored on a server. Open tabs stay in step with each other.
- **Server.** `/api/plan` (rate limited: 12 per IP per 10 minutes, 100 per hour overall) and `/api/event` (one tracked event, `first_step_started`).

## Verified

At the end of M7 (2026-11-19, Node 24.21.0):

| Check | Result |
| --- | --- |
| `npm test` | 367 passed |
| `npm run lint`, `npx tsc --noEmit`, `npm run build` | clean |
| axe (axe-core 4.10) | 0 violations on every screen at 1280 and 600 px, and on the M7 screens at 375 px ([evidence/accessibility.md](evidence/accessibility.md), `evidence/test-results/`) |
| Keyboard | scripted pass: no traps, focus moves to the h1 on every screen |
| Live model | M4 generation checks on the real API ([evidence/generation-checks.md](evidence/generation-checks.md)); M6 preview checks, including a real 429 |
| Screenshots | `evidence/screenshots/` (M5 onward) |

## Not verified yet

- **Participant sessions** (at least 2): guide in [evidence/session-guide.md](evidence/session-guide.md).
- **VoiceOver.** Live regions and focus were checked in the DOM only; the "Progress saved" announcement waits for it.
- **A full week on the real model:** three real briefs on production (the 2026-12-15 run used five made-up briefs, so it doesn't count), to be recorded in `evidence/test-results/m7-real-model.md` from Aidan's notes only. Every M7 browser check used a stubbed `/api/plan`.
- A manual keyboard pass by a person, Safari and Firefox, and real `prefers-reduced-motion`.
- The M7 Figma frames against the build.

## After M7

- **Quick fixes (2026-12-15, merged in PR #17):** H-10, H-11, H-12 and H-14 from the heuristic evaluation ([decisions.md](decisions.md), "Quick fixes"). Verified: `npm test` 374 passed; lint, `tsc` and build clean; one scripted Chromium pass at 1280×800 on a production build with a stubbed `/api/plan`. Not checked: axe, 600 px, Safari, Firefox, a screen reader.
- **Fixes from a test run of five briefs (2026-12-15, merged in PR #18):** started work stays in Up next, plan review shows requirements in full, and an interpreted deadline says so ([decisions.md](decisions.md), "Fixes from a run of five test briefs"; the run and all 11 findings are in [evidence/test-run-2026-12-15.md](evidence/test-run-2026-12-15.md)). Verified: `npm test` 378 passed; lint, `tsc` and build clean; screenshots of the list and plan review at 1280 and 600 px on a production build with seeded data. Also run once on the branch's preview deploy with the real model, on four of the test briefs: short labels carried their values ("2+ secondary sources", "24x36 or 2×18x24"), and `deadlineNote` appeared for "next Friday" and for the two lab-section dates and was null for a clear date. Not checked: a date readable two ways as the final deadline, the long Canvas brief, axe, Safari, Firefox, a screen reader.
- **On `main` after both merges (2026-12-15):** `npm test` 378 passed; the Vercel production deploy succeeded. On production, Claude checked the home list only (started work in Up next, plans under "Ready to review"); the rest of the merged build has not been walked through by hand there.
- **Smaller-feeling plans (2026-12-15, PR #20):** Start step 1 stays in view on plan review (H-07), and the prompt asks for a small first step and steps of 90 minutes or less (H-04) ([decisions.md](decisions.md), "Smaller-feeling plans"). Verified: `npm test` 379 passed; lint, `tsc` and build clean; Chromium at 1280 and 600 px on a production build with a stubbed `/api/plan` (the row in view on load, no focused control hidden behind it); the real model on the preview, 7 runs on three test briefs ([evidence/generation-checks.md](evidence/generation-checks.md)). Not checked: axe, Safari, Firefox, a screen reader, a plan long enough to hit 12 steps.

- **Margin notes makeover (2026-12-15, branch `claude/margin-notes-makeover`, PR pending):** new palette, type, mark, pencil marks and copy ([decisions.md](decisions.md), "Margin notes makeover"). Verified: `npm test` 383 passed (4 new: token contrast and the return note); lint, `tsc` and build clean; axe 0 violations on home, the empty first run, brief entry, plan review, working step, step complete and final check at 1280 and 600 px with reduced motion on; no horizontal scroll at those widths; keyboard focus shows the blue-pencil ring; screenshots before and after at 1280 and 600 px on a production build with seeded data (`evidence/screenshots/margin-notes/`). Not checked: the building and error screens with axe, Safari, Firefox, a screen reader, 375 px, a real-model run on the preview. `review-animations` has to be run by Aidan (it can't be started by Claude).

## Open work (M8)

None of the items below has started. Results go in `evidence/` only from what actually happened.

1. **Real-model check:** three real briefs as one weekly upload on production. Deferred by Aidan; notes go to `evidence/test-results/m7-real-model.md`.
2. **Deferred fixes**, in [decisions.md](decisions.md): "M8 candidates (deferred from the M7c risk review)" (risks 4, 6, 10, 12) and "M8 candidates from the M7 compose and responsive review" (C5, C6, C7, R3). Fix only what evidence supports, smallest first.
3. **Heuristic findings still open** ([evidence/heuristic-evaluation.md](evidence/heuristic-evaluation.md)), in the order Claude Code proposed and Aidan began (2026-12-15):
   - H-15 and H-16: say that a private window or cleared site data removes everything, and show a message when stored data can't be read.
   - Let an interrupted weekly upload pick up where it stopped (risk 6).
4. **Test-run findings still open** ([evidence/test-run-2026-12-15.md](evidence/test-run-2026-12-15.md)). Claude Code proposed these; Aidan hasn't approved them:
   - Ask which deadline applies when a brief gives two (finding 2).
   - Let a step carry a date from the brief, and sort the list by the next dated step (finding 3).
   - Group a long requirements list and fold the rest (finding 5).
   - Smaller: a note that a group project's estimate is shared (7), details dropped from plans (10), a notice when the same brief is added twice (11).

**Dropped for now (Aidan, 2026-12-14):** participant sessions with 2 or more people and the VoiceOver pass. Neither has been done, so no claim may rest on them. The [session guide](evidence/session-guide.md) and the VoiceOver items in [evidence/accessibility.md](evidence/accessibility.md) stay ready if they come back.

## Known limitations

- **Rate limiting is best effort:** it lives in memory per Vercel instance. The OpenAI monthly budget is the hard cost cap ([deploy.md](deploy.md)).
- **Model output varies:** step counts, labels and estimates change between runs, and estimates run long (H-04), so time left is approximate.
- **Prompt-injection resistance** is checked by hand, not proven.
- **The weekly upload queue** stops on a reload or when the tab closes; unbuilt briefs stay as drafts but the queue doesn't resume.
- **Two tabs:** after a reload, whichever tab wrote last decides which assignment opens; two queues started at the same moment can build one brief twice. Two different browsers never share data.
- **Event counts** exist only if copied from Vercel logs within 1 hour (Hobby plan); see [evidence/measurement.md](evidence/measurement.md).
- `/step/9` past the end of a plan shows a client-side Not found with HTTP 200, because plans live only in the browser.
