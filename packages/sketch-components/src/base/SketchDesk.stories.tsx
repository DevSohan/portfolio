import type { Meta, StoryObj } from '@storybook/react-vite';
import { SketchDesk } from './index';
const meta = { title: 'Base/SketchDesk', component: SketchDesk } satisfies Meta<typeof SketchDesk>;
export default meta;
export const Default: StoryObj<typeof meta> = { args: {} };
