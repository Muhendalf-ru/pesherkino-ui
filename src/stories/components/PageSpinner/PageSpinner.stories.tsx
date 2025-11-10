import type { Meta, StoryObj } from '@storybook/react';
import { PageSpinner } from './PageSpinner';

const meta: Meta<typeof PageSpinner> = {
  title: 'Components/PageSpinner',
  component: PageSpinner,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof PageSpinner>;

export const Small: Story = {
  args: {
    size: 60,
    variant: 'small',
  },
  parameters: {
    docs: {
      description: {
        story: 'Маленький спиннер с фиолетово-пурпурным градиентом',
      },
    },
  },
};

export const Default: Story = {
  args: {
    size: 80,
    variant: 'default',
  },
  parameters: {
    docs: {
      description: {
        story: 'Средний спиннер с красно-оранжевым градиентом',
      },
    },
  },
};

export const Large: Story = {
  args: {
    size: 100,
    variant: 'large',
  },
  parameters: {
    docs: {
      description: {
        story: 'Большой спиннер с розово-персиковым градиентом',
      },
    },
  },
};
