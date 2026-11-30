import type { Meta, StoryObj } from "@storybook/react";
import { Avatar, AvatarFallback } from "../src";

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  tags: ["autodocs"],
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar size="sm">
        <AvatarFallback>RF</AvatarFallback>
      </Avatar>
      <Avatar size="md">
        <AvatarFallback>KA</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>PN</AvatarFallback>
      </Avatar>
    </div>
  ),
};
