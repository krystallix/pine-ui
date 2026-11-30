import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox, Label } from "../src";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="grid gap-3">
      <div className="flex items-center gap-2.5">
        <Checkbox id="wire-flow" defaultChecked />
        <Label htmlFor="wire-flow">Show wire flow</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <Checkbox id="grid-snap" />
        <Label htmlFor="grid-snap">Snap terminals to 10px grid</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <Checkbox id="locked-opt" disabled defaultChecked />
        <Label htmlFor="locked-opt">Locked option</Label>
      </div>
    </div>
  ),
};
