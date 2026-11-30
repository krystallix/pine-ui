import type { Meta, StoryObj } from "@storybook/react";
import { Separator } from "../src";

const meta = {
  title: "Components/Separator",
  component: Separator,
  tags: ["autodocs"],
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HorizontalAndVertical: Story = {
  render: () => (
    <div className="max-w-sm space-y-4">
      <div className="space-y-1">
        <p className="text-xs font-medium text-foreground">Piné UI</p>
        <p className="text-xs text-muted-foreground">
          Hairline 1px structure matching the RelayFlow design system.
        </p>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-3 text-xs text-muted-foreground">
        <span>Edit</span>
        <Separator orientation="vertical" />
        <span>Simulate</span>
        <Separator orientation="vertical" />
        <span>Export</span>
      </div>
    </div>
  ),
};
