# SpecCraft UI/UX Design System

**Version:** 1.0  
**Design Language:** Enterprise Aesthetic (Credit Suisse-inspired)

---

## 1. Design Philosophy

### Core Principles

| Principle | Description |
|-----------|-------------|
| **Minimalist Precision** | Clean lines, generous whitespace, purposeful elements |
| **Professional Authority** | Dark sidebar, muted colors, institutional trust |
| **Information Density** | Maximum utility without visual clutter |
| **Quiet Confidence** | Subtle transitions, understated interactions |
| **Swiss Typography** | Crisp, readable, hierarchical text treatment |

### Design DNA

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        SPECCRAFT AESTHETIC                                   │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   ┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐          │
│   │   DARK MODE     │   │   TYPOGRAPHY    │   │   GEOMETRY      │          │
│   │   SIDEBAR       │   │   HIERARCHY     │   │   PRECISION     │          │
│   │                 │   │                 │   │                 │          │
│   │ • Black bg      │   │ • Uppercase     │   │ • Sharp corners │          │
│   │ • High contrast │   │   headers       │   │ • No rounded    │          │
│   │ • Professional  │   │ • Letter-spacing│   │ • Grid alignment│          │
│   │   gravitas      │   │ • Light weights │   │ • Border-left   │          │
│   └─────────────────┘   └─────────────────┘   └─────────────────┘          │
│                                                                              │
│   ┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐          │
│   │   COLOR         │   │   INTERACTION   │   │   DENSITY       │          │
│   │   RESTRAINT     │   │   SUBTLETY      │   │   BALANCE       │          │
│   │                 │   │                 │   │                 │          │
│   │ • Monochromatic │   │ • 150ms trans.  │   │ • Information-  │          │
│   │   base          │   │ • Hover states  │   │   rich layouts  │          │
│   │ • Single accent │   │ • No bouncy UI  │   │ • Scannable     │          │
│   │   color (teal)  │   │ • Ghost reveals │   │   hierarchies   │          │
│   └─────────────────┘   └─────────────────┘   └─────────────────┘          │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Color System

### Primary Palette

```
BLACKS & GRAYS (Foundation)
┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
│ BLACK  │ │GRAY-800│ │GRAY-600│ │GRAY-400│ │GRAY-200│ │GRAY-100│
│ #000000│ │ #1F1F1F│ │ #4B5563│ │ #9CA3AF│ │ #E5E7EB│ │ #F3F4F6│
│        │ │        │ │        │ │        │ │        │ │        │
│Sidebar │ │Borders │ │Body    │ │Muted   │ │Dividers│ │ Alt BG │
│  BG    │ │        │ │ Text   │ │ Text   │ │        │ │        │
└────────┘ └────────┘ └────────┘ └────────┘ └────────┘ └────────┘

WHITES (Content Areas)
┌────────┐ ┌────────┐
│ WHITE  │ │GRAY-50 │
│ #FFFFFF│ │ #F9FAFB│
│        │ │        │
│ Canvas │ │ Hover  │
│   BG   │ │ States │
└────────┘ └────────┘
```

### Accent Colors

```
PRIMARY ACCENT (Teal - Action & Progress)
┌────────┐ ┌────────┐ ┌────────┐
│TEAL-500│ │TEAL-400│ │TEAL-600│
│ #14B8A6│ │ #2DD4BF│ │ #0D9488│
│        │ │        │ │        │
│Primary │ │ Hover  │ │ Active │
│Actions │ │ State  │ │ State  │
└────────┘ └────────┘ └────────┘

SEMANTIC COLORS (Minimal Use)
┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
│  BLUE  │ │ PURPLE │ │ ORANGE │ │  RED   │ │ GREEN  │
│ #3B82F6│ │ #8B5CF6│ │ #F97316│ │ #EF4444│ │ #22C55E│
│        │ │        │ │        │ │        │ │        │
│Panelist│ │Stake-  │ │Warning │ │ Error/ │ │Complete│
│/Info   │ │ holder │ │/Pending│ │  Gap   │ │/Success│
└────────┘ └────────┘ └────────┘ └────────┘ └────────┘
```

### Color Application Rules

