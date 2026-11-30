import type { Meta, StoryObj } from "@storybook/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../src";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Accordion defaultValue={["power"]} className="max-w-md">
      <AccordionItem value="power">
        <AccordionTrigger>Power supply ratings</AccordionTrigger>
        <AccordionContent>
          Standard control circuits run on 24 V DC with short-circuit
          protection.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="routing">
        <AccordionTrigger>Orthogonal wire routing</AccordionTrigger>
        <AccordionContent>
          Manhattan routing snaps wire segments to the 10px workspace grid.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
