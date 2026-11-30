import type { Meta, StoryObj } from "@storybook/react";
import { Label, Switch } from "../src";

const meta = {
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="grid gap-3">
      <div className="flex items-center gap-2.5">
        <Switch id="snap-grid" defaultChecked />
        <Label htmlFor="snap-grid">Snap to grid</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <Switch id="auto-route" />
        <Label htmlFor="auto-route">Auto-route orthogonal wires</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <Switch id="disabled-switch" disabled />
        <Label htmlFor="disabled-switch">Disabled switch</Label>
      </div>
    </div>
  ),
};
