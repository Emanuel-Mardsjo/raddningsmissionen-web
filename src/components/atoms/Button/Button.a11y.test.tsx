import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { Button } from './Button';

expect.extend(toHaveNoViolations);

describe('Button accessibility', () => {
  it('has no detectable accessibility violations', async () => {
    const { container } = render(<Button>Ge en gåva</Button>);
    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });
});
