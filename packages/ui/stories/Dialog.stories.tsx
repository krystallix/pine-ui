import type { Meta, StoryObj } from "@storybook/react";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from "../src";

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  tags: ["autodocs"],
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Export schematic
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Export bill of materials</DialogTitle>
          <DialogDescription>
            Confirm the filename and format before exporting the active sheet.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 py-1">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="export-name" variant="mono">
              Filename
            </Label>
            <Input id="export-name" defaultValue="control-panel-01.csv" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <DialogClose render={<Button variant="primary" />}>
            Export BOM
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const DestructiveConfirm: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="destructive" />}>
        Clear sheet
      </DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Clear active sheet?</DialogTitle>
          <DialogDescription>
            This removes all placed symbols and wires from the current workspace.
            This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Keep sheet
          </DialogClose>
          <DialogClose render={<Button variant="destructive" />}>
            Clear sheet
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};
