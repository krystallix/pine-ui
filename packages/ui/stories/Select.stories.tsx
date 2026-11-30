import type { Meta, StoryObj } from "@storybook/react";
import {
  Label,
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../src";

const meta = {
  title: "Components/Select",
  component: Select,
  tags: ["autodocs"],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="grid max-w-xs gap-1.5">
      <Label variant="mono">Coil voltage</Label>
      <Select defaultValue="24vdc">
        <SelectTrigger>
          <SelectValue placeholder="Select voltage" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectGroupLabel>Direct Current</SelectGroupLabel>
            <SelectItem value="12vdc">12 V DC</SelectItem>
            <SelectItem value="24vdc">24 V DC</SelectItem>
            <SelectItem value="48vdc">48 V DC</SelectItem>
          </SelectGroup>
          <SelectGroup>
            <SelectGroupLabel>Alternating Current</SelectGroupLabel>
            <SelectItem value="120vac">120 V AC</SelectItem>
            <SelectItem value="230vac">230 V AC</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  ),
};
