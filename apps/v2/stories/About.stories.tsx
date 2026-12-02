import type { Meta, StoryObj } from "@storybook/react-vite";
import { About } from "../components/About";
import { content } from "../data/content";

const meta = {
  title: "Portfolio/About",
  component: About,
  args: { data: content.about },
} satisfies Meta<typeof About>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
