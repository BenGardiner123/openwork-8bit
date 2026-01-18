# 🎮 OpenWork 8-Bit UI - Visual Guide

A quick visual reference for all UI components, colors, and styles.

## 🎨 Color Palette

### Primary Neon Colors

```
┌─────────────────────────┐
│ CYAN (#00ffff)          │  Primary content, active states
│ Glow: shadow-neon-cyan  │  
└─────────────────────────┘

┌─────────────────────────┐
│ MAGENTA (#ff00ff)       │  Secondary actions, modals
│ Glow: shadow-neon-magenta
└─────────────────────────┘

┌─────────────────────────┐
│ LIME (#00ff00)          │  Success, completion
│ Glow: shadow-neon-lime  │
└─────────────────────────┘

┌─────────────────────────┐
│ ORANGE (#ff8800)        │  Alerts, warnings
│ Glow: shadow-neon-magenta
└─────────────────────────┘
```

### Background & Text

```
Deep Blue (#0a0e27)     - Main background
Surface (#1a1f3a)       - Panel surfaces
Border (#3a4563)        - Borders

Text Bright (#ffffff)       - Headings
Text Primary (#e0e8ff)      - Body text
Text Secondary (#a0a8c8)    - Muted text
Text Muted (#707090)        - Very muted
```

## 🎮 Component Gallery

### RetroButton

```
┌──────────────────────┐
│  [PRIMARY BUTTON]    │  Cyan bg, crisp border, neon glow
└──────────────────────┘

┌──────────────────────┐
│  [SECONDARY BTN]     │  Magenta bg, crisp border
└──────────────────────┘

┌──────────────────────┐
│   [DANGER BTN]       │  Orange bg, alert style
└──────────────────────┘

┌──────────────────────┐
│  [SUCCESS BTN]       │  Lime bg, success style
└──────────────────────┘

Sizes: [S] [M] [L]
```

### RetroChatBubble

```
                    ┌─────────────────────┐
                    │ USER MESSAGE HERE   │ ← Magenta bg, right-aligned
                    └─────────────────────┘
                              14:32

┌─────────────────────────────────────┐
│ ASSISTANT RESPONSE HERE...          │ ← Cyan bg, left-aligned
│ Multiple lines of text              │
└─────────────────────────────────────┘
                14:32

     ┌──────────────────────────┐
     │ ✓ SYSTEM MESSAGE         │ ← Orange bg, centered
     └──────────────────────────┘
```

### RetroCard

```
╔═══════════════════════════╗
║ CARD TITLE (CYAN)         ║
╠═══════════════════════════╣
║                           ║
║  Content goes here        ║
║                           ║
╚═══════════════════════════╝
```

### RetroPanel

```
╭─────────────────────────────────────╮
│ PANEL TITLE (CYAN)                  │
├─────────────────────────────────────┤
│                                     │
│  Main content area                  │
│  With neon glow effect              │
│  And CRT scanlines overlay          │
│                                     │
╰─────────────────────────────────────╯
    (Neon glow effect visible around border)
```

### RetroStatusBar

```
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
  ● READY  │  ● AGENT  │  ● CONNECTED  │  ● CPU
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
    (Bottom of screen - Windows 95 style)
```

### RetroProgressBar

```
┌──────────────────────────────────┐
│ LOADING                      65%  │
├──────────────────────────────────┤
│ ███████████████░░░░░░░░░░░░░░░  │ ← Lime green fill
└──────────────────────────────────┘
```

### RetroAgentStatus

```
╔═══════════════════════════════╗
║ AGENT STATUS (MAGENTA)        ║
╠═══════════════════════════════╣
║ ◆ THINKING...                 ║
║ > CURRENT STEP: Analyzing... ║
╚═══════════════════════════════╝
    (Animated diamond: ◆ ◇ ◆ ◇)
```

### RetroTaskList

```
┌─ ☐ Task 1: Gather requirements ─┐
├─ ☑ Task 2: Design interface ────┤
├─ ☐ Task 3: Implement features ──┤
├─ ☑ Task 4: Test functionality ──┤
└─ ☐ Task 5: Deploy to prod ──────┘
  (Click to toggle completion)
```

### RetroTerminal

```
┌─────────────────────────────────┐
│ $ openwork execute task-123     │ ← Lime green text
│ Starting agent session...       │
│ Initializing environment        │
│ Loading models and tools        │
│ > Ready for instructions_       │ ← Blinking cursor
└─────────────────────────────────┘
```

### RetroToggle

```
Before:  [  ⚪  ]  Developer Mode
After:   [⚫  ]  Developer Mode
         (Toggle switch effect)
```

### RetroNotification

```
┌──────────────────────────────┐
│ INFO: Task complete!    [✕]  │ ← Cyan, info type
└──────────────────────────────┘
(Pops up with pixel bounce animation)

┌──────────────────────────────┐
│ ✓ SUCCESS: Saved! [✕]         │ ← Lime, success type
└──────────────────────────────┘

┌──────────────────────────────┐
│ ⚠ ERROR: Connection lost [✕]  │ ← Orange, error type
└──────────────────────────────┘
```

### RetroWindow

```
╔════════════════════════════════╗
║ DEV CONSOLE          [□] [✕]   │ ← Magenta title bar
╠════════════════════════════════╣
║                                ║
║  Window content here            ║
║                                ║
║  With title bar and controls   ║
║                                ║
╚════════════════════════════════╝
```

## 🎬 Animation Examples

### Scanlines Effect
```
████████████████  ↓ Scrolling animation
░░░░░░░░░░░░░░░░
████████████████
░░░░░░░░░░░░░░░░
████████████████  (5% opacity overlay on CRT)
```

