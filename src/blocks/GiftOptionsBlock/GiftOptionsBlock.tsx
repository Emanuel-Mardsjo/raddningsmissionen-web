import { Button } from '../../components/atoms/Button';
import { InfoCard } from '../../components/molecules/InfoCard';

export interface GiftOption {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
}

export interface GiftOptionsBlockProps {
  heading: string;
  intro: string;
  options: GiftOption[];
}

export function GiftOptionsBlock({ heading, intro, options }: GiftOptionsBlockProps) {
  return (
    <section className="gift-options" aria-labelledby="gift-options-heading">
      <div className="gift-options__header">
        <h2 id="gift-options-heading">{heading}</h2>
        <p>{intro}</p>
      </div>
      <div className="gift-options__grid">
        {options.map((option) => (
          <InfoCard key={option.id} title={option.title}>
            <p>{option.description}</p>
            <Button fullWidth variant="secondary" aria-label={`${option.ctaLabel}: ${option.title}`}>
              {option.ctaLabel}
            </Button>
          </InfoCard>
        ))}
      </div>
    </section>
  );
}
