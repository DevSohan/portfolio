import type { Meta, StoryObj } from "@storybook/react-vite";
import { WorkItem } from "../components/WorkItem";
import work from "../data/work.json";

const meta = {
  title: "Portfolio/WorkItem",
  component: WorkItem,
  args: { job: work[0] },
} satisfies Meta<typeof WorkItem>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
