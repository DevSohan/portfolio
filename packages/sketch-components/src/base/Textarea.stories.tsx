import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from './index';
const meta = { title: 'Base/Textarea', component: Textarea, args: { placeholder: 'Your notes…', 'aria-label': 'Notes' } } satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Empty: Story = {};
export const Filled: Story = { args: { defaultValue: 'A few notes for later.' } };
export const Disabled: Story = { args: { disabled: true } };
export const Invalid: Story = { args: { 'aria-invalid': true } };
