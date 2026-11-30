export interface NavItem {
  title: string;
  href: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { title: "Quick start", href: "/overview/quick-start" },
      { title: "Theme & Tailwind", href: "/overview/theming" },
      { title: "Typography", href: "/overview/typography" },
      { title: "Radius, Space & Shape", href: "/overview/space-and-shape" },
      { title: "Customization", href: "/overview/customization" },
      { title: "Next.js App Router", href: "/overview/nextjs" },
    ],
  },
  {
    label: "Components",
    items: [
      { title: "Accordion", href: "/components/accordion" },
      { title: "Alert", href: "/components/alert" },
      { title: "Alert Dialog", href: "/components/alert-dialog" },
      { title: "Avatar", href: "/components/avatar" },
      { title: "Badge", href: "/components/badge" },
      { title: "Button", href: "/components/button" },
      { title: "Card", href: "/components/card" },
      { title: "Checkbox", href: "/components/checkbox" },
      { title: "Dialog", href: "/components/dialog" },
      { title: "Dropdown Menu", href: "/components/dropdown-menu" },
      { title: "Input", href: "/components/input" },
      { title: "Label", href: "/components/label" },
      { title: "Popover", href: "/components/popover" },
      { title: "Progress", href: "/components/progress" },
      { title: "Radio Group", href: "/components/radio-group" },
      { title: "Select", href: "/components/select" },
      { title: "Separator", href: "/components/separator" },
      { title: "Sheet", href: "/components/sheet" },
      { title: "Slider", href: "/components/slider" },
      { title: "Switch", href: "/components/switch" },
      { title: "Tabs", href: "/components/tabs" },
      { title: "Textarea", href: "/components/textarea" },
      { title: "Tooltip", href: "/components/tooltip" },
    ],
  },
];

export const FLAT_NAV_ITEMS: NavItem[] = NAV_GROUPS.flatMap((g) => g.items);

export function getPrevNext(pathname: string): {
  prev: NavItem | null;
  next: NavItem | null;
} {
  const index = FLAT_NAV_ITEMS.findIndex((item) => item.href === pathname);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? FLAT_NAV_ITEMS[index - 1] ?? null : null,
    next:
      index < FLAT_NAV_ITEMS.length - 1
        ? FLAT_NAV_ITEMS[index + 1] ?? null
        : null,
  };
}
