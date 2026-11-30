import type { Meta, StoryObj } from "@storybook/react";
import {
  Button,
  Input,
  Label,
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../src";

const meta = {
  title: "Components/Sheet",
  component: Sheet,
  tags: ["autodocs"],
} satisfies Meta<typeof Sheet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const RightSide: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        Open preferences
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Workspace preferences</SheetTitle>
          <SheetDescription>
            Configure grid snap and simulation speed.
          </SheetDescription>
        </SheetHeader>
        <SheetBody className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="sheet-grid" variant="mono">
              Grid step (px)
            </Label>
            <Input id="sheet-grid" defaultValue="10" />
          </div>
        </SheetBody>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" size="sm" />}>
            Close
          </SheetClose>
          <SheetClose render={<Button variant="primary" size="sm" />}>
            Save
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
};
