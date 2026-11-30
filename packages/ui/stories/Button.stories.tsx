import type { Meta, StoryObj } from "@storybook/react";
import { Play, Download, Trash2, Settings } from "lucide-react";
import { Button } from "../src";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost", "destructive"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "icon"],
    },
    loading: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: "primary",
    size: "md",
    children: "Run simulation",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary" leftIcon={<Play />}>
        Run simulation
      </Button>
      <Button variant="secondary">Save draft</Button>
      <Button variant="outline" leftIcon={<Download />}>
        Export BOM
      </Button>
      <Button variant="ghost">Reset view</Button>
      <Button variant="destructive" leftIcon={<Trash2 />}>
        Clear sheet
      </Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small (28px)</Button>
      <Button size="md">Medium (32px)</Button>
      <Button size="lg">Large (36px)</Button>
      <Button size="icon" variant="ghost" aria-label="Settings">
        <Settings />
      </Button>
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button loading>Running</Button>
      <Button disabled>Disabled</Button>
      <Button variant="outline" disabled>
        Disabled Outline
      </Button>
    </div>
  ),
};

export const RenderAsLink: Story = {
  render: () => (
    <Button
      variant="outline"
      nativeButton={false}
      render={<a href="#documentation" />}
    >
      Open documentation
    </Button>
  ),
};