| Element | Color | Tailwind Class |
|---------|-------|----------------|
| Sidebar background | Black | `bg-black` |
| Sidebar text (primary) | White | `text-white` |
| Sidebar text (muted) | Gray 400-500 | `text-gray-400` |
| Content background | White/Gray 50 | `bg-white` / `bg-gray-50` |
| Primary buttons | Black | `bg-black text-white` |
| Secondary buttons | Border only | `border border-gray-300` |
| Active/Success accent | Teal 500 | `text-teal-500` / `bg-teal-500` |
| Links | Teal 600 | `text-teal-600` |
| Error/Gap indicators | Red 500 | `text-red-500` / `bg-red-50` |
| Progress bars | Teal 500 | `bg-teal-500` |

---

## 3. Typography

### Type Scale

```
SECTION HEADERS (Uppercase, Tracked)
┌─────────────────────────────────────────────────────────────────────┐
│ ONTOLOGY                                text-[10px] font-light     │
│                                         uppercase tracking-widest  │
└─────────────────────────────────────────────────────────────────────┘

FOLDER/CATEGORY LABELS
┌─────────────────────────────────────────────────────────────────────┐
│ CAPABILITIES                            text-[10px] font-light     │
│                                         uppercase tracking-widest  │
└─────────────────────────────────────────────────────────────────────┘

BODY TEXT - TITLES
┌─────────────────────────────────────────────────────────────────────┐
│ Import contacts from CSV                text-[11px] font-medium    │
│                                         text-gray-800              │
└─────────────────────────────────────────────────────────────────────┘

BODY TEXT - DESCRIPTIONS
┌─────────────────────────────────────────────────────────────────────┐
│ What the system does                    text-[9px] text-gray-400   │
│                                         italic                      │
└─────────────────────────────────────────────────────────────────────┘

METRIC DISPLAY
┌─────────────────────────────────────────────────────────────────────┐
│ 67%                                     text-2xl font-light        │
│                                         text-teal-600              │
└─────────────────────────────────────────────────────────────────────┘

BADGES/COUNTS
┌─────────────────────────────────────────────────────────────────────┐
│ 12                                      text-[9px] px-1.5 py-0.5  │
│                                         uppercase tracking-wider   │
└─────────────────────────────────────────────────────────────────────┘

CODE/IDS
┌─────────────────────────────────────────────────────────────────────┐
│ G-001                                   text-[9px] font-mono       │
│                                         text-gray-400              │
└─────────────────────────────────────────────────────────────────────┘
```

### Typography Classes

```css
/* Section Headers */
.section-header {
  @apply text-[10px] font-light text-gray-500 uppercase tracking-widest;
}

/* Folder Labels */
.folder-label {
  @apply text-[10px] font-light uppercase tracking-widest text-gray-600;
}

/* Body Title */
.body-title {
  @apply text-[11px] font-medium text-gray-800;
}

/* Description Text */
.description-text {
  @apply text-[9px] text-gray-400 italic;
}

/* Button Text */
.button-text {
  @apply text-[9px] uppercase tracking-wider font-medium;
}

/* Metric Display */
.metric-large {
  @apply text-2xl font-light;
}

/* Badge */
.badge {
  @apply px-1.5 py-0.5 text-[9px] uppercase tracking-wider font-medium;
}

/* Monospace IDs */
.mono-id {
  @apply text-[9px] font-mono text-gray-400;
}
```

---

## 4. Component Patterns

### Buttons

```
PRIMARY (Black, Sharp)
┌─────────────────────────────────────────┐
│  ┌─────────────────────────────────┐    │
│  │      EXPORT    →                │    │  bg-black text-white
│  └─────────────────────────────────┘    │  hover:bg-gray-800
│                                         │  text-[9px] uppercase
│                                         │  tracking-wider
└─────────────────────────────────────────┘

SECONDARY (Outlined)
┌─────────────────────────────────────────┐
│  ┌─────────────────────────────────┐    │
│  │      CANCEL                     │    │  border border-gray-300
│  └─────────────────────────────────┘    │  bg-transparent
│                                         │  hover:bg-gray-50
└─────────────────────────────────────────┘

GHOST (Minimal)
┌─────────────────────────────────────────┐
│  ┌─────────────────────────────────┐    │
│  │  + Add to registry...           │    │  text-gray-500
│  └─────────────────────────────────┘    │  hover:text-black
│                                         │  hover:bg-gray-50
└─────────────────────────────────────────┘

ICON BUTTON
┌─────────────────────────────────────────┐
│  ┌───┐                                  │
│  │ ↻ │                                  │  w-6 h-6 p-0
│  └───┘                                  │  text-gray-400
│                                         │  hover:text-black
└─────────────────────────────────────────┘
```

