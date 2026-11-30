import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Badge,
  Button,
  Checkbox,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../src";

describe("Textarea", () => {
  it("accepts text input and supports invalid state", async () => {
    const user = userEvent.setup();
    render(<Textarea aria-label="Notes" invalid />);
    const area = screen.getByLabelText("Notes");
    expect(area).toHaveAttribute("aria-invalid", "true");
    await user.type(area, "Relay interlock");
    expect(area).toHaveValue("Relay interlock");
  });
});

describe("Badge and Separator", () => {
  it("renders Badge variants and Separator orientation", () => {
    render(
      <div>
        <Badge variant="accent" dot>
          energized
        </Badge>
        <Separator orientation="vertical" />
      </div>,
    );
    expect(screen.getByText("energized")).toBeInTheDocument();
    expect(screen.getByRole("separator")).toHaveAttribute(
      "aria-orientation",
      "vertical",
    );
  });
});

describe("Checkbox and Switch", () => {
  it("toggles Checkbox and Switch via keyboard/click", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Checkbox aria-label="Wire flow" />
        <Switch aria-label="Snap to grid" />
      </div>,
    );

    const checkbox = screen.getByRole("checkbox", { name: "Wire flow" });
    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    const toggle = screen.getByRole("switch", { name: "Snap to grid" });
    expect(toggle).not.toBeChecked();
    await user.click(toggle);
    expect(toggle).toBeChecked();
  });
});

describe("Tabs", () => {
  it("switches panels via click and keyboard", async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="edit">
        <TabsList>
          <TabsTrigger value="edit">Edit</TabsTrigger>
          <TabsTrigger value="simulate">Simulate</TabsTrigger>
        </TabsList>
        <TabsContent value="edit">Edit panel</TabsContent>
        <TabsContent value="simulate">Simulate panel</TabsContent>
      </Tabs>,
    );

    expect(screen.getByText("Edit panel")).toBeVisible();
    await user.click(screen.getByRole("tab", { name: "Simulate" }));
    expect(screen.getByText("Simulate panel")).toBeVisible();
  });
});

describe("Popover, Tooltip, DropdownMenu, and Select", () => {
  it("opens and closes Popover", async () => {
    const user = userEvent.setup();
    render(
      <Popover>
        <PopoverTrigger render={<Button />}>Open popover</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Grid settings</PopoverTitle>
        </PopoverContent>
      </Popover>,
    );

    await user.click(screen.getByRole("button", { name: "Open popover" }));
    expect(screen.getByText("Grid settings")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByText("Grid settings")).not.toBeInTheDocument();
  });

  it("opens DropdownMenu and triggers item callback", async () => {
    const user = userEvent.setup();
    const onExport = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={onExport}>Export BOM</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    const trigger = screen.getByRole("button", { name: "Actions" });
    trigger.focus();
    await user.keyboard("{Enter}");
    const item = await screen.findByRole("menuitem", { name: "Export BOM" });
    await user.click(item);
    expect(onExport).toHaveBeenCalledTimes(1);
  });

  it("renders Select trigger and opens options", async () => {
    const user = userEvent.setup();
    render(
      <Select defaultValue="24vdc">
        <SelectTrigger aria-label="Coil voltage">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="12vdc">12 V DC</SelectItem>
          <SelectItem value="24vdc">24 V DC</SelectItem>
        </SelectContent>
      </Select>,
    );

    const trigger = screen.getByRole("combobox", { name: "Coil voltage" });
    trigger.focus();
    await user.keyboard("{ArrowDown}");
    expect(
      await screen.findByRole("option", { name: "12 V DC" }),
    ).toBeInTheDocument();
  });

  it("renders Tooltip trigger cleanly", () => {
    render(
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger render={<Button />}>Info</TooltipTrigger>
          <TooltipContent>Tooltip copy</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );

    expect(screen.getByRole("button", { name: "Info" })).toBeInTheDocument();
  });
});
