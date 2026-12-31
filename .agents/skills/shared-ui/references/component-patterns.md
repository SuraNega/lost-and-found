# Component creation and optimization

## Decision order

1. Find the existing primitive and any feature composition that already does the job.
2. If the exact interaction isn't implemented, check the installed UI SDK component pages, then its behavior utilities. Use the [official UI SDK skill](https://ui-sdk.dev/docs/agents/skills) for composition.
3. Before creating or optimizing a component with visual/behavioral complexity, consult [component.build](https://component.build/) and [shadcn/ui components](https://ui.shadcn.com/docs/components) for composition, variant ergonomics and interaction/state patterns, plus [Geist foundations](https://vercel.com/geist). Adapt to the project's SDK, tokens and product. component.build was supplied as a preferred reference but not reachable during skill creation; retry when needed. Do not claim it specifies something you did not read.
4. Choose the smallest maintainable abstraction. Native semantic content is not an SDK replacement; do not force a library around headings and lists. Do not use imported design system code as a substitute for understanding its behavior.
5. Verify implementation, not just appearance.

## Button

Existing `client/src/components/Button.jsx` wraps `@ui-sdk/react/button` and exports `buttonProps` for controls that already have SDK behavior. Reuse the visual variant on an SDK popover trigger, calendar button, input clear, toggle, etc. rather than nesting buttons.

```jsx
import { Button, buttonProps } from '../../components/Button.jsx';
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover';
import { FunnelSimple } from '@phosphor-icons/react';

<Button variant="secondary" size="sm">Clear</Button>

<Popover>
  <PopoverTrigger
    {...buttonProps({ variant: 'secondary', size: 'sm', iconOnly: true })}
    aria-label="Filter reports"
  >
    <FunnelSimple size={20} aria-hidden="true" />
  </PopoverTrigger>
  <PopoverContent className="menu-panel">…</PopoverContent>
</Popover>
```

- `primary`: one principal action in its context, visually strong. `secondary`: real alternative or visible utility. `ghost`: quiet action. `link`: text action; actual navigation is a semantic link.
- `size`: sm/md/lg, existing desktop heights 34/40/44 px. On mobile at least 44px target size. `iconOnly` uses a square target and accessible name. An icon with text uses a normal button, not an icon-only variant.
- Use Phosphor consistently. Prefer normal X for clear, familiar symbols for theme/filter/history, accessible labels even if visually omitted. Decorative icons are hidden from assistive technology. Keep the actual target larger than its icon.
- Keep disabled, hover, focus, pressed/selected, expanded and loading states meaningful. Do not use an indistinguishable link visual for a significant action. Never introduce separate CSS classes for each one-off variant across modules.
- A wrapper should forward appropriate SDK props and preserve native semantics/event handling. Add an API option only when the repeated need is concrete.

## Search and filtering

Reuse `SearchBox` (SDK InputGroup, Input, InputClear + Phosphor). Controlled props: `label,value,onChange,className?,clearLabel?`. Resting surface matches secondary buttons. On focus it darkens subtly; focus remains perceivable, caret visible. Magnifying glass is present when empty and unfocused, then slides/scales/fades out when focused/filled. Clear X is right-aligned and shown only when content exists. Avoid conspicuous outline or decorative underline; retain a clear, accessible keyboard focus indication, especially forced-colors. On mobile keep touch and 16px input text comfortable. Respect reduced-motion.

Where fuzzy search is useful, reuse `fuzzyScore`, `matchRanges` and `matchSegments` from `@ui-sdk/core/text-match`. Read current package docs/exports rather than importing a guessed function. Use local filtering for small existing datasets, not a new search server or a command palette. Do not add fuzzy matching if exact lookup suits the feature. Longer option lists should be searchable and scrollable; location selections should display relevant location information, not unrelated record titles or fabricated coordinates.

Filter trigger may be a familiar icon-only button with accessible name. Anchor the panel to the toolbar rather than relying only on the trigger when it needs to align with both edges of the toolbar. Use the SDK popover dismissal/keyboard/focus behavior. Distinguish active filters and provide unobtrusive clear/remove actions; show only the appropriate filter fields. Preserve one actual responsive component, not desktop and mobile duplicates. Avoid repeating an obvious subview label above its search field; use compact back button with clear affordance and an accessible heading.

Use SDK Calendar when date range behavior is needed. Keep the displayed range and draft selection coherent; disable Apply until complete, give Clear a visible secondary action, support keyboard, and show range start/end via rounded fills with range-between background aligned across rows. Don't duplicate the start/end display above a calendar merely for decoration. Ensure enough contrast and continuous range without sharp isolated corners.

## Layout, typography, motion

Use one shell and semantic landmarks. Prefer compact grouped list layouts over countless individual cards. Let the data determine the information hierarchy, use a fixed-width icon region so text aligns, readable primary name, compact secondary metadata, and balanced right-aligned location/date or equivalent context. Avoid large blank headers at mobile widths, minuscule text, unneeded badges, giant statistics, and clutter. For desktop use space with deliberate alignment and a content width fitting the data; don't make every narrow mobile panel giant or cram extra content.

Use Geist typography; reserve bold/size for meaning, not ornament. Reuse functional context-aware typography rather than defaulting to a large hero or eyebrow text. Monochrome surfaces and barely perceptible depth generally work better than bright colors or heavy borders. Icons/avatars and rounded panels should belong to the same radius/spacing family. Different visual hierarchy may be appropriate for different functions.

Motion should communicate a change (filter opens, item moves, focus/search changes) rather than decorate every interaction. Keep it subtle, fast, interruptible, and respect `prefers-reduced-motion`. Preserve layout stability, pointer targets and keyboard access. Test short screens and large text.
