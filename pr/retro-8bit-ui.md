# Retro 8-bit UI Theme for OpenWork Agent Interactions

## Overview

This PRD describes the implementation of a premium 8-bit retro cyberpunk aesthetic for the OpenWork agent interaction interface. The design brings nostalgic arcade energy to agent task execution while maintaining full functionality and accessibility.

**Vision**: Users should feel like they're controlling a powerful AI agent from a retro-futuristic command center.

## Visual Design Principles

### Color Palette

- **Background**: Deep space blue (`#0a0e27`)
- **Surface**: Darker panels (`#1a1f3a`)
- **Primary Accent**: Neon cyan (`#00ffff`)
- **Secondary Accent**: Magenta (`#ff00ff`)
- **Tertiary Accent**: Lime green (`#00ff00`)
- **Alert Color**: Orange (`#ff8800`)
- **Text Primary**: Bright white (`#e0e8ff`)
- **Text Secondary**: Muted blue (`#a0a8c8`)

### Typography

- **Headings**: Press Start 2P (authentic 8-bit font)
- **Body**: VT323 (monospace retro terminal font)
- **Button/UI**: Pixel-perfect rendering at standard sizes

### Effects

1. **Neon Glow**: Box shadows with color-matched transparency
2. **Scanlines**: CRT-style scanline overlay (5% opacity)
3. **Pixel Border**: 2-4px crisp borders, no anti-aliasing
4. **Animations**:
   - Pulse glow: Status indicators
   - Glitch effect: Thinking state
   - Pixel bounce: Notifications
   - Flicker: Error states

## Component Library

### Retro Components (`src/components/Retro8BitUI.tsx`)

#### `RetroButton`
Pixel-perfect button with multiple variants
- **Variants**: primary (cyan), secondary (magenta), danger, success
- **Sizes**: sm, md, lg
- **Features**: Neon glow, active press effect, disabled state
```tsx
<RetroButton variant="primary" size="md" onClick={handleClick}>
  EXECUTE TASK
</RetroButton>
```

#### `RetroCard`
Container with cyan border and title support
```tsx
<RetroCard title="STATUS">
  <div>Content here</div>
</RetroCard>
```

#### `RetroChatBubble`
Message display with role-based styling
- **Roles**: user (magenta), assistant (cyan), system (orange)
- **Features**: Timestamp, max-width constraint
```tsx
<RetroChatBubble role="assistant" content="Task complete" />
```

#### `RetroPanel`
Main container with glow and CRT scanlines
- **Glows**: cyan, magenta, lime, orange
- **Features**: Title header, scanline overlay
```tsx
<RetroPanel title="AGENT STATUS" glowColor="cyan">
  {children}
</RetroPanel>
```

#### `RetroStatusBar`
Windows 95-style taskbar at bottom
```tsx
<RetroStatusBar
  items={[
    { label: "READY", status: "idle" },
    { label: "AGENT", status: "active" },
  ]}
/>
```

#### `RetroProgressBar`
Lime-colored progress indicator with label and percentage
```tsx
<RetroProgressBar progress={65} label="PROCESSING" showPercent />
```

#### `RetroAgentStatus`
Dedicated panel for agent state (thinking/executing)
```tsx
<RetroAgentStatus
  thinking={true}
  currentStep="Analyzing requirements"
/>
```

#### `RetroTaskList`
Interactive todo list with completion state
```tsx
<RetroTaskList items={tasks} onToggle={(id) => handleToggle(id)} />
```

#### `RetroTerminal`
Code/terminal output display with optional blinking cursor
```tsx
<RetroTerminal lines={logs} blinking promptPrefix="> " />
```

#### `RetroToggle`
Pixel-style toggle switch
```tsx
<RetroToggle checked={isDev} onChange={setIsDev} label="DEV MODE" />
```

#### `RetroNotification`
Toast notification with type variants
```tsx
<RetroNotification message="Task complete" type="success" />
```

#### `RetroWindow`
Resizable window-like container (macOS/Windows 95 style)
```tsx
<RetroWindow title="DEV CONSOLE" onClose={handleClose}>
  {children}
</RetroWindow>
```

## Views

### Retro8BitAgentView (`src/views/Retro8BitAgentView.tsx`)

Main interface for agent interaction. Features:

**Layout**:
- Left: Message feed (flex-1)
- Right: Tasks & system info (md:w-64)

**Components**:
- Chat message area with scrollable history
- Agent status with thinking/executing states
- Progress bar for long-running tasks
- Input textarea with send button
- Right sidebar with:
  - Task list with completion tracking
  - System stats (CPU, memory simulation)
  - Developer console (toggleable)

**State Management**:
- `messages`: Array of message objects
- `tasks`: Todo items with completion
- `isThinking`: Boolean for agent thinking state
- `isExecuting`: Boolean for agent execution state
- `currentStep`: String describing current operation
- `progressPercent`: 0-100 progress value

