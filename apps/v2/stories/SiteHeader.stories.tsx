import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteHeader } from "../components/SiteHeader";
import { content } from "../data/content";

const meta = {
  title: "Portfolio/SiteHeader",
  component: SiteHeader,
  args: { data: content.header },
} satisfies Meta<typeof SiteHeader>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
