---
name: shared-ui
description: Create, refine, or review UI and reusable components for Lost & Found or another project explicitly adopting its shared UI standard. Use for React interfaces, responsive layouts, theme and visual consistency, component design, accessibility, or code simplification with UI SDK, Tailwind CSS, Geist, and Phosphor.
---

# Shared UI standard

Build the smallest complete, useful, well-crafted interface that fits the product. The skill captures the team's proposed Lost & Found standard and transferable design decisions, not permission to change other people's modules or migrate an unrelated stack.

## Start with the product and existing system

- Read the requested requirements, current routes, shared components, theme tokens, installed dependencies and data contract before writing code. For Lost & Found, read [the project reference](references/lost-and-found.md); the actual checked-out files take precedence over the snapshot. Do not silently disregard newer team-approved changes.
- Identify the user's goal, information hierarchy and necessary action/state. Keep only information and controls that help someone complete that goal. Do not add decorative metrics, meaningless labels or cards just to fill a layout.
- Preserve the agreed interface contract and module ownership. If the request needs a new shared dependency, data field, route, or layout change affecting another member, propose it for review rather than silently changing their work. Baseline requirements precede code; document later approved changes separately.

## The stack is a requirement

For projects adopting this standard:

1. **UI SDK** ([ui-sdk.dev](https://ui-sdk.dev/docs/react)) provides behavior. Use `@ui-sdk/react` parts for interactive controls and `@ui-sdk/core` for behavior and utility functions. Do not reinvent focus, keyboard selection, popovers, dialogs, calendars, typeahead, or fuzzy matching when the SDK already supports them. Native semantic HTML remains appropriate for static content, links, headings, lists and simple native behavior.
2. **Tailwind CSS v4** ([Tailwind docs](https://tailwindcss.com/docs)) provides layout, spacing, and styling through semantic tokens. Keep the current prefix, layers and build integration. Use modern CSS or a small component stylesheet when a state, animation or selector is clearer there; do not force long utility strings or duplicated CSS.
3. **Geist Sans** ([Geist typography](https://vercel.com/geist/typography)) and **Phosphor** ([icons](https://phosphoricons.com/)) provide coherent typography and icons. Use existing font, color and icon conventions rather than introducing a second design system.

When building or optimizing a component, consult [component.build](https://component.build/) for component patterns if available, along with the official [UI SDK](https://ui-sdk.dev/docs/react) and [shadcn/ui component designs](https://ui.shadcn.com/docs/components). Consult [Geist](https://vercel.com/geist), including its published design spec when available, for hierarchy and theme treatment. Use references for API composition, state handling and visual details; do not import shadcn/Radix or another competing behavioral library merely to copy appearance. If a reference is unreachable, say so and use the verified official docs and local implementation; never invent its contents.

In the installed client, read `node_modules/@ui-sdk/react/docs/llms.txt` before using SDK APIs. For a custom primitive, search relevant sections of `docs/core.md` and read `docs/rendering.md` beside it. Follow the version-matched official `ui-sdk` skill at `node_modules/@ui-sdk/core/skills/ui-sdk/SKILL.md` if present; [official installation instructions](https://ui-sdk.dev/docs/agents/skills) are available if not. Read these resources instead of guessing beta APIs. If the project is missing mandatory packages, report that and use the agreed installation procedure rather than silently switching stacks.

## Apply the companion skills

Use [the skills routing table](references/companion-skills.md). Apply Ponytail on implementation/refactoring and the official UI SDK skill on interactive component work. For substantial layouts and new components use Jakub Krehel's relevant `better-layout`, `better-typography`, `better-ui`, and `better-accessibility`; use `better-interface` for the whole final screen review. Apply Emil Kowalski's `emil-design-eng` on interaction and motion, plus `mobile-native` for meaningful mobile behavior. Use an approved Unslop code review at the end. Read only the relevant installed skill, not the whole ecosystem; the reference contains original sources, install guidance and narrower routing. If missing, consult the verified source and report the limitation rather than claim use or silently install software. The project's own requirements, UI SDK/Tailwind stack and approved taste direction take precedence.

## Component design and simplification

- Reuse a shared component first. Decide whether a new behavior belongs in the existing component via a narrowly justified variant, in a feature-local composition, or in a new primitive. Do not wrap everything in interchangeable abstractions for hypothetical future use.
- Separate interaction behavior, appearance and feature data. Use composable parts and meaningful APIs such as variant, size and icon-only controls. Prefer simple state/derived data and CSS selectors over effects, copied state, duplicate desktop/mobile JSX and ad hoc event handlers.
- Use one semantic token system for surface, text, muted, hover, focus and state colors. Set tokens once; local components consume them and adapt to both color schemes. Keep a single source of truth for variant and size styling.
- Use the same responsiveness and accessible interactions at all sizes. Create a genuinely smaller mobile presentation through layout, not duplicate screens. Consult [component patterns](references/component-patterns.md) for detailed implementation and interaction choices.

## Visual and experience review

- Favor a calm, monochrome, Geist-like hierarchy, compact controls and meaningful space; use color sparingly for semantic state. No ornamental eyebrow text, oversized headings, gratuitous pill wrappers, fake metrics, unnecessary cards, or nested borders. Let the content and function determine the hierarchy.
- Make controls look actionable without dominating the page. Use familiar icons for familiar actions with accessible names; use labels where an icon is ambiguous. Keep contextual actions in context; navigation should tell users where they are. Do not turn a filter into a separate navigation item or display an unimplemented destination.
- Provide complete keyboard and pointer behavior, visible yet restrained focus, readable contrast, appropriate touch targets, reduced motion, overflow and empty/loading/error states. Never remove usable keyboard focus just to make an interface appear minimal.
- For meaningful visual changes, inspect the actual result on desktop and mobile in light and dark, including long data, keyboard navigation and overlays. Use screenshots only as verification, not a substitute for behavior tests.

## Completion gate

Read [the review checklist](references/review.md), run the applicable test/build commands, inspect the changed UI and check that the design-system contract is still satisfied. For the Lost & Found stack an optional read-only check is `python3 scripts/audit-ui.py <repo-root>` (the script lives in this skill folder). It detects missing shared dependencies and foundation tokens, not aesthetic quality. A dependency migration or shared-system change needs the team's agreement; do not commit/push on their behalf unless they requested it.

Report what changed, which existing components/behaviors were reused, the validation actually performed and any unresolved issue. Prefer less code only where it preserves or improves clarity, functionality and accessibility. Do not minify or hide lines to game LOC.
