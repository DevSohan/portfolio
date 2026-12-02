import type { Meta, StoryObj } from "@storybook/react-vite";
import { Projects } from "../components/Projects";
import { content } from "../data/content";
import projects from "../data/projects.json";

const meta = {
  title: "Portfolio/Projects",
  component: Projects,
  args: { data: content.projects, projects },
} satisfies Meta<typeof Projects>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
