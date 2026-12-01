"use client";

import * as React from "react";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  Info,
  MoreHorizontal,
  Play,
  Settings,
  Trash2,
  TriangleAlert,
} from "lucide-react";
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
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertTitle,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Slider,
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
} from "@risewise/pine-ui";

export function ComponentPreview({ slug }: { slug: string }) {
  const [showGrid, setShowGrid] = React.useState(true);

  switch (slug) {
    case "button":
      return (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <Button variant="primary" leftIcon={<Play />}>
            Run simulation
          </Button>
          <Button variant="secondary">Save draft</Button>
          <Button variant="outline" leftIcon={<Download />}>
            Export BOM
          </Button>
          <Button variant="ghost">Reset</Button>
          <Button variant="destructive" leftIcon={<Trash2 />}>
            Clear
          </Button>
          <Button variant="ghost" size="icon" aria-label="Settings">
            <Settings />
          </Button>
        </div>
      );

    case "input":
      return (
        <div className="grid w-full max-w-xs gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="doc-input-default" variant="mono">
              Search symbols
            </Label>
            <Input id="doc-input-default" placeholder="relay, coil, timer" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="doc-input-error" variant="mono">
              Reference
            </Label>
            <Input id="doc-input-error" defaultValue="circut 01" invalid />
          </div>
        </div>
      );

    case "label":
      return (
        <div className="grid w-full max-w-xs gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="doc-label-default" required>
              Project name
            </Label>
            <Input id="doc-label-default" placeholder="Control Panel 01" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="doc-label-mono" variant="mono" required>
              Net reference
            </Label>
            <Input id="doc-label-mono" placeholder="KA1 / 24 V DC" />
          </div>
        </div>
      );

    case "textarea":
      return (
        <div className="grid w-full max-w-sm gap-1.5">
          <Label htmlFor="doc-textarea" variant="mono">
            Wiring notes
          </Label>
          <Textarea
            id="doc-textarea"
            placeholder="Document terminal blocks, wire gauges, or interlock constraints."
          />
        </div>
      );

    case "card":
      return (
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Component library</CardTitle>
            <CardDescription>
              Configure coil parameters for the selected control relay.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="doc-card-ref" variant="mono">
                Reference
              </Label>
              <Input id="doc-card-ref" defaultValue="KA1" />
            </div>
          </CardContent>
          <CardFooter className="justify-end">
            <Button variant="outline" size="sm">
              Cancel
            </Button>
            <Button variant="primary" size="sm">
              Apply
            </Button>
          </CardFooter>
        </Card>
      );

    case "badge":
      return (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge variant="neutral" dot>
            idle
          </Badge>
          <Badge variant="accent" dot>
            energized
          </Badge>
          <Badge variant="success" dot>
            verified
          </Badge>
          <Badge variant="destructive" dot>
            fault
          </Badge>
          <Badge variant="info" dot>
            24V DC
          </Badge>
        </div>
      );

    case "separator":
      return (
        <div className="w-full max-w-xs space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-foreground">Piné UI</p>
            <p className="text-xs text-muted-foreground">
              Hairline 1px dividers for sheets and panels.
            </p>
          </div>
          <Separator />
          <div className="flex h-5 items-center gap-3 text-xs text-muted-foreground">
            <span>Edit</span>
            <Separator orientation="vertical" />
            <span>Simulate</span>
            <Separator orientation="vertical" />
            <span>Export</span>
          </div>
        </div>
      );

    case "checkbox":
      return (
        <div className="grid gap-3">
          <div className="flex items-center gap-2.5">
            <Checkbox id="doc-cb-1" defaultChecked />
            <Label htmlFor="doc-cb-1">Show wire flow</Label>
          </div>
          <div className="flex items-center gap-2.5">
            <Checkbox id="doc-cb-2" />
            <Label htmlFor="doc-cb-2">Snap terminals to 10px grid</Label>
          </div>
        </div>
      );

    case "switch":
      return (
        <div className="grid gap-3">
          <div className="flex items-center gap-2.5">
            <Switch id="doc-sw-1" defaultChecked />
            <Label htmlFor="doc-sw-1">Snap to grid</Label>
          </div>
          <div className="flex items-center gap-2.5">
            <Switch id="doc-sw-2" />
            <Label htmlFor="doc-sw-2">Auto-route orthogonal wires</Label>
          </div>
        </div>
      );

    case "dialog":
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
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="doc-dialog-file" variant="mono">
                Filename
              </Label>
              <Input id="doc-dialog-file" defaultValue="control-panel-01.csv" />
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
      );

    case "popover":
      return (
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>
            Grid settings
          </PopoverTrigger>
          <PopoverContent>
            <PopoverTitle>Canvas grid</PopoverTitle>
            <PopoverDescription>
              Adjust minor grid spacing and terminal snap increment.
            </PopoverDescription>
            <div className="mt-3 grid gap-2">
              <Label htmlFor="doc-pop-step" variant="mono">
                Snap step (px)
              </Label>
              <Input id="doc-pop-step" defaultValue="10" size="sm" />
            </div>
          </PopoverContent>
        </Popover>
      );

    case "tooltip":
      return (
        <TooltipProvider delay={150}>
          <div className="flex items-center gap-3">
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="primary"
                    size="icon"
                    aria-label="Run simulation"
                  />
                }
              >
                <Play />
              </TooltipTrigger>
              <TooltipContent>Run simulation</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger render={<Button variant="outline" />}>
                Hover for tooltip
              </TooltipTrigger>
              <TooltipContent variant="surface">
                Surface tooltip variant
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      );

    case "dropdown-menu":
      return (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="outline" rightIcon={<MoreHorizontal />} />}
          >
            Sheet actions
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>Workspace</DropdownMenuLabel>
              <DropdownMenuItem>
                <Copy />
                Duplicate sheet
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Download />
                Export BOM
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              checked={showGrid}
              onCheckedChange={setShowGrid}
            >
              Show minor grid
            </DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <Trash2 />
              Clear sheet
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );

    case "select":
      return (
        <div className="grid w-full max-w-xs gap-1.5">
          <Label variant="mono">Coil voltage</Label>
          <Select defaultValue="24vdc">
            <SelectTrigger>
              <SelectValue placeholder="Select voltage" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="12vdc">12 V DC</SelectItem>
              <SelectItem value="24vdc">24 V DC</SelectItem>
              <SelectItem value="120vac">120 V AC</SelectItem>
              <SelectItem value="230vac">230 V AC</SelectItem>
            </SelectContent>
          </Select>
        </div>
      );

    case "tabs":
      return (
        <Tabs defaultValue="simulate" className="w-full max-w-sm">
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
              Review component quantities and export your bill of materials.
            </p>
          </TabsContent>
        </Tabs>
      );

    case "alert":
      return (
        <div className="grid w-full max-w-md gap-2.5">
          <Alert variant="info" icon={<Info />}>
            <AlertTitle>Simulation ready</AlertTitle>
            <AlertDescription>
              All 12 control relays have valid coil references.
            </AlertDescription>
          </Alert>
          <Alert variant="warning" icon={<TriangleAlert />}>
            <AlertTitle>Unconnected terminal</AlertTitle>
            <AlertDescription>
              Terminal A2 on KA3 is not connected to 0V common.
            </AlertDescription>
          </Alert>
          <Alert variant="error" icon={<AlertCircle />}>
            <AlertTitle>Short circuit detected</AlertTitle>
            <AlertDescription>
              Direct path found between L1+ and 0V on rung 4.
            </AlertDescription>
          </Alert>
          <Alert variant="success" icon={<CheckCircle2 />}>
            <AlertTitle>Netlist verified</AlertTitle>
            <AlertDescription>Zero wiring errors detected.</AlertDescription>
          </Alert>
        </div>
      );

    case "sheet":
      return (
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
                <Label htmlFor="doc-sheet-grid" variant="mono">
                  Grid step (px)
                </Label>
                <Input id="doc-sheet-grid" defaultValue="10" />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="doc-sheet-snap">Snap to grid</Label>
                <Switch id="doc-sheet-snap" defaultChecked />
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
      );

    case "alert-dialog":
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
              <AlertDialogClose
                render={<Button variant="destructive" size="sm" />}
              >
                Delete
              </AlertDialogClose>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      );

    case "avatar":
      return (
        <div className="flex items-center gap-3">
          <Avatar size="sm">
            <AvatarFallback>RF</AvatarFallback>
          </Avatar>
          <Avatar size="md">
            <AvatarFallback>KA</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>PN</AvatarFallback>
          </Avatar>
        </div>
      );

    case "accordion":
      return (
        <Accordion defaultValue={["power"]} className="w-full max-w-md">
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
      );

    case "radio-group":
      return (
        <RadioGroup defaultValue="manhattan">
          <div className="flex items-center gap-2.5">
            <RadioGroupItem id="doc-rg-1" value="manhattan" />
            <Label htmlFor="doc-rg-1">Orthogonal (Manhattan)</Label>
          </div>
          <div className="flex items-center gap-2.5">
            <RadioGroupItem id="doc-rg-2" value="direct" />
            <Label htmlFor="doc-rg-2">Direct point-to-point</Label>
          </div>
        </RadioGroup>
      );

    case "slider":
      return (
        <div className="grid w-full max-w-xs gap-2">
          <Label variant="mono">Simulation speed</Label>
          <Slider defaultValue={65} min={0} max={100} />
        </div>
      );

    case "progress":
      return (
        <div className="grid w-full max-w-xs gap-4">
          <div className="space-y-1.5">
            <div className="flex justify-between font-mono text-xs text-muted-foreground">
              <span>Netlist verification</span>
              <span>72%</span>
            </div>
            <Progress value={72} />
          </div>
          <Progress value={38} size="sm" />
        </div>
      );

    default:
      return null;
  }
}