### Cards (Sharp Corners)

```
┌─────────────────────────────────────────────────────────────────────┐
│ COVERAGE                                              3 items       │
│─────────────────────────────────────────────────────────────────────│
│                                                                     │
│   67%              80%              50%                             │
│   Goals            Caps             Stories                         │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘

Properties:
• border border-gray-200
• NO rounded corners (sharp)
• shadow-none (minimal shadow)
• Header: border-b border-gray-100
• Padding: p-4
```

### Collapsible Folder Pattern

```
▼ GOALS                                                   3
│
├─ ┌─────────────────────────────────────────────────────┐
│  │ ✓  G-001  MUST  Reduce onboarding to <2 hours     │
│  │    Metric: Time to first project                   │
│  └─────────────────────────────────────────────────────┘
│
├─ ┌─────────────────────────────────────────────────────┐
│  │ ⚠  G-002  MUST  GDPR Compliance                   │
│  │    Metric: Audit pass rate                         │
│  └─────────────────────────────────────────────────────┘
│
└─ + Add goal...

Interaction:
• Chevron toggles expand/collapse
• Folder icon changes (closed → open)
• Indentation: pl-4 per level
• Left border on children: border-l border-gray-100
• Hover: bg-gray-50
```

### Status Indicators

```
DOT INDICATORS (Minimal)
● teal-500   Active/Complete
● gray-300   Draft
● yellow-500 Pending
● red-500    Gap/Error

ICON INDICATORS
✓ Check     Complete (teal-500)
○ Circle    Draft (gray-300)
● Filled    Active (teal-500 fill)
⏳ Clock    Pending (orange-500)
⚠ Alert    Gap/Error (red-500)
⚡ Zap      Proposed (blue-500)
```

### Badge Variants

```
ROLE BADGES
┌──────────────┐  ┌──────────────┐
│  PANELIST    │  │ STAKEHOLDER  │
│  bg-blue-100 │  │ bg-purple-100│
│text-blue-600 │  │text-purple-600│
└──────────────┘  └──────────────┘

PRIORITY BADGES
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│     MUST     │  │    SHOULD    │  │    COULD     │
│ bg-red-50    │  │ bg-orange-50 │  │ bg-gray-50   │
│ text-red-600 │  │text-orange-600│  │ text-gray-500│
│border-red-200│  │border-orange │  │border-gray-200│
└──────────────┘  └──────────────┘  └──────────────┘

STATUS BADGES
┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│    DRAFT     │  │    ACTIVE    │  │   COMPLETE   │  │     GAP      │
│ bg-gray-100  │  │ bg-teal-50   │  │ bg-green-50  │  │  bg-red-50   │
│text-gray-600 │  │ text-teal-600│  │text-green-600│  │ text-red-600 │
└──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘
```

### Progress Bar

```
┌──────────────────────────────────────────┐
│ ████████████░░░░░░░░░░░░░░░  2/3 goals   │
└──────────────────────────────────────────┘

• Track: bg-gray-200, h-0.5 or h-1
• Fill: bg-teal-500
• Label: text-[9px] text-gray-500 tabular-nums
```

### Traceability Chain Visual

```
┌────────────────┐     ┌────────────────┐     ┌────────────────┐
│ GOAL           │     │ CAPABILITY     │     │ STORY          │
│────────────────│ ──▶ │────────────────│ ──▶ │────────────────│
│ Reduce         │     │ CSV Import     │     │ Import from    │
│ onboarding     │     │                │     │ file           │
│                │     │                │     │                │
│ border-l-2     │     │ border-l-2     │     │ border-l-2     │
│ border-teal-500│     │ border-blue-500│     │ border-indigo  │
│ bg-teal-50     │     │ bg-blue-50     │     │ bg-indigo-50   │
└────────────────┘     └────────────────┘     └────────────────┘
```

