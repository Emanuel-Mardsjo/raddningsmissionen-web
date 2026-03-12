# Accessibility Standards (WCAG 2.2 AA)

This repository targets WCAG 2.2 level AA as a non-negotiable baseline.

## Required checks per component/block

1. Semantic structure: headings, lists, landmarks, and form controls use native HTML first.
2. Keyboard support: all interactive behavior is available without pointer input.
3. Focus visibility: visible focus indicator with at least 3:1 contrast against adjacent colors.
4. Contrast: text and interactive UI pass WCAG 2.2 AA contrast thresholds.
5. Target size: interactive targets are at least 24x24 CSS px where applicable.
6. Name, role, value: controls expose a clear accessible name and expected role/state.
7. Error prevention and messaging: forms provide explicit instructions, error text, and associations.
8. Motion sensitivity: avoid unnecessary motion and respect reduced motion where added.

## Test gates

- Automated: Storybook a11y addon + `jest-axe` tests in Vitest.
- Manual: keyboard-only pass, screen reader spot-check (VoiceOver/NVDA), zoom at 200%.
- CI: a11y regressions fail pull requests.
