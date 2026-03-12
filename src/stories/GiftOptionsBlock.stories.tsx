import type { Meta, StoryObj } from '@storybook/react';
import { GiftOptionsBlock } from '../blocks/GiftOptionsBlock';

const meta = {
  title: 'Blocks/Gift Options Block',
  component: GiftOptionsBlock,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Gutenberg-ready prototype block for financial gifts, collaborations, and volunteer conversion entry points.'
      }
    }
  }
} satisfies Meta<typeof GiftOptionsBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    heading: 'Stöd vårt arbete',
    intro:
      'Välj hur du vill bidra. Alla val ska vara möjliga att förstå, navigera och aktivera med tangentbord och skärmläsare.',
    options: [
      {
        id: 'money',
        title: 'Ge pengar',
        description: 'Stöd våra verksamheter med en engångsgåva eller månadsgåva.',
        ctaLabel: 'Välj gåva'
      },
      {
        id: 'collaboration',
        title: 'Inled samarbete',
        description: 'Utforska partnerskap med ert företag eller organisation.',
        ctaLabel: 'Kontakta oss'
      },
      {
        id: 'volunteer',
        title: 'Bli volontär',
        description: 'Engagera dig praktiskt och bidra med tid och kompetens.',
        ctaLabel: 'Anmäl intresse'
      }
    ]
  }
};
