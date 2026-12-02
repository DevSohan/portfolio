import type { Meta, StoryObj } from "@storybook/react-vite";
import { Hero } from "../components/Hero";
import { content } from "../data/content";

const meta = {
  title: "Portfolio/Hero",
  component: Hero,
  args: { data: content.hero },
} satisfies Meta<typeof Hero>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
