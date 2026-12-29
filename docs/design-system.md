# Proposed design system

The design uses Geist, Phosphor icons, Tailwind CSS and UI SDK. UI SDK provides interaction behavior and accessibility; our components define appearance.

## Theme and layout

`client/src/index.css` defines the semantic color tokens `--canvas`, `--bg`, `--surface`, `--popover`, `--hover`, `--text`, `--muted`, `--focus`, `--field-inset` and `--green`. Each adapts to light and dark themes. Tailwind utilities use the `spi:` prefix.

The desktop sidebar and mobile dock use the same navigation. The shared layout handles the page container and theme. Keep feature content in its module, with one responsive implementation rather than separate desktop and mobile pages. Full-width toolbars align with their content.

## Components

| Component | API |
| --- | --- |
| `Button` | `variant`: primary, secondary, ghost, link; `size`: sm, md, lg; `iconOnly` |
| `SearchBox` | `label`, `value`, `onChange`, optional `className` and `clearLabel` |
| `buttonProps()` | Apply shared button styles to a UI SDK control that already provides behavior |

Import these from `client/src/components/`. For example:

```jsx
<Button variant="secondary" size="sm">Clear</Button>
<Button variant="ghost" size="sm" iconOnly aria-label="Close"><X /></Button>
```

Use primary for the principal action, secondary for alternatives, ghost for quiet actions and link for text actions. Use links for navigation. An icon-only action needs an accessible label. The button sizes are 34, 40 and 44px on desktop, with at least 44px touch targets on mobile.

Search fields use the same resting surface as secondary buttons, darken on focus, and retain the caret. The search icon hides on focus or when text is present. Clear appears only when there is text. Keyboard focus remains visible on controls, and motion respects reduced-motion preferences.

Use `@apply` and semantic tokens for recurring styles. Use local CSS for feature-specific layouts or states, such as calendar ranges. Avoid copying component styles into each module.