---

## 5. Layout Structure

### Application Shell

```
┌────────────────────────────────────────────────────────────────────┐
│ ┌──────────┐ ┌──────────────────────────────────────────────────┐ │
│ │          │ │  HEADER BAR (h-12)                               │ │
│ │          │ │  • Section title                                 │ │
│ │  BLACK   │ │  • Progress bars                                 │ │
│ │ SIDEBAR  │ │  • Action buttons                                │ │
│ │  (w-64)  │ ├──────────────────────────────────────────────────┤ │
│ │          │ │                                                  │ │
│ │  • Logo  │ │  CONTENT AREA (bg-gray-50)                       │ │
│ │  • Nav   │ │                                                  │ │
│ │  • Tree  │ │  ┌──────────┐ ┌──────────┐ ┌──────────────────┐ │ │
│ │          │ │  │  Card 1  │ │  Card 2  │ │      Card 3      │ │ │
│ │          │ │  │          │ │          │ │                  │ │ │
│ │          │ │  └──────────┘ └──────────┘ └──────────────────┘ │ │
│ │          │ │                                                  │ │
│ │          │ │  ┌─────────────────────────────────────────────┐ │ │
│ │          │ │  │              Card 4 (wide)                  │ │ │
│ │          │ │  └─────────────────────────────────────────────┘ │ │
│ │          │ │                                                  │ │
│ └──────────┘ └──────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────┘
```

### Grid System

- Main content: `grid grid-cols-4 gap-4`
- Cards span: `col-span-1`, `col-span-2`, `col-span-3`
- Spacing: `p-6` for content area, `p-4` for cards

---

## 6. Interaction Patterns

### Transitions

```css
/* Standard transition for all interactive elements */
transition-colors duration-150

/* Smooth width transitions (sidebar collapse) */
transition-all duration-200
```

### Hover States

| Element | Hover Effect |
|---------|--------------|
| List items | `hover:bg-gray-50` |
| Buttons (ghost) | `hover:bg-gray-50 hover:text-black` |
| Cards | `hover:border-gray-300` |
| Sidebar items | `hover:bg-gray-800` (on black) |
| Icon buttons | `hover:text-black hover:bg-gray-50` |

### Ghost Reveals

Hidden actions appear on hover:
- Trace buttons (GitBranch icon)
- Add buttons (Plus icon)
- Action menus

```jsx
// Pattern
className="opacity-0 group-hover:opacity-100"
```

---

## 7. Responsive Considerations

### Sidebar Collapse

- Collapsed width: `w-12`
- Expanded width: `w-64`
- Toggle button at bottom
- Icons only in collapsed state

### Content Adaptation

- Cards reflow on smaller screens
- Horizontal scroll for traceability chain
- Modal/panel max-width: `max-w-md`

---

## 8. Accessibility

### Color Contrast

- All text meets WCAG AA standards
- White text on black sidebar: 21:1 ratio
- Gray-600 on white: 5.7:1 ratio (passes AA)

### Focus States

```css
focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2
```

### ARIA Patterns

- Collapsible folders use `aria-expanded`
- Modals use `role="dialog"` and `aria-modal="true"`
- Status indicators include `aria-label`

---

## 9. File Structure

```
ui/
├── SpecCraftUI.jsx        # Main application
├── DESIGN_SYSTEM.md       # This file
├── components/
│   ├── Typography.jsx     # SectionHeader, FolderLabel
│   ├── Badge.jsx          # Badge, CountBadge
│   ├── Button.jsx         # Button, IconButton
│   ├── Card.jsx           # Card container
│   ├── Progress.jsx       # ProgressBar
│   ├── Folder.jsx         # CollapsibleFolder
│   ├── ListItem.jsx       # ListItem
│   └── TracePanel.jsx     # Trace modal
└── tokens/
    └── colors.js          # Color constants
```
