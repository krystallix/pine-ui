import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertTitle,
  Avatar,
  AvatarFallback,
  Button,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Sheet,
  SheetBody,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Slider,
} from "../src";

describe("Alert and Avatar", () => {
  it("renders Alert with role=alert and Avatar fallback", () => {
    render(
      <div>
        <Alert variant="warning">
          <AlertTitle>Warning</AlertTitle>
          <AlertDescription>Check terminal A2.</AlertDescription>
        </Alert>
        <Avatar>
          <AvatarFallback>KA</AvatarFallback>
        </Avatar>
      </div>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent("Check terminal A2.");
    expect(screen.getByText("KA")).toBeInTheDocument();
  });
});

describe("Accordion", () => {
  it("expands and collapses accordion items", async () => {
    const user = userEvent.setup();
    render(
      <Accordion>
        <AccordionItem value="one">
          <AccordionTrigger>Section One</AccordionTrigger>
          <AccordionContent>Section One Details</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );

    const trigger = screen.getByRole("button", { name: "Section One" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Section One Details")).toBeVisible();
  });
});

describe("RadioGroup, Slider, and Progress", () => {
  it("switches radio selection and renders slider & progress", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <RadioGroup defaultValue="a" aria-label="Routing mode">
          <RadioGroupItem value="a" aria-label="Option A" />
          <RadioGroupItem value="b" aria-label="Option B" />
        </RadioGroup>
        <Slider defaultValue={50} aria-label="Speed" />
        <Progress value={60} aria-label="Completion" />
      </div>,
    );

    const optB = screen.getByRole("radio", { name: "Option B" });
    await user.click(optB);
    expect(optB).toBeChecked();
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "60",
    );
  });
});

describe("Sheet and AlertDialog", () => {
  it("opens Sheet and AlertDialog and closes with Escape", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Sheet>
          <SheetTrigger render={<Button />}>Open sheet</SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Inspector</SheetTitle>
            </SheetHeader>
            <SheetBody>Sheet content</SheetBody>
          </SheetContent>
        </Sheet>

        <AlertDialog>
          <AlertDialogTrigger render={<Button />}>Delete</AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm delete</AlertDialogTitle>
              <AlertDialogDescription>Cannot be undone.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogClose render={<Button />}>Cancel</AlertDialogClose>
          </AlertDialogContent>
        </AlertDialog>
      </div>,
    );

    await user.click(screen.getByRole("button", { name: "Open sheet" }));
    expect(screen.getByText("Inspector")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByText("Inspector")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Delete" }));
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });
});
