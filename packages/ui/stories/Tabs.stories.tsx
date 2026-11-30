import type { Meta, StoryObj } from "@storybook/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../src";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Segmented: Story = {
  render: () => (
    <Tabs defaultValue="simulate" className="max-w-md">
      <TabsList>
        <TabsTrigger value="edit">Edit</TabsTrigger>
        <TabsTrigger value="simulate">Simulate</TabsTrigger>
        <TabsTrigger value="bom">BOM</TabsTrigger>
      </TabsList>
      <TabsContent value="edit">
        <p className="text-xs text-muted-foreground">
          Place symbols and route orthogonal wires on the active sheet.
        </p>
      </TabsContent>
      <TabsContent value="simulate">
        <p className="text-xs text-muted-foreground">
          Energize control circuits and inspect live relay contact states.
        </p>
      </TabsContent>
      <TabsContent value="bom">
        <p className="text-xs text-muted-foreground">
          Review generated component quantities and export to CSV.
        </p>
      </TabsContent>
    </Tabs>
  ),
};

export const Underline: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="max-w-md">
      <TabsList variant="underline">
        <TabsTrigger value="overview" variant="underline">
          Overview
        </TabsTrigger>
        <TabsTrigger value="props" variant="underline">
          Props
        </TabsTrigger>
        <TabsTrigger value="accessibility" variant="underline">
          Accessibility
        </TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p className="text-xs text-muted-foreground">Overview content.</p>
      </TabsContent>
      <TabsContent value="props">
        <p className="text-xs text-muted-foreground">Props documentation.</p>
      </TabsContent>
      <TabsContent value="accessibility">
        <p className="text-xs text-muted-foreground">
          Keyboard and ARIA behavior notes.
        </p>
      </TabsContent>
    </Tabs>
  ),
};
