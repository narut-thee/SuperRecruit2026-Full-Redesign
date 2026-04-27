# Design System Plan

This document defines the design tokens, component styles, and UI patterns for the application. All values are derived from the existing codebase and aligned with the global UI standards (Poppins / Kanit fonts, blue-and-white theme, 8px spacing system).

---

## 1. Color Tokens

### Primary Brand
| Token | Value | Usage |
|---|---|---|
| `primary-start` | `#01BFF9` | Gradient start, primary CTA |
| `primary-end` | `#019EFC` | Gradient end |
| `primary-blue` | `#127EE3` | Solid buttons, active links, badges |
| `primary-cyan` | `#0DC2FF` | Accents, highlights, active nav, borders |
| `primary-gradient` | `linear-gradient(to right, #01BFF9, #019EFC)` | Primary CTA buttons |

### Neutral / Surface
| Token | Value | Usage |
|---|---|---|
| `surface-white` | `#FFFFFF` | Cards, modals, sidebar background |
| `surface-light` | `#F8F9FB` | Input backgrounds, subtle fills |
| `surface-muted` | `#F7F9FC` | Table header, section backgrounds |
| `surface-base` | `#F0F2F5` | Page background, icon button hover |

### Text
| Token | Value | Usage |
|---|---|---|
| `text-dark` | `#1A1A2E` | Headings, primary body text |
| `text-muted` | Tailwind `gray-500` | Secondary labels, metadata |
| `text-subtle` | Tailwind `gray-400` | Placeholders, hints, captions |
| `text-disabled` | Tailwind `gray-300` | Disabled field text |
| `text-inverse` | `#FFFFFF` | Text on dark/gradient backgrounds |

### Border
| Token | Value | Usage |
|---|---|---|
| `border-default` | Tailwind `gray-100` | Card borders, dividers, table rows |
| `border-input` | Tailwind `gray-200` | Input fields, secondary buttons |
| `border-active` | `#0DC2FF` | Focused inputs, selected cards |
| `border-strong` | `#127EE3` | Outlined CTA, active card selection |

### Semantic / Status
| Token | Tailwind Value | Usage |
|---|---|---|
| `success-bg` | `emerald-50` | Success badge background |
| `success-text` | `emerald-600` | Success badge text |
| `success-border` | `emerald-100` | Success badge border |
| `warning-bg` | `amber-50` | Warning badge background |
| `warning-text` | `amber-700` | Warning badge text |
| `warning-border` | `amber-100` | Warning badge border |
| `danger-bg` | `red-50` | Error/danger badge background |
| `danger-text` | `red-500` | Error/danger badge text |
| `info-bg` | `blue-50` | Info badge background |
| `info-text` | `blue-600` | Info badge text |
| `accent-bg` | `rose-50` | Accent badge background |
| `accent-text` | `rose-500` | Accent badge text |

### Score / Rating Color Ramp
| Score Range | Background | Text |
|---|---|---|
| 90 – 100 | `emerald-50` | `emerald-600` |
| 80 – 89 | `blue-50` | `blue-600` |
| 70 – 79 | `amber-50` | `amber-700` |
| < 70 | `gray-100` | `gray-500` |

---

## 2. Typography Scale

Fonts loaded via Google Fonts in `index.html`:
- **English:** Poppins — weights 400, 500, 600
- **Thai:** Kanit — weights 400, 500, 600

| Role | Size | Weight | Line Height | Tailwind Approx |
|---|---|---|---|---|
| H1 — Page Title | 28px | 600 | 120% | `text-[28px] font-semibold leading-tight` |
| H2 — Section Header | 22px | 600 | 120% | `text-[22px] font-semibold leading-tight` |
| H3 — Card / Panel Title | 18px | 500 | 120% | `text-[18px] font-medium leading-tight` |
| Section Label | 16px | 500 | 150% | `text-[16px] font-medium` |
| Body — Default | 14px | 400 | 150% | `text-[14px] font-normal` |
| Body — Emphasized | 14px | 500 | 150% | `text-[14px] font-medium` |
| Caption / Meta | 13px | 400 | 150% | `text-[13px] font-normal` |
| Label / Badge | 12px | 600 | — | `text-[12px] font-semibold` |
| Micro / Tooltip | 11px | 400 | — | `text-[11px] font-normal` |
| Badge Number | 9px | 700 | — | `text-[9px] font-bold` |

