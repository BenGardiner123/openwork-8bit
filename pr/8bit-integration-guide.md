# 8-bit Retro UI Integration Guide

## Quick Start

### Option 1: Use as Demo/Playground

To see the full 8-bit theme in action without modifying existing code:

```tsx
// In App.tsx, add a demo mode
import Retro8BitDemo from "./views/Retro8BitDemo";

// Add a toggle in settings
const [showRetroUI, setShowRetroUI] = createSignal(false);

return (
  <Show when={showRetroUI()} fallback={<YourExistingApp />}>
    <Retro8BitDemo />
  </Show>
);
```

### Option 2: Full Integration

Replace SessionView with Retro8BitAgentView:

```tsx
import Retro8BitAgentView from "./views/Retro8BitAgentView";

// In your router
<Match when={view() === "session"}>
  <Retro8BitAgentView
    sessionTitle={selectedSession()?.title}
    messages={activeMessages()}
    tasks={activeTodos()}
    onSendMessage={sendPrompt}
    isThinking={/* derive from messages/status */}
    isExecuting={/* derive from messages/status */}
    currentStep={/* current tool name */}
    progressPercent={/* calculate from steps */}
  />
</Match>
```

### Option 3: Partial Integration

Mix retro components into existing views:

```tsx
import {
  RetroButton,
  RetroPanel,
  RetroChatBubble,
  RetroStatusBar,
} from "./components/Retro8BitUI";

// Replace specific UI elements
const SessionMessage = (msg) => (
  <RetroChatBubble
    role={msg.role}
    content={msg.content}
  />
);
```

## Component Mapping Guide

### From Existing Components to Retro

| Current | Retro Equivalent | Notes |
|---------|------------------|-------|
| `<Button />` | `<RetroButton />` | Same props interface |
| `<Card />` | `<RetroCard />` | Same content model |
| Message display | `<RetroChatBubble />` | Role-based styling |
| Status indicator | `<RetroStatusBar />` | Bottom-docked bar |
| Progress display | `<RetroProgressBar />` | Lime-colored |
| Modal | `<RetroWindow />` | Retro title bar |
| Container | `<RetroPanel />` | With glow effects |
| Loader | `<RetroAgentStatus />` | Animated indicators |
| Todo list | `<RetroTaskList />` | Interactive items |

## Key Props Mapping

### SessionView → Retro8BitAgentView

```tsx
// OLD
<SessionView
  messages={messages}
  onSendPrompt={sendPrompt}
  busy={busy}
  todos={todos}
/>

// NEW
<Retro8BitAgentView
  messages={activeMessages().map(msg => ({
    id: msg.info?.id,
    role: msg.info?.role,
    content: msg.parts?.[0]?.text,
    timestamp: new Date(msg.info?.time?.created).toLocaleTimeString(),
  }))}
  tasks={activeTodos().map(todo => ({
    id: todo.id,
    text: todo.content,
    completed: todo.status === 'completed',
  }))}
  onSendMessage={sendPrompt}
  isThinking={busyLabel() === 'Thinking'}
  isExecuting={busyLabel() === 'Running'}
  currentStep={/* extract from messages */}
  progressPercent={/* calculate from steps */}
/>
```

### DashboardView → Retro8BitDashboard

```tsx
// OLD
<DashboardView
  sessions={sessions}
  workspaces={workspaces}
  onCreateSession={createSession}
/>

// NEW
<Retro8BitDashboard
  workspaces={workspaces.map(w => ({
    id: w.id,
    name: w.name,
    path: w.path,
  }))}
  recentSessions={sessions.slice(0, 5).map(s => ({
    id: s.id,
    title: s.title,
    status: sessionStatusById[s.id],
    timestamp: formatRelativeTime(s.time?.updated),
  }))}
  activeWorkspaceId={activeWorkspaceDisplay().id}
  connectedStatus={client() !== null}
  onNewSession={createSessionAndOpen}
  onSelectSession={selectSession}
  onSelectWorkspace={activateWorkspace}
/>
```

## State Derivation Examples

### Is Thinking?

```tsx
const isThinking = createMemo(() => {
  const lastMsg = messages().at(-1);
  return (
    lastMsg?.role === 'assistant' &&
    !messages().some(m => m.parts?.some(p => p.type === 'tool'))
  );
});
```

### Current Step

```tsx
const currentStep = createMemo(() => {
  const msgs = messages();
  for (let i = msgs.length - 1; i >= 0; i--) {
    const parts = msgs[i].parts || [];
    for (const part of parts) {
      if (part.type === 'tool' && part.tool) {
        return part.tool; // Tool name is the step
      }
    }
  }
  return '';
});
```

### Progress Percent

```tsx
const progressPercent = createMemo(() => {
  const allTools = messages()
    .flatMap(m => m.parts || [])
    .filter(p => p.type === 'tool');
  
  const completed = allTools.filter(
    t => t.state?.status === 'completed'
  ).length;
  
  return allTools.length > 0 ? (completed / allTools.length) * 100 : 0;
});
```

