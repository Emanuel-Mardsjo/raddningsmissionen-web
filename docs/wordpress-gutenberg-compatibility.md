# WordPress + Gutenberg Compatibility Notes

## Target integration model

- Consumer: custom WordPress theme
- Build conventions: `@wordpress/scripts` available for block build/runtime compatibility
- Prototyping: Storybook as source-of-truth for UI and interaction contracts

## Compatibility guidelines

1. Keep components framework-light and serializable through block attributes where possible.
2. Separate presentational components from data-fetching logic.
3. Avoid direct assumptions about routing, hydration, or SPA-only behavior.
4. Ensure all interactive components still degrade gracefully in server-rendered contexts.

## Near-term TODO when Figma variables arrive

- Map Figma variables to `src/tokens/design-tokens.ts`
- Generate CSS variable output from token source
- Freeze naming and alias strategy before scale-out
