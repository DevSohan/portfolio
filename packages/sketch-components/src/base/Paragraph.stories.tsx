import type { Meta, StoryObj } from '@storybook/react-vite';
import { Paragraph } from './index';
const meta = { title: 'Base/Paragraph', component: Paragraph, args: { children: 'A little room for ideas, notes, and everything in between.' } } satisfies Meta<typeof Paragraph>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const LongText: Story = { args: { children: 'Good ideas often begin as a quick sketch on a blank page. Give them space to grow, make a few marks, and keep exploring until the pieces come together.' } };