### Supporting Typography Rules
- **Uppercase section labels** (sidebar categories, table headers): `uppercase tracking-widest text-[10.5px] font-bold text-gray-400`
- **Letter spacing variants:** `tracking-widest` for all-caps labels, `tracking-wide` for subheadings
- Maximum 3 font weights in use at any time: 400 / 500 / 600

---

## 3. Spacing System

Based on an **8px base unit**. All spacing tokens are multiples or half-multiples of 8px.

| Token | Value | Tailwind Class | Usage |
|---|---|---|---|
| `space-1` | 4px | `p-1` / `gap-1` | Minimal internal padding (icon + text) |
| `space-1.5` | 6px | `gap-1.5` | Badge icon gap, tight list items |
| `space-2` | 8px | `p-2` / `gap-2` | Small icon buttons, compact chips |
| `space-3` | 12px | `p-3` / `gap-3` | Input field internal, small card gap |
| `space-4` | 16px | `p-4` / `gap-4` | Card body padding, standard grid gap |
| `space-5` | 20px | `p-5` / `gap-5` | Modal section padding |
| `space-6` | 24px | `p-6` / `gap-6` | Page section padding, modal body |
| `space-7` | 28px | `p-7` | Large card inner padding |
| `space-8` | 32px | `p-8` | Extra-large button padding |

### Layout Margins
- `mb-1.5` — label to field spacing
- `mb-2.5` — list item separation
- `mb-3` — compact section gap
- `mb-6` — section separation within a page
- `mt-5` — top spacing for new sections within a scroll area

### Grid Gaps
- `gap-3` — tight multi-column layouts (stat cards)
- `gap-4` — standard grid gap (2-column form fields)
- `gap-6` — wider layout columns (main + sidebar)

---

## 4. Button Styles

### Primary CTA
- Background: gradient `from-[#01BFF9] to-[#019EFC]`
- Text: `text-white font-semibold` (600)
- Padding: `px-5 py-2.5` (default) / `px-8 py-3.5` (large) / `w-full py-3` (full-width)
- Border Radius: `rounded-xl`
- Shadow: `shadow-md shadow-[#127EE3]/25`
- Hover: `shadow-lg shadow-[#127EE3]/40`
- Disabled: `opacity-50 cursor-not-allowed`
- Transition: `transition-all duration-200`

### Secondary CTA (Outline)
- Background: `bg-white`
- Border: `border border-[#00ADEF]` (or `border-[#127EE3]`)
- Text: `text-[#127EE3] font-medium`
- Padding: same as Primary
- Border Radius: `rounded-xl`
- Hover: `bg-[#127EE3] text-white`
- Transition: `transition-colors duration-200`

### Ghost / Tertiary
- Background: transparent
- Border: `border border-gray-200`
- Text: `text-gray-600 font-medium`
- Hover: `hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700`
- Border Radius: `rounded-xl`

### Icon Button
- Size: `w-8 h-8` (small) / `w-9 h-9` (default)
- Background: `bg-gray-100`
- Border Radius: `rounded-full` (circular) or `rounded-xl` (square)
- Hover: `hover:bg-[#F0F2F5]`
- Icon size: `w-4 h-4`
- Transition: `transition-colors duration-150`

### Pill / Badge Button
- Padding: `px-2.5 py-1` (small) / `px-3 py-1.5` (medium)
- Border Radius: `rounded-full`
- Active state: `bg-[#127EE3] text-white border-[#127EE3]`
- Inactive state: `bg-white text-gray-500 border border-gray-200`
- Font: `text-[12px] font-semibold`

### Danger Button
- Background: `bg-red-50`
- Border: `border border-red-100`
- Text: `text-red-500 font-medium`
- Hover: `hover:bg-red-100`
- Border Radius: `rounded-xl`

---

## 5. Card Styles

### Standard Card
- Background: `bg-white`
- Border: `border border-gray-100`
- Border Radius: `rounded-2xl`
- Padding: `p-5` (default) / `p-6` (spacious) / `p-7` (large)
- Shadow: `shadow-sm`
- Hover: `hover:shadow-md transition-shadow duration-200`

### Selected / Active Card
- Border: `border-[#127EE3]`
- Shadow: `shadow-sm shadow-[#127EE3]/20`

### Featured / Top Pick Card
- Border: `border border-[#0DC2FF]/35`
- Shadow: `shadow-[0_4px_24px_rgba(13,194,255,0.10)]`
- Top accent bar: `h-1.5 bg-gradient-to-r from-[#0DC2FF] via-[#127EE3] to-[#0DC2FF]`
- Hover shadow: `hover:shadow-[0_8px_32px_rgba(13,194,255,0.16)]`
- Transition: `transition-all duration-300`

