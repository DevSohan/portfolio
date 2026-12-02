import type { Meta, StoryObj } from "@storybook/react-vite";
import { Focus } from "../components/Focus";
import { content } from "../data/content";

const meta = {
  title: "Portfolio/Focus",
  component: Focus,
  args: { data: content.focus },
} satisfies Meta<typeof Focus>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
