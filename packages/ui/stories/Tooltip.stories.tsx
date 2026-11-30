import type { Meta, StoryObj } from "@storybook/react";
import { Play } from "lucide-react";
import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../src";

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <TooltipProvider delay={150}>
      <div className="flex items-center gap-3 pt-8">
        <Tooltip>
          <TooltipTrigger render={<Button variant="primary" size="icon" aria-label="Run simulation" />}>
            <Play />
          </TooltipTrigger>
          <TooltipContent>Run simulation (Cmd+Enter)</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" />}>
            Surface tooltip
          </TooltipTrigger>
          <TooltipContent variant="surface">
            Bordered surface variant
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  ),
};
