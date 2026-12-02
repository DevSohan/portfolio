import type { Meta, StoryObj } from "@storybook/react-vite";
import { Contact } from "../components/Contact";
import { content } from "../data/content";

const meta = {
  title: "Portfolio/Contact",
  component: Contact,
  args: { data: content.contact },
} satisfies Meta<typeof Contact>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
