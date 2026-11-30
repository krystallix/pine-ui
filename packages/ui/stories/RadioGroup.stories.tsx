import type { Meta, StoryObj } from "@storybook/react";
import { Label, RadioGroup, RadioGroupItem } from "../src";

const meta = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="manhattan">
      <div className="flex items-center gap-2.5">
        <RadioGroupItem id="r-manhattan" value="manhattan" />
        <Label htmlFor="r-manhattan">Orthogonal (Manhattan)</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <RadioGroupItem id="r-direct" value="direct" />
        <Label htmlFor="r-direct">Direct point-to-point</Label>
      </div>
    </RadioGroup>
  ),
};
