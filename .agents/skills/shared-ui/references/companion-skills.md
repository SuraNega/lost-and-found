# Companion skills and routing

The shared-ui skill is the project's design contract. The following companion skills supply specialized techniques; use the relevant ones, not every skill on every tiny change. Locate installed Skills by their name, read their current instructions, and apply them within the requested feature and the repo's own design decisions. If absent, follow the official repository's installation procedure with the team's consent, or consult the relevant source guidance without installing. Do not pretend a skill was used if it was not available. Do not run other skills' external actions, autonomous rewrites, issue reports, dependency changes or broad migrations without authorization.

## Design, UI and UX: Jakub Krehel

Source: [jakubkrehel/skills](https://github.com/jakubkrehel/skills). The following names are verified in the original repository.

| Task | Apply |
|---|---|
| A meaningful new page or redesign | `better-layout` (hierarchy, grouping, responsive structure) and `better-typography` (legibility, scale and text behavior) |
| Creating or polishing a component | `better-ui` (surfaces, optical alignment, radius, icons and shadows) |
| Interactive behavior, forms, dialogs, filter controls | `better-accessibility`; use UI SDK behavior first |
| Changes to layout, typography, color, states or writing that need a holistic check | `better-interface` as the final visual/UX review, rather than independently re-running every review |
| New semantic theme tokens or contrast fixes | `better-colors`, but preserve the adopted semantic palette unless a change is approved |
| Labels, empty states, messages or confirmations | `better-writing` |
| Explicitly asked to inspect a PR, test a component under extreme conditions or audit layouts across widths | `interface-review`, `break`, or `viewport-audit` respectively; respect their scope and user-invoked status |
| Prototype from an approved screenshot/Figma; compare variants only when requested | `build-design`, or `variant` for a deliberate comparison |

Source install instructions: the author documents `npx skills add jakubkrehel/skills`. Install only the relevant reviewed skills in the agreed project/agent location, not an unreviewed global bundle. The skill IDs above were checked against the source's current README.

## Motion, interaction and product polish: Emil Kowalski

Source: [emilkowalski/skills](https://github.com/emilkowalski/skills), [author's skill guide](https://aiforui.dev/skills). Verified current names:

- `emil-design-eng`: apply for interactive components, motion, focus transitions, popover entry/exit and visual polish. Decide whether something should animate before experimenting with timings. Keep actual motion consistent with our restrained design.
- `improve-animations review`: use on a significant existing motion change or animation regression. Use its audit/find modes only for an explicitly requested broader motion review. Don't add motion merely because one can.
- `mobile-native`: use for material mobile interactions including touch, safe areas, input behavior and small-screen polish.
- `ui-research`: use when the design problem needs examples of existing products before choosing a solution; consult component.build, Geist and shadcn patterns and optionally relevant visual references from Behance, Cosmos or Pinterest. Do not scrape or copy another brand or present unrelated aesthetic novelty as a requirement.
- `break-ui`: for a scoped stress test when long names, overflow, empty data and unusual content might break the design.
- `learn-taste`: after meaningful user feedback, record decisions and the reasons as small, explicit updates to the project's design reference. Treat new directions as local to the project; get team agreement before changing the shared baseline.

The official repository now routes older animation commands through `emil-design-eng` and `improve-animations`; check the installed version for its actual commands. Author's install command: `npx skills@latest add emilkowalski/skills`. Select only the needed skills. Do not let `pick-ui-library` replace our agreed UI SDK/Tailwind stack unless the team explicitly approves a change.

## Code restraint and de-slop

- [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail): apply the `ponytail` skill to all implementation/refactoring work. Reuse shared components, native platform features, built-in SDK utilities and straightforward logic. Remove unnecessary abstractions, not necessary behavior or validation.
- [boudra/unslop](https://github.com/boudra/unslop): a code-focused `unslop` variant, useful for a final review of code structure, repetition, comments and avoidable complexity. If the team has a different approved skill named unslop, use that approved version; do not install a competing copy solely because it shares the name. For interface copy, [westonhancock/unslop](https://github.com/westonhancock/unslop) is a prose-focused reference; prefer the project's voice and accurate facts, not blanket phrase removal. The name "unslop" is used by separate projects.

## Required UI behavior reference

Use the official [UI SDK skill](https://ui-sdk.dev/docs/agents/skills) from [vercel-labs/ui](https://github.com/vercel-labs/ui) or the copy packaged with the installed `@ui-sdk/core`. Its version-matched docs determine actual interaction API compatibility. Use it when creating or altering SDK components. Apply the project's appearance and UX contract instead of its default styling.

## Conflict and scope

Shared-ui defines the product's stack, tokens and taste direction. Companion skills supply techniques toward that outcome. If a companion suggests different colors, a competing UI library, larger components, added motion or a broad rewrite, don't apply it blindly; preserve the agreed local design and requirements. Skills are not a replacement for testing the rendered UI. At handoff identify which relevant skills were actually used and what evidence was checked.
