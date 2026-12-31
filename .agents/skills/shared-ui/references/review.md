# Review before handing over

Use this as a practical acceptance gate, not a reason to invent extra tasks.

## Behavior and composition

- The implementation satisfies the agreed feature requirements and no conflicting module ownership/data contract changes were introduced.
- Reused SDK primitives or behavior utilities, shared components and semantic tokens; no new duplicate behavioral library, alternative icon pack, global reset, or surprise dependency.
- New variants are intentional and reused; no duplicated component trees for responsive states. Local CSS is permitted when clearer or shorter.
- Click/tap, keyboard navigation, focus order, Escape/outside dismissal, selection, disabled/value states and appropriate accessible names all work. Not all features need all states; evaluate those that apply.
- Real inputs preserve caret and value; invalid input or unavailable state is handled, no broken route or pretend action.
- Test clear, empty, no-match, loading/error and long/overflow scenarios actually supported by the feature.

## Visual review

- Inspect actual rendered narrow mobile (around 350–390 px) and desktop (around 1280–1440 px), light and dark. Verify intermediate layout if needed. Screenshot or browser inspection is strongly preferred for visually significant changes; if unavailable, report that limitation.
- Check hierarchy, alignment, consistent radii, font weights, text truncation/wrapping, toolbar/popover boundaries, touch targets (at least 44 px for ordinary mobile controls), safe-area and overlays. Use sufficient contrast, a restrained but visible keyboard focus, reduced-motion and forced-color behavior.
- Verify spacing from content, not from screenshot alone; no meaningless statistics, ornament, redundant headings or excessive empty top areas. Do not fix unwanted whitespace by adding information users don't need.

## Code and team workflow

- Follow the repo requirements and baseline schedule. Keep React/JS simple and code in the assigned module. Use shared abstractions only for confirmed repeated needs; do not adopt new frameworks merely to reduce lines.
- Remove repetition, dead code, unnecessary comments, duplicated derived state, avoid needless nested loops, effects and elaborate selectors. Comments explain rationale, edge cases or external constraints, not what syntax already says.
- Use project formatting (Lost & Found: Prettier, single quotes, print width 100). Measure LOC consistently on actual source: report non-blank/comment-independent counts according to the agreed methodology, separate tests, generated/vendor/lockfiles and formatting differences, never compress code to improve a metric. Fewer bytes/lines are not success when quality regresses.
- From the Lost & Found `client` folder, after dependencies are available, run `npm test` and `npm run build`, plus focused real browser/interaction checks. Record actual failures or unrun checks. Do not claim tests passed merely because a library is accessible.
- Optional read-only skill audit: `python3 <skill-dir>/scripts/audit-ui.py <repo-root>`. It checks minimum stack and known design-system primitives/tokens; fix failures or identify the still-unapproved migration. It cannot establish accessibility or design quality.
- Before publishing shared changes, show the team what is proposed and why. Apply to assigned branches only with authorization, maintain accurate time/defect logs and preserve other modules. Agree shared data/layout changes, then integrate. No automatic repo commits, package changes or issue reporting are authorized just by loading this skill.
