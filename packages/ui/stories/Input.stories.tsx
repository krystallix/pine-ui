import type { Meta, StoryObj } from "@storybook/react";
import { Input, Label } from "../src";

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    invalid: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Search symbols",
    className: "max-w-xs",
  },
};

export const States: Story = {
  render: () => (
    <div className="grid max-w-xs gap-5">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="input-default" variant="mono">
          Search symbols
        </Label>
        <Input id="input-default" placeholder="relay, coil, timer" />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="input-error" variant="mono">
          Symbol reference
        </Label>
        <Input id="input-error" defaultValue="circut 01" invalid />
        <p className="font-mono text-xs text-destructive">Invalid symbol</p>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="input-disabled" variant="mono">
          Locked field
        </Label>
        <Input
          id="input-disabled"
          defaultValue="Locked in simulation"
          disabled
        />
      </div>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="grid max-w-xs gap-3">
      <Input size="sm" placeholder="Small (28px)" />
      <Input size="md" placeholder="Medium (32px)" />
      <Input size="lg" placeholder="Large (36px)" />
    </div>
  ),
};
