# Engineering Guidelines

## Purpose

Build a maintainable, WordPress-compatible design system and block prototype workspace with clear contracts and predictable quality.

## Core standards

1. TypeScript strict mode is required for all source files.
2. Components must expose explicit typed props and avoid implicit side effects.
3. Prefer composition over one-off variants to keep APIs stable.
4. Keep style tokens centralized in `src/tokens` and CSS custom properties.
5. Avoid framework lock-in in component contracts to keep Gutenberg integration smooth.

## Definition of Done (mandatory)

- Semantic HTML
- Keyboard operability
- ARIA only when needed
- Responsive behavior across mobile and desktop
- Storybook controls and docs included
- Unit tests and a11y checks passing

## Pull request quality gate

PRs must pass:

- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm build-storybook`