### Glitch Effect
```
THINKING...     → TⱧINKINǴ...  → THINKING...
(Rapid displacement animation)
```

### Pulse Neon
```
● (bright) → ◐ (dim) → ● (bright)  (Status indicator pulsing)
```

### Pixel Bounce
```
     ▄
    ▀█▀
    █
   █
  █
 █   (Notification bounces up then down)
```

## 📐 Layout Examples

### Agent View (Desktop)
```
┌─────────────────────────────────────────────┐
│ Header: OPENWORK AGENT | DEV              │
├──────────────────────────┬──────────────────┤
│                          │                  │
│   Chat Messages          │  Tasks & Status  │
│   (flex-1)               │  (md:w-64)       │
│                          │                  │
│   Input Area             │  System Info     │
├──────────────────────────┴──────────────────┤
│ Status Bar: READY │ AGENT │ CONNECTED     │
└─────────────────────────────────────────────┘
```

### Agent View (Mobile)
```
┌──────────────────────┐
│ OPENWORK AGENT      │
├──────────────────────┤
│  Chat Messages       │
│                      │
│  Input Area          │
├──────────────────────┤
│ Tasks & Status       │
│                      │
│ System Info          │
├──────────────────────┤
│ Status Bar: READY    │
└──────────────────────┘
```

### Dashboard (Desktop)
```
┌────────────────────────────────────────────────┐
│ ◆ OPENWORK DASHBOARD ◆                        │
├────────────────────────────────────┬───────────┤
│ Welcome                           │ System    │
│ Stats                             │ Workspace │
│ Recent Sessions                   │ Commands  │
├────────────────────────────────────┴───────────┤
│ Status Bar                                     │
└────────────────────────────────────────────────┘
```

## 🎨 Text Styles

### Heading (Press Start 2P)
```
    ╔═══════════════════════╗
    ║ OPENWORK AGENT PANEL  ║  Font-size: ~14px
    ╚═══════════════════════╝
```

### Body (VT323)
```
This is body text using VT323 monospace font.
Renders crisp and pixel-perfect at standard sizes.
Perfect for the retro aesthetic.
```

### Highlights
```
Primary:   [CYAN TEXT]      - Important content
Secondary: [MAGENTA TEXT]   - Actions, modals
Muted:     [GRAY TEXT]      - Secondary info
Success:   [LIME TEXT]      - Completion, success
Alert:     [ORANGE TEXT]    - Warnings, errors
```

## 🎮 Responsive Breakpoints

### Mobile (default)
```
Full width, stacked layout
─────────────────────
│   Component       │
│   Component       │
│   Component       │
─────────────────────
```

### Tablet (md: breakpoint)
```
Two columns
─────────────────────────────
│  Component  │  Component  │
│  Component  │  Component  │
─────────────────────────────
```

### Desktop (lg: breakpoint)
```
Three columns with sidebar
──────────────────────────────────────
│ Sidebar │  Component  │ Component  │
│         │  Component  │ Component  │
──────────────────────────────────────
```

## 🔤 Typography Scale

```
Heading 1  (font-retro, 14px)    OPENWORK AGENT
Heading 2  (font-pixel, 12px)    Session Status
Body       (font-pixel, 10px)    Regular text content
Caption    (font-pixel, 8px)     Small labels
```

## 🎯 Touch Targets (Mobile)

```
Minimum 44x44 pixels for all interactive elements:

┌──────────────────┐
│   [BUTTON]       │  44px minimum
└──────────────────┘

Input fields: 44px height minimum
Toggle switches: 40x20px minimum
```

## 📊 Spacing & Padding

```
Extra large gap: 4 units (p-4, gap-4)
Large gap: 3 units (p-3, gap-3)
Medium gap: 2 units (p-2, gap-2)
Small gap: 1 unit (p-1, gap-1)
Extra small: 0.5 units (px-0.5)

Borders:
Large: 4px border-4
Medium: 2px border-2
Small: 1px border
```

## ✨ Visual Effects Summary

```
Neon Glow:  shadow-neon-cyan / shadow-neon-magenta / shadow-neon-lime
            (0 0 10px with color, inset glow)

Scanlines:  bg-scanlines opacity-10
            (CRT monitor effect)

Pixel Shadow: shadow-pixel-lg / shadow-pixel-sm
              (4px or 2px solid shadow)

Borders:    border-4 / border-2
            (Crisp pixel-perfect edges)
```

## 🎨 Complete Color Reference

| Name | Hex | Brightness | Usage |
|------|-----|-----------|-------|
| **Cyan** | #00ffff | Very High | Primary, active |
| **Magenta** | #ff00ff | Very High | Secondary, modals |
| **Lime** | #00ff00 | Very High | Success, complete |
| **Orange** | #ff8800 | High | Alerts, warnings |
| **White** | #e0e8ff | Bright | Text, bright elements |
| **Blue-Gray** | #a0a8c8 | Medium | Secondary text |
| **Dark Blue** | #0a0e27 | Low | Background |
| **Panel Blue** | #1a1f3a | Low-Medium | Surface layers |

## 📱 Device Sizing Guide

```
Phone:      320px - 640px  (Mobile stacked layout)
Tablet:     768px - 1024px (2-column layout)
Desktop:    1024px+        (3-column layout)

Safe area (mobile): 12px padding minimum
Viewport meta: width=device-width, initial-scale=1.0
```

---

**This visual guide serves as a quick reference for designers and developers working with the retro 8-bit UI theme.**

For detailed component documentation, see [pr/retro-8bit-ui.md](./pr/retro-8bit-ui.md).
For integration examples, see [pr/8bit-integration-guide.md](./pr/8bit-integration-guide.md).
