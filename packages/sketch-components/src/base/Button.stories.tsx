import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './index';
const meta = { title: 'Base/Button', component: Button, args: { children: 'Make a mark' } } satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Ghost: Story = { args: { variant: 'ghost' } };
export const Disabled: Story = { args: { disabled: true } };
