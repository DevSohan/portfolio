import type { Meta, StoryObj } from "@storybook/react-vite";
import { Research } from "../components/Research";
import { content } from "../data/content";

const meta = {
  title: "Portfolio/Research",
  component: Research,
  args: { data: content.research },
} satisfies Meta<typeof Research>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
