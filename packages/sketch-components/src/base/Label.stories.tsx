import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input, Label } from './index';
const meta = { title: 'Base/Label', component: Label, args: { children: 'Your name', htmlFor: 'name' } } satisfies Meta<typeof Label>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: (args) => <><Label {...args} /><Input id="name" /></> };
export const Required: Story = { render: () => <><Label htmlFor="required">Your name (required)</Label><Input id="required" required /></> };
