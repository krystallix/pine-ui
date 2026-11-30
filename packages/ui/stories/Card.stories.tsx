import type { Meta, StoryObj } from "@storybook/react";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "../src";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    elevation: {
      control: "select",
      options: ["flat", "raised", "overlay"],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args} className="max-w-sm">
      <CardHeader>
        <CardTitle>Component library</CardTitle>
        <CardDescription>
          Configure parameters for the selected control relay.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="coil-ref" variant="mono">
            Coil reference
          </Label>
          <Input id="coil-ref" defaultValue="KA1" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="coil-voltage" variant="mono">
            Rated voltage
          </Label>
          <Input id="coil-voltage" defaultValue="24 V DC" />
        </div>
      </CardContent>
      <CardFooter className="justify-end">
        <Button variant="outline" size="sm">
          Cancel
        </Button>
        <Button variant="primary" size="sm">
          Apply
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const Elevations: Story = {
  render: () => (
    <div className="grid max-w-3xl gap-6 sm:grid-cols-3">
      {(["flat", "raised", "overlay"] as const).map((elevation) => (
        <Card key={elevation} elevation={elevation}>
          <CardHeader>
            <CardTitle className="font-mono text-xs uppercase tracking-wider">
              {elevation}
            </CardTitle>
            <CardDescription>
              Surface elevation token matching the RelayFlow design system.
            </CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  ),
};
