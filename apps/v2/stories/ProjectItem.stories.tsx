import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProjectItem } from "../components/ProjectItem";
import projects from "../data/projects.json";

const meta = {
  title: "Portfolio/ProjectItem",
  component: ProjectItem,
  args: { project: projects[0], index: 0 },
} satisfies Meta<typeof ProjectItem>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
