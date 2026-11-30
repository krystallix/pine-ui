import type { Meta, StoryObj } from "@storybook/react";
import { AlertCircle, CheckCircle2, Info, TriangleAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "../src";

const meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllVariants: Story = {
  render: () => (
    <div className="grid max-w-md gap-3">
      <Alert variant="info" icon={<Info />}>
        <AlertTitle>Simulation ready</AlertTitle>
        <AlertDescription>
          All 12 control relays have valid coil references.
        </AlertDescription>
      </Alert>
      <Alert variant="warning" icon={<TriangleAlert />}>
        <AlertTitle>Unconnected terminal</AlertTitle>
        <AlertDescription>
          Terminal A2 on KA3 is not connected to 0V common.
        </AlertDescription>
      </Alert>
      <Alert variant="error" icon={<AlertCircle />}>
        <AlertTitle>Short circuit detected</AlertTitle>
        <AlertDescription>
          Direct path found between L1+ and 0V on rung 4.
        </AlertDescription>
      </Alert>
      <Alert variant="success" icon={<CheckCircle2 />}>
        <AlertTitle>Netlist verified</AlertTitle>
        <AlertDescription>
          Zero wiring errors detected across 3 sheets.
        </AlertDescription>
      </Alert>
    </div>
  ),
};
