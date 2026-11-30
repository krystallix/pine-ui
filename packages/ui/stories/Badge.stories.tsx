import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../src";

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["neutral", "accent", "success", "destructive", "info"],
    },
    dot: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="neutral" dot>
        idle
      </Badge>
      <Badge variant="accent" dot>
        energized
      </Badge>
      <Badge variant="success" dot>
        verified
      </Badge>
      <Badge variant="destructive" dot>
        short circuit
      </Badge>
      <Badge variant="info" dot>
        24V DC
      </Badge>
    </div>
  ),
};
