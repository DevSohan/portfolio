import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skills } from "../components/Skills";
import { content } from "../data/content";
import skills from "../data/skills.json";

const meta = {
  title: "Portfolio/Skills",
  component: Skills,
  args: { data: content.skills, skills },
} satisfies Meta<typeof Skills>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
