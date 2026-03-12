import type { Meta, StoryObj } from '@storybook/react';
import { tokens } from '../tokens/design-tokens';
import './Color.stories.css';

const PRIMITIVE_ORDER = ['gray', 'stone', 'teal', 'orange', 'green', 'yellow', 'red', 'white', 'black'];
const SEMANTIC_ORDER = ['background', 'text', 'icon', 'border'];

const primitiveGroups = Object.entries(tokens.color.primitives).reduce<Record<string, Array<[string, string]>>>(
  (acc, [name, value]) => {
    const group = name.split('-')[0] ?? 'other';
    acc[group] ??= [];
    acc[group].push([name, value]);
    return acc;
  },
  {}
);

const semanticGroups = Object.entries(tokens.color.semantic).reduce<Record<string, Array<[string, string]>>>(
  (acc, [name, value]) => {
    const group = name.split('-')[0] ?? 'other';
    acc[group] ??= [];
    acc[group].push([name, value]);
    return acc;
  },
  {}
);

const orderedPrimitiveGroups = Object.entries(primitiveGroups).sort(([a], [b]) => a.localeCompare(b));
const orderedSemanticGroups = Object.entries(semanticGroups).sort(([a], [b]) => a.localeCompare(b));

const sortByOrder = (entries: Array<[string, Array<[string, string]>]>, order: string[]) =>
  [...entries].sort(([a], [b]) => {
    const ai = order.indexOf(a);
    const bi = order.indexOf(b);
    const av = ai === -1 ? Number.MAX_SAFE_INTEGER : ai;
    const bv = bi === -1 ? Number.MAX_SAFE_INTEGER : bi;
    return av === bv ? a.localeCompare(b) : av - bv;
  });

const meta = {
  title: 'Foundations/Color',
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Color: Story = {
  render: () => (
    <main className="color-page">
      <section className="color-column">
        {sortByOrder(orderedPrimitiveGroups, PRIMITIVE_ORDER).map(([group, entries]) => (
          <div key={group} className="color-group">
            <div className="color-group__label">{group}</div>
            {entries.sort(([a], [b]) => a.localeCompare(b)).map(([name, value]) => (
              <div key={name} className="color-row">
                <span className="color-row__name">{name}</span>
                <span className="color-row__swatch" style={{ background: value }} />
              </div>
            ))}
          </div>
        ))}
      </section>

      <section className="color-column">
        {sortByOrder(orderedSemanticGroups, SEMANTIC_ORDER).map(([group, entries]) => (
          <div key={group} className="color-group">
            <div className="color-group__label">{group}</div>
            {entries.sort(([a], [b]) => a.localeCompare(b)).map(([name, value]) => (
              <div key={name} className="color-row">
                <span className="color-row__name">{name}</span>
                <span className="color-row__swatch" style={{ background: value }} />
              </div>
            ))}
          </div>
        ))}
      </section>
    </main>
  )
};
