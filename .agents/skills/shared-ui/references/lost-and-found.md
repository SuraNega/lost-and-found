# Lost & Found reference implementation

Source: [SuraNega/lost-and-found, branch amen](https://github.com/SuraNega/lost-and-found/tree/amen), reviewed 31 December 2026. The branch and its shared conventions are a team-review proposal, not a claim that main has adopted them. On a current checkout, read the current sources first. Do not replace another branch's work solely because this reference has a nicer layout.

## Where things live

- [CONTRIBUTING.md](https://github.com/SuraNega/lost-and-found/blob/amen/CONTRIBUTING.md) — workflow, requirements, baseline log, formatting and tests.
- [docs/design-system.md](https://github.com/SuraNega/lost-and-found/blob/amen/docs/design-system.md) — shared components, theme and layout.
- [docs/data-contract.md](https://github.com/SuraNega/lost-and-found/blob/amen/docs/data-contract.md) — existing shapes, ownership and open integration decisions.
- [client/package.json](https://github.com/SuraNega/lost-and-found/blob/amen/client/package.json) — React 19; React Router 7; UI SDK React/core 0.1.0-beta.26; Tailwind 4.3.5 with Vite plugin; Geist 1.10.0; Phosphor 2.1.10 as of this snapshot. Use the branch's current lockfile, not unapproved upgrades.
- [client/src/index.css](https://github.com/SuraNega/lost-and-found/blob/amen/client/src/index.css) and [App.jsx](https://github.com/SuraNega/lost-and-found/blob/amen/client/src/App.jsx) — shared tokens, root typography, theme prefs, navigation, responsive shell.
- [client/src/components/Button.jsx](https://github.com/SuraNega/lost-and-found/blob/amen/client/src/components/Button.jsx), [button.css](https://github.com/SuraNega/lost-and-found/blob/amen/client/src/components/button.css), [SearchBox.jsx](https://github.com/SuraNega/lost-and-found/blob/amen/client/src/components/SearchBox.jsx), [search-box.css](https://github.com/SuraNega/lost-and-found/blob/amen/client/src/components/search-box.css).
- [dashboard module](https://github.com/SuraNega/lost-and-found/tree/amen/client/src/modules/dashboards) — report list, filters and date-range implementation. Use it as a concrete worked example, not a template to duplicate.

## Theme and visual tokens

The current stylesheet uses `color-scheme`, `light-dark()`, semantic custom properties, and Tailwind v4 `@theme inline` aliases. UI SDK `createColorScheme` and `Preferences` handle theme preference; share it at the shell. Do not independently toggle theme per module.

| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--canvas` | #f3f3f3 | #151515 | Outer shell / dock |
| `--bg` | #fff | #1a1a1a | Main content inset |
| `--surface` | #f4f4f4 | #232323 | Secondary controls and icon backgrounds |
| `--popover` | #ececec | #303030 | Floating panel |
| `--hover` | #e6e6e6 | #303030 | Quiet interaction state |
| `--text` | #171717 | #f2f2f2 | Primary text / inverse primary action |
| `--muted` | #626262 | #aaa | Secondary text |
| `--focus` | #7c7c7c | #a0a0a0 | Visible keyboard focus |
| `--field-inset` | #e0e0e0 | #242424 | Secondary surfaces inside overlays |
| `--green` | #14633b | #91d6a7 | Positive/open state |

Use `spi:` on Tailwind v4 utility classes. Examples: `spi:flex`, `spi:gap-2`, `spi:text-app-text`, `spi:bg-app-surface`. In feature/component CSS reference the root stylesheet with `@reference` before `@apply`. Keep the existing Tailwind layer order and avoid adding a competing global reset. Prefer semantic aliases and local CSS variables over repeated arbitrary hex values. The table captures the actual proposal; centralize future approved changes rather than copying the hex values into every component.

Desktop uses an approximately 188px inset sidebar, compact navigation, and a lightly rounded content surface. The approved mobile direction is a full-width content surface inset from the top, compact contextual header, and a floating bottom dock over content with safe-area space and bottom padding. Same route logic and content on both; one flexible shell. Preserve the app's visual hierarchy when peers add pages. The mobile header identifies the current context; History is a contextual action and has a visible way back, not a giant redundant switch. Account uses a compact rounded-square avatar, actual identity when available and a popover. No fake account/logout behavior before authentication.

## Data and module boundaries

Use the agreed README fields (User `id,name,email,role`; Report `id,type,title,category,description,location,date,status,userId`; Claim `id,itemId,userId,proof,status`). `type` is lost/found; status is separate (open/closed common, other transitions not yet agreed). Dates use ISO strings; meaning of stored date and location schema remain team-integration decisions. Never manufacture status transitions, locations or identity. In this prototype ownership filters use the demo user; this is not server authorization.

Lost and Found modules own report creation/edit/close logic, Claims owns claim workflow, My Reports consumes own records. Current dashboard displays active lost/found groups and closed History, no unnecessary count cards. No broken detail links or duplicate CRUD implementation until the owners provide routes. Filter type, category, location, date *within the page* rather than inventing routes; search within the current user's records. Keep no-reports and no-matching-reports messages separate. These are actual dashboard requirements, not mandatory controls on unrelated pages.

Before merging, consult [requirements changes](https://github.com/SuraNega/lost-and-found/blob/amen/docs/amen-requirements-change.md). The design-system adoption and shared layout are proposed for team review. Maintain existing branch responsibilities and record requirements, review, defect and fix time accurately as required by the class.
