import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, Heading, Paragraph, Button } from './index';
const meta = { title: 'Base/Card', component: Card } satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { args: { children: 'A note on paper.' } };
export const WithContent: Story = { args: { children: <><Heading level={3}>A little idea</Heading><Paragraph>Every great project starts somewhere.</Paragraph><Button variant="secondary">Explore</Button></> } };
