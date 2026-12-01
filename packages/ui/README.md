# @risewise/pine-ui

Lightweight, accessible, minimalist React UI component library built on `@base-ui/react`, Tailwind CSS, and CVA.

## Installation

```bash
pnpm add @risewise/pine-ui @base-ui/react lucide-react
```

Import the theme stylesheet once in your global CSS:

```css
@import "@risewise/pine-ui/theme.css";
```

## Usage

```tsx
import { Button, Input, Label } from "@risewise/pine-ui";

export function Example() {
  return (
    <div className="space-y-2">
      <Label htmlFor="name" variant="mono">Workspace name</Label>
      <Input id="name" placeholder="Control Panel 01" />
      <Button variant="primary">Create</Button>
    </div>
  );
}
```
