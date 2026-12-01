"use client";

import * as React from "react";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Info,
  Moon,
  MoreHorizontal,
  Play,
  Settings,
  Sun,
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
  DropdownMenuContent,
  DropdownMenuItem,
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

export default function PlaygroundPage() {
  const [dark, setDark] = React.useState(false);
  const [speed, setSpeed] = React.useState(65);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <TooltipProvider delay={150}>
      <div className="min-h-screen bg-background text-foreground">
        <header className="sticky top-0 z-30 h-14 border-b border-border bg-background/95 backdrop-blur-sm">
          <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-6">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold tracking-tight">
                Piné UI Playground
              </span>
              <Badge variant="neutral">@risewise/pine-ui 0.1.0</Badge>
            </div>
            <Button
              variant="outline"
              size="sm"
              leftIcon={dark ? <Sun /> : <Moon />}
              onClick={() => setDark((v) => !v)}
            >
              {dark ? "Light mode" : "Dark mode"}
            </Button>
          </div>
        </header>

        <main className="mx-auto grid max-w-6xl gap-6 p-6 md:grid-cols-2">
          {/* Actions & Badges */}
          <Card elevation="flat">
            <CardHeader>
              <CardTitle>Actions &amp; Status</CardTitle>
              <CardDescription>
                Button variants, badges, avatar, and tooltip.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button variant="primary" leftIcon={<Play />}>
                  Run
                </Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline" leftIcon={<Download />}>
                  Export
                </Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive" leftIcon={<Trash2 />}>
                  Delete
                </Button>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Settings"
                      />
                    }
                  >
                    <Settings />
                  </TooltipTrigger>
                  <TooltipContent>Workspace settings</TooltipContent>
                </Tooltip>
              </div>
              <Separator />
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="neutral" dot>idle</Badge>
                <Badge variant="accent" dot>energized</Badge>
                <Badge variant="success" dot>verified</Badge>
                <Badge variant="destructive" dot>fault</Badge>
                <Badge variant="info" dot>24V DC</Badge>
                <Avatar size="sm">
                  <AvatarFallback>RF</AvatarFallback>
                </Avatar>
              </div>
            </CardContent>
          </Card>

          {/* Forms */}
          <Card elevation="flat">
            <CardHeader>
              <CardTitle>Form Controls</CardTitle>
              <CardDescription>
                Input, Select, Textarea, Checkbox, Switch, and RadioGroup.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="pg-name" variant="mono">
                    Reference
                  </Label>
                  <Input id="pg-name" defaultValue="KA1" />
                </div>
                <div className="space-y-1.5">
                  <Label variant="mono">Voltage</Label>
                  <Select defaultValue="24vdc">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12vdc">12 V DC</SelectItem>
                      <SelectItem value="24vdc">24 V DC</SelectItem>
                      <SelectItem value="230vac">230 V AC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Textarea placeholder="Add schematic notes..." />
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2">
                  <Checkbox id="pg-cb" defaultChecked />
                  <Label htmlFor="pg-cb">Show flow</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch id="pg-sw" defaultChecked />
                  <Label htmlFor="pg-sw">Snap grid</Label>
                </div>
              </div>
              <RadioGroup defaultValue="manhattan" className="flex gap-5">
                <div className="flex items-center gap-2">
                  <RadioGroupItem id="pg-r1" value="manhattan" />
                  <Label htmlFor="pg-r1">Manhattan</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem id="pg-r2" value="direct" />
                  <Label htmlFor="pg-r2">Direct</Label>
                </div>
              </RadioGroup>
            </CardContent>
            <CardFooter className="justify-end">
              <Button variant="outline" size="sm">
                Reset
              </Button>
              <Button variant="primary" size="sm">
                Save
              </Button>
            </CardFooter>
          </Card>

          {/* Overlays */}
          <Card elevation="flat">
            <CardHeader>
              <CardTitle>Overlays &amp; Navigation</CardTitle>
              <CardDescription>
                Dialog, AlertDialog, Sheet, Popover, DropdownMenu, and Tabs.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex flex-wrap gap-2">
                <Dialog>
                  <DialogTrigger render={<Button variant="outline" size="sm" />}>
                    Dialog
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Export BOM</DialogTitle>
                      <DialogDescription>
                        Confirm filename before exporting.
                      </DialogDescription>
                    </DialogHeader>
                    <Input defaultValue="panel-01.csv" />
                    <DialogFooter>
                      <DialogClose render={<Button variant="outline" size="sm" />}>
                        Cancel
                      </DialogClose>
                      <DialogClose render={<Button variant="primary" size="sm" />}>
                        Export
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <AlertDialog>
                  <AlertDialogTrigger
                    render={<Button variant="destructive" size="sm" />}
                  >
                    Alert Dialog
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete sheet?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogClose
                        render={<Button variant="outline" size="sm" />}
                      >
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

                <Sheet>
                  <SheetTrigger render={<Button variant="outline" size="sm" />}>
                    Sheet
                  </SheetTrigger>
                  <SheetContent side="right">
                    <SheetHeader>
                      <SheetTitle>Inspector</SheetTitle>
                      <SheetDescription>Relay parameters</SheetDescription>
                    </SheetHeader>
                    <SheetBody>Configure coil delay and contacts.</SheetBody>
                    <SheetFooter>
                      <SheetClose render={<Button variant="primary" size="sm" />}>
                        Done
                      </SheetClose>
                    </SheetFooter>
                  </SheetContent>
                </Sheet>

                <Popover>
                  <PopoverTrigger render={<Button variant="outline" size="sm" />}>
                    Popover
                  </PopoverTrigger>
                  <PopoverContent>
                    <PopoverTitle>Grid settings</PopoverTitle>
                    <PopoverDescription>
                      Snap increment: 10px
                    </PopoverDescription>
                  </PopoverContent>
                </Popover>

                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        variant="outline"
                        size="sm"
                        rightIcon={<MoreHorizontal />}
                      />
                    }
                  >
                    Menu
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem>Duplicate</DropdownMenuItem>
                    <DropdownMenuItem>Export CSV</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive">
                      Clear sheet
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <Tabs defaultValue="simulate">
                <TabsList>
                  <TabsTrigger value="edit">Edit</TabsTrigger>
                  <TabsTrigger value="simulate">Simulate</TabsTrigger>
                  <TabsTrigger value="bom">BOM</TabsTrigger>
                </TabsList>
                <TabsContent value="edit">
                  <p className="text-xs text-muted-foreground">
                    Edit mode active.
                  </p>
                </TabsContent>
                <TabsContent value="simulate">
                  <p className="text-xs text-muted-foreground">
                    Simulation mode active.
                  </p>
                </TabsContent>
                <TabsContent value="bom">
                  <p className="text-xs text-muted-foreground">
                    Bill of materials view.
                  </p>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Feedback & Data */}
          <Card elevation="flat">
            <CardHeader>
              <CardTitle>Feedback, Progress &amp; Disclosure</CardTitle>
              <CardDescription>
                Alert, Slider, Progress, and Accordion.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Alert variant="info" icon={<Info />}>
                  <AlertTitle>Ready</AlertTitle>
                  <AlertDescription>12 symbols placed.</AlertDescription>
                </Alert>
                <Alert variant="warning" icon={<TriangleAlert />}>
                  <AlertTitle>Open terminal</AlertTitle>
                  <AlertDescription>KA3 A2 is floating.</AlertDescription>
                </Alert>
                <Alert variant="error" icon={<AlertCircle />}>
                  <AlertTitle>Short circuit</AlertTitle>
                  <AlertDescription>Rung 4 fault detected.</AlertDescription>
                </Alert>
                <Alert variant="success" icon={<CheckCircle2 />}>
                  <AlertTitle>Verified</AlertTitle>
                  <AlertDescription>Zero errors found.</AlertDescription>
                </Alert>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between font-mono text-xs text-muted-foreground">
                  <span>Simulation speed</span>
                  <span>{speed}%</span>
                </div>
                <Slider
                  value={speed}
                  onValueChange={(v) =>
                    setSpeed(Array.isArray(v) ? (v[0] ?? 0) : v)
                  }
                />
                <Progress value={speed} />
              </div>

              <Accordion defaultValue={["spec"]}>
                <AccordionItem value="spec">
                  <AccordionTrigger>Power specifications</AccordionTrigger>
                  <AccordionContent>
                    24 V DC regulated control bus.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </main>
      </div>
    </TooltipProvider>
  );
}
