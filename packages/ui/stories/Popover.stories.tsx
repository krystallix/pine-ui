import type { Meta, StoryObj } from "@storybook/react";
import {
  Button,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "../src";

const meta = {
  title: "Components/Popover",
  component: Popover,
  tags: ["autodocs"],
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Grid settings
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Canvas grid</PopoverTitle>
        <PopoverDescription>
          Adjust minor grid spacing and terminal snap increment.
        </PopoverDescription>
        <div className="mt-3 grid gap-2">
          <div className="flex flex-col gap-1">
            <Label htmlFor="grid-minor" variant="mono">
              Minor grid (px)
            </Label>
            <Input id="grid-minor" defaultValue="20" size="sm" />
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="grid-snap-val" variant="mono">
              Snap step (px)
            </Label>
            <Input id="grid-snap-val" defaultValue="10" size="sm" />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  ),
};
