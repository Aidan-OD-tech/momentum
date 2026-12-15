# Rules for Claude Code sessions on Momentum

Momentum is Aidan's individual UX & Front-End Engineering course project: a Next.js app that turns an assignment brief into small steps, one next action at a time. Aidan owns the product and must be able to explain and change every line. Keep code small, plain and well named.

## Start here (in this order)

1. [README.md](README.md): what the app is, the user flow, the stack, how to run it.
2. [docs/status.md](docs/status.md): what is built, what is verified, known limits and the open work (M8).
3. [docs/product.md](docs/product.md): MVP scope and the order of authority.
4. [docs/MOMENTUM_CONTEXT.md](docs/MOMENTUM_CONTEXT.md): original rationale, course obligations and professor feedback. Its note at the top lists what has changed since it was written.
5. [PRODUCT.md](PRODUCT.md) (users, voice, principles) and [DESIGN.md](DESIGN.md) (tokens, components, layout and copy rules) before any UI work.
6. [FEATURES.md](FEATURES.md): feature inventory (product.md wins on scope).
7. [docs/decisions.md](docs/decisions.md): every decision and who made it, by milestone. Read the latest sections first.
8. As needed: the handoff PDF in `docs/reference/`, [docs/deploy.md](docs/deploy.md) (Vercel and the API key), [docs/evidence/](docs/evidence/) (heuristic evaluation, accessibility, measurement, AI log, session guide) and [docs/reviews/](docs/reviews/).

Also see [AGENTS.md](AGENTS.md): this Next.js version differs from older ones, so check `node_modules/next/dist/docs/` before relying on memory.

## Skills

Emil Kowalski's design-engineering skills (https://github.com/emilkowalski/skills, MIT, copied from commit 8660ace) are in `.claude/skills/`. If one is missing, tell Aidan rather than skipping it.

- `emil-design-eng`: interaction polish and finishing details on any UI change.
- `prototype`: try several versions of a screen behind a picker before building one. Keep prototypes in a dev-only route that production code never imports, and remove them once Aidan picks.
- `break-ui`: stress-test a screen with worst-case data (long briefs, many steps, long requirement labels). The data toggle is dev-only.
- `find-animation-opportunities`: propose motion (read-only). Momentum is unhurried, so most proposals should be rejected.
- `animate`: whenever you add or change motion. `choreograph`: when several elements move together.
- `review-animations`: run it on each screen with motion before calling that screen done.
- `apple-design`: for spring, sheet and gesture-like interactions, and visual hierarchy.
- `mobile-native`: for the phone pass (100vh, input zoom, tap highlights, safe areas).
- `learn-taste`: at the end of a session in which Aidan corrected the design, turn his corrections into rules in DESIGN.md. Never add a rule he didn't express.

The skills' own advice never overrides the rules above: tokens only, no arbitrary Tailwind values, WCAG 2.2 AA, and `prefers-reduced-motion` respected. Not installed (no fit yet): animate-expo, gestures, ask-sonner, animation-performance.

## Sources

- Order of authority: Aidan's latest decisions > the course brief (not in this repo) > the implementation handoff > Figma "Revision 3" > Figma "Revision 2".
- Figma: https://www.figma.com/design/cMfSfGqzvhUCPpCW0LwGaI/Momentum-v2. Never edit existing frames. New design work goes on the page "Design additions (post-R3)".

## Rules

- Follow Aidan's latest decisions and the handoff. If sources conflict, flag it; do not silently change scope.
- Do not expand the MVP. Keep code understandable.
- Reuse tokens and components. No hard-coded colors, no arbitrary Tailwind values (`p-[13px]`, `text-[#111]`), no default shadcn styling. `src/design-rules.test.ts` enforces this. Target WCAG 2.2 AA.
- Status copy must be truthful: never "saved" without a confirmed write, never imply anything was submitted.
- Protect credentials. `OPENAI_API_KEY` lives only in `.env.local` and in Vercel. Never put it in browser code, chat, prompts, issues or git, and never ask Aidan to paste it anywhere.
- Preserve user input and progress.
- One feature branch per milestone, small meaningful commits, a PR for review. Never merge without Aidan's instruction. Do not push unless asked.
- Test what you changed and report what was actually verified, including what failed or was skipped.
- Never fabricate research, participant results, quotes or metrics. Mark anything not yet done as pending.
- Keep the repo clean: concise docs, no plan dumps, one-off scripts or case-study drafts. The case study is not part of this repo.
- Nothing may assume six steps. Derive counts from the data.
- Record decisions in [docs/decisions.md](docs/decisions.md) and keep [docs/status.md](docs/status.md) accurate (planned, implemented or verified).