### Stat / Metric Card
- Background: `bg-white`
- Border: `border border-gray-100`
- Border Radius: `rounded-2xl`
- Layout: flex column with colored icon container + number + label
- Icon container: `w-10 h-10 rounded-xl` with semantic color background

### Elevated Card (e.g., highlighted sections)
- Shadow: `shadow-xl`
- Border: none or `border border-gray-100`
- Border Radius: `rounded-2xl`

---

## 6. Table Styles

### Container
- Wrapper: `bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden`

### Header Row
- Background: `bg-[#F7F9FC]`
- Border bottom: `border-b border-gray-100`
- Text: `text-[11px] font-semibold text-gray-500 uppercase tracking-wide`
- Padding: `px-4 py-3`

### Data Row
- Background: `bg-white`
- Border bottom: `border-b border-gray-100` (last row: `last:border-0`)
- Hover: `hover:bg-[#F7F9FC]`
- Padding: `px-4 py-3`
- Transition: `transition-colors duration-150`

### Cell Typography
- Primary cell text: `text-[13.5px] font-medium text-[#1A1A2E]`
- Secondary cell text: `text-[12px] text-gray-500`
- Caption / metadata: `text-[11px] text-gray-400`

### Status Indicator Dot
- Size: `w-2 h-2 rounded-full flex-shrink-0`
- Color mapped to semantic tokens (green = active, amber = pending, gray = inactive)

### Fixed-Width Stat Column
- Dimensions: `w-[72px] h-[52px]`
- Background: semantic color (e.g., `emerald-50`, `blue-50`)
- Border Radius: `rounded-xl`
- Text alignment: center

### Column Layout
- Flex-based columns using `flex items-center gap-3`
- Text columns: `flex-1 min-w-0` with truncation `truncate`
- Fixed columns: `flex-shrink-0` with explicit width

---

## 7. Form Styles

### Input Field
- Background: `bg-[#F8F9FB]`
- Border: `border border-gray-200`
- Border Radius: `rounded-xl`
- Padding: `px-4 py-3`
- Font: `text-[14px] text-[#1A1A2E]`
- Placeholder: `placeholder:text-gray-400`
- Focus: `focus:outline-none focus:border-[#0DC2FF] focus:ring-2 focus:ring-[#0DC2FF]/20 focus:bg-white`
- Transition: `transition-colors duration-150`

### Textarea
- Same as Input Field with `resize-none`
- Height: `h-28` (short) / `h-44` (tall)
- Line height: `leading-relaxed`

### Select / Dropdown
- Same visual treatment as Input Field
- `appearance-none` to hide native arrow
- Custom chevron icon: `ChevronDown w-4 h-4 text-gray-400` positioned `absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none`

### Label
- Font: `text-[13px] font-semibold text-[#1A1A2E]`
- Bottom margin: `mb-1.5`
- Required marker: `<span class="text-red-400">*</span>`

### Checkbox (Custom)
- Size: `w-5 h-5 rounded-md border-2`
- Default: `border-gray-300 bg-white`
- Checked: `bg-[#127EE3] border-[#127EE3]` with white checkmark icon `w-3 h-3`
- Transition: `transition-colors duration-150`

### Field Group / Form Section
- Vertical field stack: `space-y-4` (default) or `space-y-3` (compact)
- Side-by-side fields: `grid grid-cols-2 gap-4`
- Section separator: `border-t border-gray-100 pt-5 mt-5`

### Error State (Input)
- Border: `border-red-400`
- Focus ring: `focus:ring-red-400/20`
- Helper text: `text-[12px] text-red-500 mt-1`

---

## 8. Sidebar States

### Expanded State
- Width: `w-[220px]`
- Background: `bg-white`
- Border right: `border-r border-gray-100`
- Position: `sticky top-0 h-screen flex flex-col`
- Header height: `h-16 flex-shrink-0`
- Logo + wordmark visible

### Collapsed State
- Width: `w-[60px]`
- Icons only — labels hidden
- Nav item alignment: `justify-center px-0`
- Tooltip on nav item hover: `absolute left-full ml-3 px-2.5 py-1.5 rounded-lg bg-[#1A1A2E] text-white text-[12px]` with `opacity-0 group-hover:opacity-100 transition-opacity duration-150`
- Section labels replaced with horizontal divider: `h-px bg-gray-100 mx-2 my-2`

