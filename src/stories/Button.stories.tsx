import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../components/atoms/Button';

const meta = {
  title: 'Components/Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'radio',
      options: ['primary', 'secondary', 'ghost']
    },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg']
    }
  },
  parameters: {
    docs: {
      description: {
        component:
          'Base action control for both information and transaction-oriented flows. Ensure labels are specific and action-driven.'
      }
    },
    a11y: {
      config: {
        rules: [{ id: 'color-contrast', enabled: true }]
      }
    }
  }
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'Ge en gåva',
    variant: 'primary',
    size: 'md'
  }
};

export const Secondary: Story = {
  args: {
    children: 'Bli volontär',
    variant: 'secondary',
    size: 'md'
  }
};

export const Disabled: Story = {
  args: {
    children: 'Kontakta oss',
    variant: 'primary',
    disabled: true
  }
};