```tsx
<Retro8BitAgentView
  sessionTitle="Analyze Market Data"
  messages={messages}
  tasks={tasks}
  onSendMessage={handleSendMessage}
  isThinking={isThinking}
  isExecuting={isExecuting}
  currentStep="Step 2 of 4"
  progressPercent={progress}
  showDevTools={showDev}
  onToggleDevTools={toggleDev}
/>
```

### Retro8BitDashboard (`src/views/Retro8BitDashboard.tsx`)

Dashboard/launcher view. Features:

**Layout**:
- Left: Welcome, stats, recent sessions
- Right: System status, workspace picker, commands

**Components**:
- Welcome panel with active workspace info
- Quick stats grid (sessions, workspaces)
- Recent sessions list with status badges
- System status panel with connection status
- Workspace picker modal
- Quick command shortcuts

```tsx
<Retro8BitDashboard
  workspaces={workspaces}
  recentSessions={sessions}
  activeWorkspaceId={activeId}
  connectedStatus={true}
  onNewSession={handleNew}
  onSelectSession={handleSelect}
/>
```

## Animation Library

Added to Tailwind config with keyframes:

- `animate-scanlines`: CRT scanline effect
- `animate-glitch`: Error/thinking glitch
- `animate-flicker`: LED flicker
- `animate-pulse-neon`: Neon glow pulse
- `animate-pixel-bounce`: Notification bounce
- `animate-rotate-pixel`: Spinning indicator

## Tailwind Extensions

Updated `tailwind.config.ts` with:

**Colors**:
- Full `retro` color group
- Neon variants with proper contrast
- Text color hierarchy

**Box Shadows**:
- `shadow-neon-*`: Glow effects by color
- `shadow-pixel-*`: Crisp pixel shadows

**Fonts**:
- `font-retro`: Press Start 2P
- `font-pixel`: VT323

**Animations**: All listed above

**Background Images**:
- `bg-scanlines`: CRT effect pattern

## Integration Guide

### 1. Basic Setup

Import components in your view:
```tsx
import {
  RetroPanel,
  RetroChatBubble,
  RetroButton,
  RetroStatusBar,
} from "../components/Retro8BitUI";
```

### 2. Theming

The entire theme is CSS-based. No runtime configuration needed. Customize in `tailwind.config.ts`:

```ts
colors: {
  retro: {
    bg: "#0a0e27",
    // ... adjust as needed
  }
}
```

### 3. Responsive Design

All components are mobile-first with Tailwind breakpoints:
- Mobile (base)
- Tablet (md:)
- Desktop (lg:)

Example responsive layout:
```tsx
<div class="flex flex-col md:flex-row gap-4">
  <div class="flex-1"> {/* Main content */} </div>
  <div class="w-full md:w-64"> {/* Sidebar */} </div>
</div>
```

### 4. Accessibility

- All buttons have disabled state
- Toggle switches use semantic `<input type="checkbox">`
- ARIA labels can be added to components
- Color contrast meets WCAG AA standards
- Font sizes scale with content

### 5. Performance

- CSS animations use GPU acceleration
- Scanlines use CSS background pattern (no image)
- No heavy JavaScript animations
- Optimize with `will-change` for frequently animated elements

## Demo

Run the demo to see all components:
```tsx
import Retro8BitDemo from "./views/Retro8BitDemo";

export default Retro8BitDemo;
```

The demo includes:
- Dashboard with sample workspaces/sessions
- Agent view with simulated task execution
- Full message history
- Task completion workflow
- Animated progress

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires CSS Grid, Flexbox, CSS Variables
- Falls back gracefully on older browsers
- Mobile touch-friendly

## Future Enhancements

1. **Sound effects**: Optional retro beeps/boops
2. **3D scanlines**: WebGL-based CRT effect
3. **Custom themes**: User-selectable color schemes
4. **Keyboard shortcuts**: F1-F12 for common tasks
5. **Multiplayer mode**: Shared agent sessions
6. **Plugin API**: Third-party component library

## Files

- `src/components/Retro8BitUI.tsx` - Component library
- `src/views/Retro8BitAgentView.tsx` - Main agent interface
- `src/views/Retro8BitDashboard.tsx` - Dashboard/launcher
- `src/views/Retro8BitDemo.tsx` - Interactive demo
- `tailwind.config.ts` - Theme configuration
- `index.html` - Font imports

## Design References

This aesthetic draws inspiration from:
- Arcade cabinets of the 1980s
- Retro CRT monitors
- DOS terminal interfaces
- Cyberpunk aesthetic
- Windows 95/98 UI language
- Modern neon design trends

The result is a premium, professional interface that's fun to use while maintaining full accessibility and functionality.
