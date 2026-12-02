import type { Meta, StoryObj } from "@storybook/react-vite";
import { Ticker } from "../components/Ticker";
import { content } from "../data/content";

const meta = {
  title: "Portfolio/Ticker",
  component: Ticker,
  args: { items: content.ticker },
} satisfies Meta<typeof Ticker>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
