import type { Meta, StoryObj } from "@storybook/react-vite";
import { SketchCarousel } from "./SketchCarousel";
import { Card } from "./index";

const meta = {
  title: "Base/SketchCarousel",
  component: SketchCarousel,
  args: {
    label: "Examples",
    labels: ["First", "Second", "Third"],
    className: "story-carousel",
    children: [
      <Card key="first">First</Card>,
      <Card key="second">Second</Card>,
      <Card key="third">Third</Card>,
    ],
  },
} satisfies Meta<typeof SketchCarousel>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
