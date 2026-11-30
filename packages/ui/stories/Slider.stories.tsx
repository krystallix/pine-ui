import type { Meta, StoryObj } from "@storybook/react";
import { Label, Slider } from "../src";

const meta = {
  title: "Components/Slider",
  component: Slider,
  tags: ["autodocs"],
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="grid max-w-xs gap-2">
      <Label variant="mono">Simulation speed</Label>
      <Slider defaultValue={60} min={0} max={100} />
    </div>
  ),
};
