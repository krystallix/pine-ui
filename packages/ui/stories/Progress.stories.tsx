import type { Meta, StoryObj } from "@storybook/react";
import { Progress } from "../src";

const meta = {
  title: "Components/Progress",
  component: Progress,
  tags: ["autodocs"],
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: 72,
  },
  render: (args) => (
    <div className="grid max-w-xs gap-4">
      <Progress value={35} size="sm" />
      <Progress {...args} size="md" />
    </div>
  ),
};
