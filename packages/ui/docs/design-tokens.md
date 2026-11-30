# Piné UI Design Tokens

Extracted from `/Documents/relay-design-system.pen` (RelayFlow Design System).

## Color Palette

### Raw Tokens from Pen File

| Pen Variable | Light Mode | Dark Mode | Role |
| --- | --- | --- | --- |
| `$bg` | `#FFFFFF` | `#070707` | Primary canvas and panel background |
| `$bg-subtle` | `#F7F7F7` | `#0F0F0F` | Subtle surface and muted fills |
| `$surface` | `#FFFFFF` | `#141414` | Raised and overlay surfaces (menus, popovers, dialogs) |
| `$line` | `#E5E5E5` | `#262626` | Hairline borders (`1px`) |
| `$line-strong` | `#D4D4D4` | `#3D3D3D` | Strong control borders (inputs, secondary buttons) |
| `$ink` | `#0F0F0F` | `#F5F5F5` | Primary text and primary button fill |
| `$ink-secondary` | `#5A5A5A` | `#A3A3A3` | Secondary text (minimum 4.5:1 contrast) |
| `$ink-muted` | `#A3A3A3` | `#737373` | Placeholders, disabled text, and annotations |
| `$ink-inverse` | `#FFFFFF` | `#0F0F0F` | Text on inverted/primary fills |
| `$accent` | `#E28C00` | `#FFC24B` | Reserved amber signal (energized or selected state) |
| `$accent-soft` | `#FCF2E0` | `#2A2113` | Soft amber surface |
| `$success` | `#0E9F6E` | `#34D399` | Success feedback |
| `$danger` | `#D92D20` | `#F97066` | Destructive actions and error states |
| `$info` | `#0B74C4` | `#56B4F5` | Informational feedback |

### Semantic CSS Variable Mapping

| CSS Variable | Light Value | Dark Value | Tailwind Utility |
| --- | --- | --- | --- |
| `--background` | `#FFFFFF` | `#070707` | `bg-background` |
| `--foreground` | `#0F0F0F` | `#F5F5F5` | `text-foreground` |
| `--surface` | `#FFFFFF` | `#141414` | `bg-surface` |
| `--surface-foreground` | `#0F0F0F` | `#F5F5F5` | `text-surface-foreground` |
| `--primary` | `#0F0F0F` | `#F5F5F5` | `bg-primary` |
| `--primary-foreground` | `#FFFFFF` | `#0F0F0F` | `text-primary-foreground` |
| `--secondary` | `#F7F7F7` | `#0F0F0F` | `bg-secondary` |
| `--secondary-foreground` | `#0F0F0F` | `#F5F5F5` | `text-secondary-foreground` |
| `--muted` | `#F7F7F7` | `#0F0F0F` | `bg-muted` |
| `--muted-foreground` | `#5A5A5A` | `#A3A3A3` | `text-muted-foreground` |
| `--subtle-foreground` | `#A3A3A3` | `#737373` | `text-subtle-foreground` |
| `--accent` | `#FCF2E0` | `#2A2113` | `bg-accent` |
| `--accent-foreground` | `#E28C00` | `#FFC24B` | `text-accent-foreground` |
| `--destructive` | `#D92D20` | `#F97066` | `bg-destructive`, `text-destructive` |
| `--destructive-foreground` | `#FFFFFF` | `#0F0F0F` | `text-destructive-foreground` |
| `--success` | `#0E9F6E` | `#34D399` | `text-success`, `bg-success` |
| `--info` | `#0B74C4` | `#56B4F5` | `text-info`, `bg-info` |
| `--border` | `#E5E5E5` | `#262626` | `border-border` |
| `--border-strong` | `#D4D4D4` | `#3D3D3D` | `border-border-strong` |
| `--input` | `#D4D4D4` | `#3D3D3D` | `border-input` |
| `--ring` | `#0F0F0F` | `#F5F5F5` | `ring-ring` |

## Typography

- **Sans (`--font-sans`)**: `Inter` (weights 400, 500, 600) for interface chrome, labels, headings, and body copy.
- **Mono (`--font-mono`)**: `JetBrains Mono` (weights 400, 500) for technical annotations, uppercase field labels, coordinates, and status metadata.

| Role | Size / Line Height | Weight | Tracking | Family |
| --- | --- | --- | --- | --- |
| Display | `56px / 60px` | `600` | `-1.6px` | Sans |
| Heading 1 | `40px / 44px` | `500` | `-1.0px` | Sans |
| Heading 2 | `28px / 34px` | `500` | `-0.6px` | Sans |
| Heading 3 | `20px / 26px` | `500` | `-0.2px` | Sans |
| Body | `15px / 23px` | `400` | `0` | Sans |
| Small | `13px / 20px` | `400` | `0` | Sans |
| Label | `12px / 16px` | `500` | `0` | Sans |
| Annotation | `10px / 14px` | `500` | `+1.2px` | Mono |

## Border Radius Scale

Small by default (`6px` to `12px`, `full` reserved for pills):

| Token | Value | Usage |
| --- | --- | --- |
| `--radius-xs` | `4px` (`0.25rem`) | Tight micro controls |
| `--radius-sm` | `6px` (`0.375rem`) | Badges, compact pills |
| `--radius-md` (`--radius`) | `8px` (`0.5rem`) | Buttons, inputs, selects |
| `--radius-lg` | `10px` (`0.625rem`) | Intermediate containers |
| `--radius-xl` | `12px` (`0.75rem`) | Cards, panels, dialogs, overlays |
| `--radius-2xl` | `16px` (`1rem`) | Large showcase surfaces |
| `--radius-full` | `9999px` | Circular controls and pills |

## Spacing & Density

- **Base grid**: `4px` base, `8px` rhythm (`space-1` = 4px through `space-16` = 64px).
- **Control heights**: `28px` (`sm`), `32px` (`md`), `36px` (`lg`).
- **Panel padding**: `24px` (`p-6`), panel header height `36px` (`h-9`).
- **Row heights**: `32px` / `40px`.

## Elevation & Shadows

| Level | Shadow | Usage |
| --- | --- | --- |
| Flat (`--shadow-flat`) | `0 1px 2px 0 rgb(15 15 15 / 0.04)` | Panels, cards, sheets, toolbars (border-first) |
| Raised (`--shadow-raised`) | `0 4px 10px 0 rgb(15 15 15 / 0.07)` | Menus, popovers, floating toolbars |
| Overlay (`--shadow-overlay`) | `0 18px 40px 0 rgb(15 15 15 / 0.12)` | Dialogs, modals, command palettes, toasts |

## Design Principles

1. **Ink carries structure**: Hierarchy comes from weight, size, hairline borders, and space rather than decorative color.
2. **One accent, one meaning**: Amber (`$accent`) signals energized or selected state; primary actions use filled `$ink` (`bg-primary text-primary-foreground`).
3. **Small radii, open sheets**: `8px` controls, `12px` panels/dialogs, hairline dividers (`1px border-border`).
4. **Contrast has a floor**: Secondary text maintains at least 4.5:1 contrast; muted foreground is reserved for placeholders and disabled states.
