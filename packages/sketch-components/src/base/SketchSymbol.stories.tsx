import type { Meta, StoryObj } from "@storybook/react-vite";
import { SketchSymbol } from "./index";
const meta = {
  title: "Base/SketchSymbol",
  component: SketchSymbol,
  args: { kind: "star" },
} satisfies Meta<typeof SketchSymbol>;
export default meta;
export const Star: StoryObj<typeof meta> = {};
export const Arrow: StoryObj<typeof meta> = { args: { kind: "arrow" } };
