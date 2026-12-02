import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteFooter } from "../components/SiteFooter";
import { content } from "../data/content";

const meta = {
  title: "Portfolio/SiteFooter",
  component: SiteFooter,
  args: { data: content.footer },
} satisfies Meta<typeof SiteFooter>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