### Navigation Item — Inactive
- Padding: `px-3 py-2.5` (expanded) / `py-2.5 justify-center` (collapsed)
- Border Radius: `rounded-xl`
- Text + Icon color: `text-gray-500`
- Hover: `hover:bg-gray-100 hover:text-[#1A1A2E]`
- Font: `text-[13.5px] font-medium`

### Navigation Item — Active
- Background: `bg-[#0DC2FF]/12`
- Text + Icon color: `text-[#0DC2FF]`
- Border Radius: `rounded-xl`
- No hover override needed (persistent highlight)

### Section Category Label (expanded)
- Font: `text-[10.5px] font-bold text-gray-400 uppercase tracking-widest`
- Spacing: `mt-5 mb-1.5 px-3`

### Notification Badge
- Expanded: `ml-auto bg-[#127EE3] text-white text-[9px] font-bold rounded-full px-1 h-[18px] min-w-[18px] flex items-center justify-center`
- Collapsed: `absolute top-1 right-1` (same visual, repositioned)

### Toggle Control
- Button: `w-8 h-8 rounded-full bg-white border border-gray-200 shadow-sm`
- Icon: `ChevronLeft` / `ChevronRight` `w-4 h-4 text-gray-500`
- Position: right edge of sidebar header (expanded) / bottom of sidebar (collapsed)
- Hover: `hover:bg-gray-50`

---

## 9. Modal Styles

### Overlay
- Background: `bg-black/40` or `bg-[#1A1A2E]/50`
- Blur: `backdrop-blur-sm`
- Position: `fixed inset-0 z-50 flex items-center justify-center`
- Padding: `px-4` to prevent edge-to-edge on mobile
- Click outside closes modal (unless a processing state is active)

### Container
- Background: `bg-white`
- Border Radius: `rounded-2xl` (default) / `rounded-3xl` (large/premium)
- Shadow: `shadow-xl` (default) / `shadow-2xl` (featured)
- Width: `w-full max-w-md` (standard) / `max-w-2xl` (wide) / `max-w-sm` (compact)
- Max height: `max-h-[90vh] overflow-hidden`
- Layout: `flex flex-col`
- Z-index: `z-50`

### Modal Header
- Padding: `px-6 py-4` (standard) / `px-6 pt-5 pb-4` (taller)
- Border bottom: `border-b border-gray-100`
- Layout: `flex items-center justify-between flex-shrink-0`
- Title font: H3 scale — `text-[18px] font-semibold text-[#1A1A2E]`
- Close button: `w-8 h-8 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-150`
- Close icon: `X w-4 h-4 text-gray-500`

### Modal Body
- Padding: `px-6 py-5`
- Overflow: `overflow-y-auto flex-1`
- Internal spacing: `space-y-5` (default) / `space-y-3` (compact)

### Modal Footer
- Padding: `px-6 py-4`
- Border top: `border-t border-gray-100`
- Layout: `flex items-center gap-3 flex-shrink-0`
- Button alignment: full-width split or right-aligned stack

### Multi-Step Modal (e.g., Payment)
- Progress bar: `flex gap-1.5` row of `h-1 rounded-full flex-1` segments — active `bg-[#127EE3]`, inactive `bg-gray-200`
- Step counter: Caption text `text-[12px] text-gray-400` in header right side
- Step title updates dynamically in header

### Loading / Processing State
- Spinner: `animate-spin w-6 h-6 border-2 border-[#127EE3] border-t-transparent rounded-full`
- Close button disabled, overlay non-dismissable
- Optional dimming of modal body content

### Success State
- Icon: `CheckCircle w-12 h-12 text-emerald-500` centered
- Title: H3 success message
- Subtext: Body muted text
- CTA button below (Primary or Ghost)

### Danger / Confirmation Modal
- Icon: `AlertTriangle w-10 h-10 text-red-400` centered or inline
- Destructive action button: Danger button style (red)
- Cancel button: Ghost style
- Max width: `max-w-sm`

---

## Summary

This plan establishes a cohesive, token-driven design system using a **cyan-to-blue primary palette**, **neutral white/gray surfaces**, and **semantic color ramps** for status communication. The 8px spacing grid, three-weight typography scale (400/500/600), and consistent component patterns (rounded-xl for interactive elements, rounded-2xl for containers) ensure visual harmony across all views.

**Next steps after approval:**
1. Codify tokens in `tailwind.config.js` as `extend.colors`
2. Apply typography classes globally via `index.css` base layer
3. Refactor components to use tokenized classes instead of arbitrary hex values
