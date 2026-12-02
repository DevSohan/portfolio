import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from './index';
const meta = { title: 'Base/Link', component: Link, args: { children: 'Read the story', href: '#story' } } satisfies Meta<typeof Link>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const External: Story = { args: { children: 'Visit example.com', href: 'https://example.com', target: '_blank', rel: 'noreferrer' } };