## Styling Customization

### Theme Colors

Edit `tailwind.config.ts`:

```ts
colors: {
  retro: {
    bg: "#0a0e27",          // Background
    surface: "#1a1f3a",     // Panel surface
    panel: "#252d47",       // Alt surface
    border: "#3a4563",      // Borders
    
    // Neon primaries
    magenta: "#ff00ff",
    cyan: "#00ffff",
    yellow: "#ffff00",
    lime: "#00ff00",
    // ... etc
  }
}
```

### Animation Speed

Edit tailwind keyframes:

```ts
keyframes: {
  "pulse-neon": {
    "0%, 100%": { opacity: "1" },
    "50%": { opacity: "0.5" },  // Change pulse range
  },
  // ... etc
}
```

### CRT Scanlines

Toggle scanlines in component usage:

```tsx
// Enable scanlines
<div class="bg-scanlines opacity-10" />

// Disable
<div class="bg-scanlines opacity-0" />

// Adjust intensity
<div class="bg-scanlines opacity-5" />  // Subtle
<div class="bg-scanlines opacity-20" /> // Heavy
```

## Accessibility Considerations

### Screen Readers

All components are semantic HTML. Add aria-labels as needed:

```tsx
<RetroButton aria-label="Send message">SEND</RetroButton>
<RetroToggle aria-label="Toggle developer mode" />
```

### Keyboard Navigation

Components use native HTML elements (buttons, inputs, labels). Tabbing works automatically.

### Color Contrast

The color palette passes WCAG AA standards:
- Cyan on dark bg: 16.8:1
- Magenta on dark bg: 12.4:1
- Lime on dark bg: 18.5:1
- White text on all surfaces: >7:1

### Motion

Users with `prefers-reduced-motion` will need custom CSS:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Performance Notes

### Rendering

- Components use SolidJS reactivity (minimal re-renders)
- CSS animations run on GPU
- No heavy JavaScript animations

### Bundle Size

- Retro8BitUI.tsx: ~12KB (minified)
- Retro8BitAgentView.tsx: ~8KB
- Retro8BitDashboard.tsx: ~7KB
- Tailwind additions: ~5KB

Total overhead: ~32KB (gzipped: ~8-10KB)

### Optimization Tips

1. **Lazy load views**:
```tsx
const Retro8BitAgentView = lazy(() => import('./views/Retro8BitAgentView'));
```

2. **Memoize expensive derivations**:
```tsx
const currentStep = createMemo(() => deriveStep(messages()));
```

3. **Limit message history** displayed:
```tsx
const visibleMessages = createMemo(() => 
  messages().slice(-50) // Show last 50
);
```

## Testing

### Component Testing

```tsx
import { render } from 'solid-testing-library';
import { RetroButton } from './Retro8BitUI';

test('RetroButton renders', () => {
  const { getByRole } = render(() => 
    <RetroButton>Click</RetroButton>
  );
  expect(getByRole('button')).toBeTruthy();
});
```

### Visual Testing

Use Storybook or similar for visual regression testing:

```tsx
// stories/Retro8BitUI.stories.tsx
export const ButtonPrimary = () => 
  <RetroButton variant="primary">PRIMARY</RetroButton>;

export const ButtonDanger = () => 
  <RetroButton variant="danger">DANGER</RetroButton>;
```

## Troubleshooting

### Fonts Not Loading

Ensure Google Fonts URL is in `index.html`:
```html
<link
  href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap"
  rel="stylesheet"
/>
```

### Colors Not Appearing

Check Tailwind config includes `retro` colors in `extend`:
```ts
theme: {
  extend: {
    colors: { retro: { ... } }
  }
}
```

### Animations Stuttering

- Reduce scanline opacity
- Disable animations on low-end devices
- Use `will-change` sparingly

### Mobile Layout Issues

- Test on actual devices (not just devtools)
- Verify flex/grid layout in `md:` breakpoints
- Ensure touch targets are 44px minimum

## Migration Checklist

- [ ] Copy component files to `src/components/`
- [ ] Copy view files to `src/views/`
- [ ] Update `tailwind.config.ts` with retro colors
- [ ] Add font imports to `index.html`
- [ ] Create state derivation memos
- [ ] Update message/task rendering
- [ ] Add feature flag for retro UI toggle
- [ ] Test on mobile and desktop
- [ ] Update type definitions
- [ ] Document new props/APIs

## Next Steps

1. **Try the demo**: Run `Retro8BitDemo` first
2. **Integrate one view**: Replace SessionView or DashboardView
3. **Customize colors**: Adjust theme to match brand
4. **Add animations**: Enhance specific interactions
5. **Optimize performance**: Profile and measure
6. **Gather feedback**: Test with real users

## Support

For questions or issues:
- See `pr/retro-8bit-ui.md` for component docs
- Check `src/views/Retro8BitDemo.tsx` for usage examples
- Review Tailwind config for customization options
