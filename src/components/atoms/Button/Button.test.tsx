import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('renders children and forwards click events', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Ge en gåva</Button>);

    const button = screen.getByRole('button', { name: 'Ge en gåva' });
    button.click();

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('supports disabled state', () => {
    render(
      <Button disabled variant="secondary">
        Kontakta oss
      </Button>
    );

    expect(screen.getByRole('button', { name: 'Kontakta oss' })).toBeDisabled();
  });
});
