import type { PropRow } from "../components/props-table";

export interface ComponentDoc {
  slug: string;
  title: string;
  description: string;
  baseUiPrimitive?: string;
  usageCode: string;
  props: PropRow[];
  accessibility: string[];
}

export const COMPONENT_DOCS: Record<string, ComponentDoc> = {
  button: {
    slug: "button",
    title: "Button",
    description:
      "Triggers an action or event. Wraps Base UI Button with RelayFlow ink-first variants, control heights, and loading state.",
    baseUiPrimitive: "@base-ui/react/button",
    usageCode: `import { Button } from "@risewise/pine-ui";
import { Play } from "lucide-react";

export function Actions() {
  return (
    <div className="flex items-center gap-2">
      <Button variant="primary" leftIcon={<Play />}>
        Run simulation
      </Button>
      <Button variant="outline">Export BOM</Button>
      <Button variant="destructive">Clear sheet</Button>
    </div>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"primary" | "secondary" | "outline" | "ghost" | "destructive"',
        defaultValue: '"primary"',
        description: "Visual tone following the RelayFlow ink hierarchy.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg" | "icon"',
        defaultValue: '"md"',
        description: "Control height: 28px (sm/icon), 32px (md), 36px (lg).",
      },
      {
        name: "loading",
        type: "boolean",
        defaultValue: "false",
        description: "Displays a spinner, sets aria-busy, and disables clicks.",
      },
      {
        name: "leftIcon",
        type: "React.ReactNode",
        description: "Optional icon rendered before the label.",
      },
      {
        name: "rightIcon",
        type: "React.ReactNode",
        description: "Optional icon rendered after the label.",
      },
      {
        name: "render",
        type: "React.ReactElement | ((props, state) => React.ReactElement)",
        description: "Base UI composition prop for rendering as a custom element.",
      },
      {
        name: "focusableWhenDisabled",
        type: "boolean",
        defaultValue: "false",
        description: "Keeps the button in tab order while disabled.",
      },
    ],
    accessibility: [
      "Preserves Base UI Button keyboard activation for Enter and Space.",
      "Always provide an accessible aria-label when using size=\"icon\".",
      "Visible focus ring uses --ring with a 2px offset against the active surface.",
    ],
  },

  input: {
    slug: "input",
    title: "Input",
    description:
      "Single-line text field built on Base UI Input with crisp borders, error states, and automatic Base UI Field compatibility.",
    baseUiPrimitive: "@base-ui/react/input",
    usageCode: `import { Input, Label } from "@risewise/pine-ui";

export function SearchField() {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="symbols" variant="mono">
        Search symbols
      </Label>
      <Input id="symbols" placeholder="relay, coil, timer" />
    </div>
  );
}`,
    props: [
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Control height: 28px (sm), 32px (md), 36px (lg).",
      },
      {
        name: "invalid",
        type: "boolean",
        defaultValue: "false",
        description: "Applies destructive border styling and sets aria-invalid.",
      },
      {
        name: "onValueChange",
        type: "(value: string, details) => void",
        description: "Base UI callback fired with the string value on change.",
      },
      {
        name: "htmlSize",
        type: "number",
        description: "Forwards to the native HTML size attribute.",
      },
    ],
    accessibility: [
      "Always pair with a Label via matching id and htmlFor attributes.",
      "Setting invalid={true} automatically exposes aria-invalid=\"true\" to assistive tech.",
    ],
  },

  label: {
    slug: "label",
    title: "Label",
    description:
      "Accessible form label supporting both standard sans typography and RelayFlow uppercase monospace field annotations.",
    usageCode: `import { Input, Label } from "@risewise/pine-ui";

export function Field() {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="net-ref" variant="mono" required>
        Net reference
      </Label>
      <Input id="net-ref" placeholder="KA1" />
    </div>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"default" | "mono"',
        defaultValue: '"default"',
        description: "Switches between Inter medium label and uppercase JetBrains Mono.",
      },
      {
        name: "required",
        type: "boolean",
        defaultValue: "false",
        description: "Renders a decorative destructive asterisk.",
      },
      {
        name: "htmlFor",
        type: "string",
        description: "Associates the label with a form control ID.",
      },
    ],
    accessibility: [
      "Clicking the label focuses or toggles the associated control.",
      "The required indicator is marked aria-hidden=\"true\"; also set required or aria-required on the input.",
    ],
  },

  textarea: {
    slug: "textarea",
    title: "Textarea",
    description:
      "Multi-line text input matching Input border, focus ring, and validation tokens.",
    usageCode: `import { Label, Textarea } from "@risewise/pine-ui";

export function NotesField() {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="notes" variant="mono">
        Wiring notes
      </Label>
      <Textarea id="notes" placeholder="Add circuit notes..." />
    </div>
  );
}`,
    props: [
      {
        name: "resize",
        type: '"none" | "vertical" | "both"',
        defaultValue: '"vertical"',
        description: "Controls native textarea resize behavior.",
      },
      {
        name: "invalid",
        type: "boolean",
        defaultValue: "false",
        description: "Applies destructive border styling and aria-invalid.",
      },
    ],
    accessibility: [
      "Pair with a visible Label using htmlFor/id or provide aria-label.",
      "Supports standard keyboard text navigation and focus-visible ring styling.",
    ],
  },

  card: {
    slug: "card",
    title: "Card",
    description:
      "Border-first container surface with composable header, title, description, content, and footer slots.",
    usageCode: `import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@risewise/pine-ui";

export function PanelCard() {
  return (
    <Card elevation="flat">
      <CardHeader>
        <CardTitle>Component library</CardTitle>
        <CardDescription>Configure parameters for KA1.</CardDescription>
      </CardHeader>
      <CardContent>Panel body content</CardContent>
      <CardFooter className="justify-end">
        <Button size="sm">Apply</Button>
      </CardFooter>
    </Card>
  );
}`,
    props: [
      {
        name: "elevation",
        type: '"flat" | "raised" | "overlay"',
        defaultValue: '"flat"',
        description: "Selects the RelayFlow elevation shadow token.",
      },
      {
        name: "className",
        type: "string",
        description: "Merges custom Tailwind classes via cn().",
      },
    ],
    accessibility: [
      "CardTitle renders an h3 heading by default; adjust heading hierarchy when nesting inside landmarks.",
      "Avoid nesting cards inside cards; use hairline Separator dividers inside a single surface.",
    ],
  },

  badge: {
    slug: "badge",
    title: "Badge",
    description:
      "Compact monospace status pill designed for live states such as energized, verified, or fault.",
    usageCode: `import { Badge } from "@risewise/pine-ui";

export function StatusRow() {
  return (
    <div className="flex items-center gap-2">
      <Badge variant="neutral" dot>idle</Badge>
      <Badge variant="accent" dot>energized</Badge>
      <Badge variant="success" dot>verified</Badge>
    </div>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"neutral" | "accent" | "success" | "destructive" | "info"',
        defaultValue: '"neutral"',
        description: "Semantic tone for the status pill.",
      },
      {
        name: "dot",
        type: "boolean",
        defaultValue: "false",
        description: "Displays a leading status dot matching the badge color.",
      },
    ],
    accessibility: [
      "Reserve Badge for status meaning rather than decorative counts.",
      "Status dots are aria-hidden=\"true\" so screen readers announce only the label text.",
    ],
  },

  separator: {
    slug: "separator",
    title: "Separator",
    description:
      "Hairline 1px divider built on Base UI Separator for horizontal and vertical section breaks.",
    baseUiPrimitive: "@base-ui/react/separator",
    usageCode: `import { Separator } from "@risewise/pine-ui";

export function Toolbar() {
  return (
    <div className="flex h-5 items-center gap-3">
      <span>Edit</span>
      <Separator orientation="vertical" />
      <span>Simulate</span>
    </div>
  );
}`,
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        description: "Orientation of the divider line and aria-orientation attribute.",
      },
    ],
    accessibility: [
      "Exposes role=\"separator\" and aria-orientation automatically via Base UI.",
    ],
  },

  checkbox: {
    slug: "checkbox",
    title: "Checkbox",
    description:
      "Accessible binary or indeterminate checkbox wrapping Base UI Checkbox with crisp ink fills.",
    baseUiPrimitive: "@base-ui/react/checkbox",
    usageCode: `import { Checkbox, Label } from "@risewise/pine-ui";

export function WireOption() {
  return (
    <div className="flex items-center gap-2.5">
      <Checkbox id="wire-flow" defaultChecked />
      <Label htmlFor="wire-flow">Show wire flow</Label>
    </div>
  );
}`,
    props: [
      {
        name: "checked",
        type: "boolean",
        description: "Controlled checked state.",
      },
      {
        name: "defaultChecked",
        type: "boolean",
        defaultValue: "false",
        description: "Uncontrolled initial checked state.",
      },
      {
        name: "indeterminate",
        type: "boolean",
        defaultValue: "false",
        description: "Renders a minus indicator for mixed selection states.",
      },
      {
        name: "onCheckedChange",
        type: "(checked: boolean, details) => void",
        description: "Callback invoked when checked state changes.",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        defaultValue: '"md"',
        description: "Checkbox box dimension: 14px (sm) or 16px (md).",
      },
    ],
    accessibility: [
      "Toggles with Space key and exposes aria-checked automatically via Base UI.",
      "Always pair with a Label or aria-label.",
    ],
  },

  switch: {
    slug: "switch",
    title: "Switch",
    description:
      "Binary toggle control built on Base UI Switch with smooth thumb translation and ink track fill.",
    baseUiPrimitive: "@base-ui/react/switch",
    usageCode: `import { Label, Switch } from "@risewise/pine-ui";

export function GridToggle() {
  return (
    <div className="flex items-center gap-2.5">
      <Switch id="snap-grid" defaultChecked />
      <Label htmlFor="snap-grid">Snap to grid</Label>
    </div>
  );
}`,
    props: [
      {
        name: "checked",
        type: "boolean",
        description: "Controlled switch state.",
      },
      {
        name: "defaultChecked",
        type: "boolean",
        defaultValue: "false",
        description: "Uncontrolled initial state.",
      },
      {
        name: "onCheckedChange",
        type: "(checked: boolean, details) => void",
        description: "Callback invoked when toggled.",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        defaultValue: '"md"',
        description: "Track and thumb size variant.",
      },
    ],
    accessibility: [
      "Renders role=\"switch\" with aria-checked managed by Base UI.",
      "Activates with Space or Enter keys.",
    ],
  },

  dialog: {
    slug: "dialog",
    title: "Dialog",
    description:
      "Modal overlay built on Base UI Dialog with backdrop blur, focus trapping, Escape dismissal, and overlay elevation.",
    baseUiPrimitive: "@base-ui/react/dialog",
    usageCode: `import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@risewise/pine-ui";

export function ExportDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Export schematic
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Export bill of materials</DialogTitle>
          <DialogDescription>
            Confirm the filename before exporting the active sheet.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <DialogClose render={<Button variant="primary" />}>Export</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,
    props: [
      {
        name: "open",
        type: "boolean",
        description: "Controlled open state on Dialog.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean, details) => void",
        description: "Callback fired when the dialog opens or closes.",
      },
      {
        name: "size (DialogContent)",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Maximum width of the dialog popup.",
      },
      {
        name: "showCloseButton (DialogContent)",
        type: "boolean",
        defaultValue: "true",
        description: "Toggles the top-right dismiss icon button.",
      },
    ],
    accessibility: [
      "Automatically traps focus inside the dialog and returns focus to the trigger on close.",
      "Closes on Escape key or backdrop click by default.",
      "DialogTitle and DialogDescription automatically wire aria-labelledby and aria-describedby.",
    ],
  },

  popover: {
    slug: "popover",
    title: "Popover",
    description:
      "Anchored floating panel built on Base UI Popover with raised elevation and collision-aware positioning.",
    baseUiPrimitive: "@base-ui/react/popover",
    usageCode: `import {
  Button,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@risewise/pine-ui";

export function GridPopover() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Grid settings
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Canvas grid</PopoverTitle>
        <PopoverDescription>Adjust minor grid spacing.</PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}`,
    props: [
      {
        name: "size (PopoverContent)",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Width and padding preset for the floating panel.",
      },
      {
        name: "side (PopoverContent)",
        type: '"top" | "bottom" | "left" | "right"',
        defaultValue: '"bottom"',
        description: "Preferred placement relative to the trigger.",
      },
      {
        name: "align (PopoverContent)",
        type: '"start" | "center" | "end"',
        defaultValue: '"center"',
        description: "Alignment along the anchor axis.",
      },
      {
        name: "sideOffset (PopoverContent)",
        type: "number",
        defaultValue: "6",
        description: "Distance in pixels from the trigger.",
      },
    ],
    accessibility: [
      "Closes on Escape and outside click while returning focus to the trigger.",
      "PopoverTitle and PopoverDescription provide accessible labeling.",
    ],
  },

  tooltip: {
    slug: "tooltip",
    title: "Tooltip",
    description:
      "Compact floating hint built on Base UI Tooltip for icon buttons and terse interface controls.",
    baseUiPrimitive: "@base-ui/react/tooltip",
    usageCode: `import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@risewise/pine-ui";

export function ActionHint() {
  return (
    <TooltipProvider delay={150}>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />}>
          Hover me
        </TooltipTrigger>
        <TooltipContent>Run simulation</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}`,
    props: [
      {
        name: "delay (TooltipProvider)",
        type: "number",
        defaultValue: "600",
        description: "Delay in milliseconds before opening on hover.",
      },
      {
        name: "variant (TooltipContent)",
        type: '"default" | "surface"',
        defaultValue: '"default"',
        description: "Inverted ink fill or bordered surface style.",
      },
      {
        name: "side (TooltipContent)",
        type: '"top" | "bottom" | "left" | "right"',
        defaultValue: '"top"',
        description: "Preferred placement side.",
      },
    ],
    accessibility: [
      "Opens on keyboard focus as well as pointer hover, and dismisses on Escape.",
      "Do not place interactive controls inside TooltipContent; use Popover instead.",
    ],
  },

  "dropdown-menu": {
    slug: "dropdown-menu",
    title: "Dropdown Menu",
    description:
      "Contextual command menu built on Base UI Menu supporting items, groups, labels, checkboxes, and destructive actions.",
    baseUiPrimitive: "@base-ui/react/menu",
    usageCode: `import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@risewise/pine-ui";

export function SheetMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Sheet actions
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Duplicate sheet</DropdownMenuItem>
        <DropdownMenuItem>Export BOM</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Clear sheet</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
    props: [
      {
        name: "side (DropdownMenuContent)",
        type: '"top" | "bottom" | "left" | "right"',
        defaultValue: '"bottom"',
        description: "Preferred menu placement side.",
      },
      {
        name: "align (DropdownMenuContent)",
        type: '"start" | "center" | "end"',
        defaultValue: '"start"',
        description: "Horizontal alignment relative to trigger.",
      },
      {
        name: "variant (DropdownMenuItem)",
        type: '"default" | "destructive"',
        defaultValue: '"default"',
        description: "Highlights irreversible actions in destructive red.",
      },
    ],
    accessibility: [
      "Supports ArrowUp, ArrowDown, Home, End, typeahead search, Enter/Space selection, and Escape dismissal.",
      "Uses role=\"menu\" and role=\"menuitem\" managed by Base UI.",
    ],
  },

  select: {
    slug: "select",
    title: "Select",
    description:
      "Custom listbox selector built on Base UI Select matching Input control geometry and raised popup elevation.",
    baseUiPrimitive: "@base-ui/react/select",
    usageCode: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@risewise/pine-ui";

export function VoltageSelect() {
  return (
    <Select defaultValue="24vdc">
      <SelectTrigger>
        <SelectValue placeholder="Select voltage" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="12vdc">12 V DC</SelectItem>
        <SelectItem value="24vdc">24 V DC</SelectItem>
        <SelectItem value="230vac">230 V AC</SelectItem>
      </SelectContent>
    </Select>
  );
}`,
    props: [
      {
        name: "value / defaultValue",
        type: "T",
        description: "Controlled or initial selected value.",
      },
      {
        name: "onValueChange",
        type: "(value: T, details) => void",
        description: "Callback invoked when a new option is selected.",
      },
      {
        name: "size (SelectTrigger)",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Trigger control height matching Input.",
      },
    ],
    accessibility: [
      "Full keyboard navigation with Arrow keys, typeahead, Enter/Space, and Escape.",
      "Renders a hidden input for seamless native HTML form submission.",
    ],
  },

  tabs: {
    slug: "tabs",
    title: "Tabs",
    description:
      "View switcher built on Base UI Tabs featuring RelayFlow's segmented pill control and an editorial underline variant.",
    baseUiPrimitive: "@base-ui/react/tabs",
    usageCode: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@risewise/pine-ui";

export function ModeTabs() {
  return (
    <Tabs defaultValue="simulate">
      <TabsList>
        <TabsTrigger value="edit">Edit</TabsTrigger>
        <TabsTrigger value="simulate">Simulate</TabsTrigger>
      </TabsList>
      <TabsContent value="edit">Edit workspace</TabsContent>
      <TabsContent value="simulate">Live simulation</TabsContent>
    </Tabs>
  );
}`,
    props: [
      {
        name: "value / defaultValue",
        type: "string | number",
        description: "Controlled or initial active tab value.",
      },
      {
        name: "onValueChange",
        type: "(value, details) => void",
        description: "Callback fired when active tab changes.",
      },
      {
        name: "variant (TabsList & TabsTrigger)",
        type: '"segmented" | "underline"',
        defaultValue: '"segmented"',
        description: "Switches between pill segmented control and underline tabs.",
      },
    ],
    accessibility: [
      "ArrowLeft and ArrowRight move focus across tabs with roving tabindex.",
      "Automatically wires role=\"tablist\", role=\"tab\", role=\"tabpanel\", and aria-controls.",
    ],
  },

  alert: {
    slug: "alert",
    title: "Alert",
    description:
      "Inline callout banner for notices, warnings, errors, and verification status matching RelayTest-2.",
    usageCode: `import { Alert, AlertDescription, AlertTitle } from "@risewise/pine-ui";
import { TriangleAlert } from "lucide-react";

export function WarningBanner() {
  return (
    <Alert variant="warning" icon={<TriangleAlert />}>
      <AlertTitle>Unconnected terminal</AlertTitle>
      <AlertDescription>
        Terminal A2 on KA3 is not connected to 0V common.
      </AlertDescription>
    </Alert>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"info" | "warning" | "error" | "success"',
        defaultValue: '"info"',
        description: "Semantic tone for the callout banner.",
      },
      {
        name: "icon",
        type: "React.ReactNode",
        description: "Optional leading icon rendered beside the content.",
      },
    ],
    accessibility: [
      "Exposes role=\"alert\" so urgent status messages are announced to assistive technologies.",
      "Leading icons are marked aria-hidden=\"true\".",
    ],
  },

  sheet: {
    slug: "sheet",
    title: "Sheet",
    description:
      "Slide-over drawer panel built on Base UI Dialog supporting left, right, top, and bottom edges.",
    baseUiPrimitive: "@base-ui/react/dialog",
    usageCode: `import {
  Button,
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@risewise/pine-ui";

export function PreferencesSheet() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        Open preferences
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Workspace preferences</SheetTitle>
          <SheetDescription>Configure grid snap settings.</SheetDescription>
        </SheetHeader>
        <SheetBody>Sheet content</SheetBody>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" size="sm" />}>Close</SheetClose>
          <SheetClose render={<Button variant="primary" size="sm" />}>Save</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}`,
    props: [
      {
        name: "side (SheetContent)",
        type: '"right" | "left" | "top" | "bottom"',
        defaultValue: '"right"',
        description: "Edge of the viewport the sheet slides in from.",
      },
      {
        name: "showCloseButton (SheetContent)",
        type: "boolean",
        defaultValue: "true",
        description: "Displays the top-right dismiss icon button.",
      },
    ],
    accessibility: [
      "Traps focus inside the sheet, dismisses with Escape, and returns focus to the trigger.",
      "SheetTitle and SheetDescription wire ARIA dialog labeling automatically.",
    ],
  },

  "alert-dialog": {
    slug: "alert-dialog",
    title: "Alert Dialog",
    description:
      "Destructive confirmation modal built on Base UI AlertDialog that requires an explicit user decision.",
    baseUiPrimitive: "@base-ui/react/alert-dialog",
    usageCode: `import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from "@risewise/pine-ui";

export function DeleteConfirm() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" />}>
        Delete project
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes all sheets and simulation snapshots.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="outline" size="sm" />}>
            Cancel
          </AlertDialogClose>
          <AlertDialogClose render={<Button variant="destructive" size="sm" />}>
            Delete
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}`,
    props: [
      {
        name: "size (AlertDialogContent)",
        type: '"sm" | "md"',
        defaultValue: '"sm"',
        description: "Maximum width of the confirmation dialog.",
      },
    ],
    accessibility: [
      "Exposes role=\"alertdialog\" and prevents accidental dismissal on backdrop click.",
      "Always pair a safe cancel action with the destructive confirmation button.",
    ],
  },

  avatar: {
    slug: "avatar",
    title: "Avatar",
    description:
      "Circular user or entity badge built on Base UI Avatar with graceful fallback rendering.",
    baseUiPrimitive: "@base-ui/react/avatar",
    usageCode: `import { Avatar, AvatarFallback, AvatarImage } from "@risewise/pine-ui";

export function UserAvatar() {
  return (
    <Avatar size="md">
      <AvatarImage src="/avatar.png" alt="RelayFlow user" />
      <AvatarFallback>RF</AvatarFallback>
    </Avatar>
  );
}`,
    props: [
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Avatar diameter: 28px (sm), 36px (md), 44px (lg).",
      },
    ],
    accessibility: [
      "Always pass descriptive alt text to AvatarImage.",
      "AvatarFallback renders automatically when the image is missing or fails to load.",
    ],
  },

  accordion: {
    slug: "accordion",
    title: "Accordion",
    description:
      "Vertically stacked collapsible sections built on Base UI Accordion.",
    baseUiPrimitive: "@base-ui/react/accordion",
    usageCode: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@risewise/pine-ui";

export function SpecsAccordion() {
  return (
    <Accordion defaultValue={["power"]}>
      <AccordionItem value="power">
        <AccordionTrigger>Power supply ratings</AccordionTrigger>
        <AccordionContent>
          Standard control circuits run on 24 V DC.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,
    props: [
      {
        name: "value / defaultValue",
        type: "(string | number)[]",
        description: "Controlled or initial array of expanded item values.",
      },
      {
        name: "multiple",
        type: "boolean",
        defaultValue: "false",
        description: "Allows multiple items to remain open simultaneously.",
      },
    ],
    accessibility: [
      "Supports ArrowUp, ArrowDown, Home, End, Enter, and Space keyboard navigation.",
      "Automatically manages aria-expanded and aria-controls.",
    ],
  },

  "radio-group": {
    slug: "radio-group",
    title: "Radio Group",
    description:
      "Mutually exclusive option selector built on Base UI RadioGroup and Radio.",
    baseUiPrimitive: "@base-ui/react/radio-group",
    usageCode: `import { Label, RadioGroup, RadioGroupItem } from "@risewise/pine-ui";

export function RoutingSelector() {
  return (
    <RadioGroup defaultValue="manhattan">
      <div className="flex items-center gap-2.5">
        <RadioGroupItem id="manhattan" value="manhattan" />
        <Label htmlFor="manhattan">Orthogonal (Manhattan)</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <RadioGroupItem id="direct" value="direct" />
        <Label htmlFor="direct">Direct point-to-point</Label>
      </div>
    </RadioGroup>
  );
}`,
    props: [
      {
        name: "value / defaultValue",
        type: "string",
        description: "Controlled or initial selected radio value.",
      },
      {
        name: "onValueChange",
        type: "(value, details) => void",
        description: "Callback invoked when selection changes.",
      },
    ],
    accessibility: [
      "Arrow keys move focus and update selection within the group.",
      "Pair each RadioGroupItem with a Label via id and htmlFor.",
    ],
  },

  slider: {
    slug: "slider",
    title: "Slider",
    description:
      "Range input control built on Base UI Slider with keyboard step support and crisp thumb focus.",
    baseUiPrimitive: "@base-ui/react/slider",
    usageCode: `import { Label, Slider } from "@risewise/pine-ui";

export function SpeedSlider() {
  return (
    <div className="grid gap-2">
      <Label variant="mono">Simulation speed</Label>
      <Slider defaultValue={65} min={0} max={100} />
    </div>
  );
}`,
    props: [
      {
        name: "value / defaultValue",
        type: "number | number[]",
        description: "Controlled or initial numeric value.",
      },
      {
        name: "min / max / step",
        type: "number",
        defaultValue: "0 / 100 / 1",
        description: "Numeric range bounds and increment step.",
      },
    ],
    accessibility: [
      "Supports Arrow keys, PageUp/PageDown, Home, and End keyboard adjustments.",
      "Exposes aria-valuemin, aria-valuemax, and aria-valuenow automatically.",
    ],
  },

  progress: {
    slug: "progress",
    title: "Progress",
    description:
      "Linear task completion indicator built on Base UI Progress.",
    baseUiPrimitive: "@base-ui/react/progress",
    usageCode: `import { Progress } from "@risewise/pine-ui";

export function VerificationProgress() {
  return <Progress value={72} />;
}`,
    props: [
      {
        name: "value",
        type: "number | null",
        description: "Current completion value between min and max, or null for indeterminate.",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        defaultValue: '"md"',
        description: "Track height variant.",
      },
    ],
    accessibility: [
      "Exposes role=\"progressbar\" with aria-valuenow, aria-valuemin, and aria-valuemax.",
    ],
  },
};

export const COMPONENT_SLUGS = Object.keys(COMPONENT_DOCS);
