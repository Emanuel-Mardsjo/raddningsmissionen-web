import type { PropsWithChildren } from 'react';

export interface InfoCardProps extends PropsWithChildren {
  title: string;
  eyebrow?: string;
}

export function InfoCard({ title, eyebrow, children }: InfoCardProps) {
  return (
    <article className="info-card">
      {eyebrow ? <p className="info-card__eyebrow">{eyebrow}</p> : null}
      <h3 className="info-card__title">{title}</h3>
      <div className="info-card__content">{children}</div>
    </article>
  );
}
