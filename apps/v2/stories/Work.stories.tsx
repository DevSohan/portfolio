import type { Meta, StoryObj } from "@storybook/react-vite";
import { Work } from "../components/Work";
import { content } from "../data/content";
import work from "../data/work.json";

const meta = {
  title: "Portfolio/Work",
  component: Work,
  args: { data: content.work, work },
} satisfies Meta<typeof Work>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
