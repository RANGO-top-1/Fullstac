// src/components/Checked/Checked.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { CustomSwitch } from './CustomSwitch';

const meta: Meta<typeof CustomSwitch> = {
  title: 'Components/Basic switches',
  component: CustomSwitch,
  tags: ['autodocs'],
  argTypes: {
    defaultChecked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    activeColor: { control: 'color' },
    label: { control: 'text' }, // <-- Управление текстом
    labelPlacement: {
      control: 'select', // <-- Выпадающий список
      options: ['top', 'bottom', 'left', 'right'],
      description: 'Расположение текста относительно переключателя',
    },
    onChange: { action: 'toggled' },
  },
};

export default meta;
type Story = StoryObj<typeof CustomSwitch>;

// 1. Обычный с текстом справа
export const WithLabel: Story = {
  args: {
    defaultChecked: true,
    disabled: false,
    activeColor: '#3b82f6',
    label: 'Enable notifications',
    labelPlacement: 'right',
  },
};

// 2. Текст снизу (как на вашем скриншоте)
export const LabelBottom: Story = {
  args: {
    defaultChecked: false,
    disabled: false,
    activeColor: '#3b82f6',
    label: 'Bottom',
    labelPlacement: 'bottom',
  },
};

// 3. Текст слева
export const LabelLeft: Story = {
  args: {
    defaultChecked: true,
    disabled: false,
    activeColor: '#3b82f6',
    label: 'Left',
    labelPlacement: 'left',
  },
};