# Storybook Authoring Guidelines

## Story contract (required)

Each component/block story set must include:

1. Default state
2. Interactive state(s)
3. Edge state(s), such as disabled, empty, long-text, or error
4. Accessibility notes in docs (labeling, keyboard behavior, semantics)

## Authoring rules

- Stories are documentation-first, not demo-only.
- Use realistic Swedish content for this project domain.
- Keep args serializable and control-friendly.
- Avoid hidden behavior in decorators unless documented.

## Gutenberg alignment

- Favor compositions that map naturally to block structures.
- Keep rendering editor-safe and avoid DOM assumptions tied to front-end only runtime.
- Document expected backend/WordPress integration points in story descriptions.
