import type { PropsWithChildren } from 'react';

export interface InfoSectionBlockProps extends PropsWithChildren {
  heading: string;
  lead?: string;
}

export function InfoSectionBlock({ heading, lead, children }: InfoSectionBlockProps) {
  return (
    <section className="info-section" aria-label={heading}>
      <h2>{heading}</h2>
      {lead ? <p className="info-section__lead">{lead}</p> : null}
      <div>{children}</div>
    </section>
  );
}
