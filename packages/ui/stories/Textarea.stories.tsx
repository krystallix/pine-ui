import type { Meta, StoryObj } from "@storybook/react";
import { Label, Textarea } from "../src";

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  argTypes: {
    resize: {
      control: "select",
      options: ["none", "vertical", "both"],
    },
    invalid: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="grid max-w-sm gap-1.5">
      <Label htmlFor="notes" variant="mono">
        Wiring notes
      </Label>
      <Textarea
        id="notes"
        placeholder="Document terminal blocks, wire gauges, or interlock constraints."
      />
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div className="grid max-w-sm gap-4">
      <Textarea defaultValue="Invalid netlist entry" invalid />
      <Textarea defaultValue="Locked during active simulation" disabled />
    </div>
  ),
};
