import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  cn,
} from "../src";

describe("cn()", () => {
  it("merges conditional classes and resolves Tailwind conflicts", () => {
    expect(cn("px-2 py-1", false && "hidden", "px-4")).toBe("py-1 px-4");
  });
});

describe("Button", () => {
  it("renders with default variant and handles clicks", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Run simulation</Button>);

    const btn = screen.getByRole("button", { name: "Run simulation" });
    await user.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disables interaction and sets aria-busy when loading", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Running
      </Button>,
    );

    const btn = screen.getByRole("button", { name: "Running" });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-busy", "true");
    await user.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("supports className override and render composition", () => {
    render(
      <Button
        nativeButton={false}
        render={<a href="/docs" />}
        className="w-full"
      >
        Docs
      </Button>,
    );

    const link = screen.getByRole("button", { name: "Docs" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "/docs");
    expect(link).toHaveClass("w-full");
  });
});

describe("Input and Label", () => {
  it("associates Label with Input and supports invalid state", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Label htmlFor="symbol-input" required>
          Symbol
        </Label>
        <Input id="symbol-input" placeholder="KA1" invalid />
      </div>,
    );

    const input = screen.getByLabelText(/Symbol/);
    expect(input).toHaveAttribute("aria-invalid", "true");
    await user.type(input, "KA2");
    expect(input).toHaveValue("KA2");
  });
});

describe("Card", () => {
  it("renders compound structure with elevation classes", () => {
    render(
      <Card elevation="raised" data-testid="card">
        <CardHeader>
          <CardTitle>Panel</CardTitle>
          <CardDescription>Description text</CardDescription>
        </CardHeader>
        <CardContent>Body</CardContent>
        <CardFooter>Footer</CardFooter>
      </Card>,
    );

    expect(screen.getByTestId("card")).toHaveClass("shadow-raised");
    expect(screen.getByText("Panel")).toBeInTheDocument();
    expect(screen.getByText("Body")).toBeInTheDocument();
    expect(screen.getByText("Footer")).toBeInTheDocument();
  });
});

describe("Dialog", () => {
  it("opens via trigger and closes with Escape key", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger render={<Button />}>Open modal</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm action</DialogTitle>
            <DialogDescription>Proceed with export.</DialogDescription>
          </DialogHeader>
          <DialogClose render={<Button variant="outline" />}>Done</DialogClose>
        </DialogContent>
      </Dialog>,
    );

    await user.click(screen.getByRole("button", { name: "Open modal" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Confirm action")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
