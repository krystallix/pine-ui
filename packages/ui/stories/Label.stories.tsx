import type { Meta, StoryObj } from "@storybook/react";
import { Input, Label } from "../src";

const meta = {
  title: "Components/Label",
  component: Label,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "mono"],
    },
    required: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Workspace name",
    variant: "default",
  },
};

export const Variants: Story = {
  render: () => (
    <div className="grid max-w-xs gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="label-sans" required>
          Project title
        </Label>
        <Input id="label-sans" placeholder="Control Panel 01" />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="label-mono" variant="mono" required>
          Net reference
        </Label>
        <Input id="label-mono" placeholder="KA1 / 24V DC" />
      </div>
    </div>
  ),
};
