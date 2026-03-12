import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GiftOptionsBlock } from './GiftOptionsBlock';

describe('GiftOptionsBlock', () => {
  it('renders heading and all options', () => {
    render(
      <GiftOptionsBlock
        heading="Stöd vårt arbete"
        intro="Välj hur du vill bidra."
        options={[
          {
            id: 'money',
            title: 'Ge pengar',
            description: 'Engångsgåva eller månadsgåva.',
            ctaLabel: 'Välj gåva'
          },
          {
            id: 'volunteer',
            title: 'Bli volontär',
            description: 'Bidra med tid och kompetens.',
            ctaLabel: 'Anmäl intresse'
          }
        ]}
      />
    );

    expect(screen.getByRole('heading', { name: 'Stöd vårt arbete' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Välj gåva: Ge pengar' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Anmäl intresse: Bli volontär' })).toBeInTheDocument();
  });
});
