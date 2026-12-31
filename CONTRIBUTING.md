# Contributing

Proposed conventions for team review. Follow the [README](README.md) for the baseline schedule, branch assignments and required log entries.

## Working on a feature

- Work on your own branch and keep feature code in your assigned module. Discuss shared layout, components, dependencies and data changes before merging.
- Write and commit requirements before coding. Record later requirement changes separately.
- Use existing components before adding new ones. Prefer plain JavaScript, React and the APIs already installed.
- Format code with Prettier, single quotes and a 100-column print width. Use comments for decisions the code cannot explain.
- Check the affected feature on desktop and mobile. Run `npm test` and `npm run build` from `client` where applicable.
- Report defects against a requirement and commit fixes separately after partner review. Keep the baseline log accurate.

## Shared conventions

- [Data contract](docs/data-contract.md)
- [Design system](docs/design-system.md)
- [Shared UI agent skill](.agents/skills/shared-ui/SKILL.md): reusable implementation and review guidance, including companion skills and a read-only stack audit. Install or load the relevant companion skills before working on UI.

The development manager proposes updates to these conventions. The team agrees on them before integrating the branches.
