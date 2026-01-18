# 🚀 Retro 8-Bit UI - Quick Start Guide

## 5-Minute Setup

### 1. View the Demo
```bash
# In your App.tsx or main entry point
import Retro8BitDemo from "./views/Retro8BitDemo";
export default Retro8BitDemo;
```

Visit the app and see everything in action! 🎮

### 2. View All Components
```bash
import Retro8BitComponentGallery from "./views/Retro8BitComponentGallery";
export default Retro8BitComponentGallery;
```

Perfect reference for all 12 components with examples.

### 3. Use in Your App

**Replace SessionView:**
```tsx
import Retro8BitAgentView from "./views/Retro8BitAgentView";

<Retro8BitAgentView
  sessionTitle="My Task"
  messages={messages()}
  tasks={todos()}
  onSendMessage={(msg) => handleSend(msg)}
  isThinking={busy()}
  progressPercent={progress()}
/>
```

**Replace DashboardView:**
```tsx
import Retro8BitDashboard from "./views/Retro8BitDashboard";

<Retro8BitDashboard
  workspaces={workspaces()}
  recentSessions={sessions()}
  onNewSession={createSession}
  connectedStatus={isConnected()}
/>
```

## Component Quick Reference

### Most Used Components

**Button**
```tsx
<RetroButton variant="primary" onClick={handleClick}>
  EXECUTE
</RetroButton>
```

**Message Bubble**
```tsx
<RetroChatBubble role="assistant" content="Hello!" timestamp="14:30" />
```

**Panel Container**
```tsx
<RetroPanel title="STATUS" glowColor="cyan">
  Content here
</RetroPanel>
```

**Progress**
```tsx
<RetroProgressBar progress={65} label="LOADING" showPercent />
```

**Task List**
```tsx
<RetroTaskList items={tasks} onToggle={(id) => toggleTask(id)} />
```

## Colors Reference

```tsx
// In JSX
className="text-retro-cyan bg-retro-magenta border-retro-lime"

// In Tailwind config
colors: {
  retro: {
    bg: "#0a0e27",           // Background
    surface: "#1a1f3a",      // Panel surface
    magenta: "#ff00ff",      // Bright pink
    cyan: "#00ffff",         // Bright blue
    lime: "#00ff00",         // Bright green
    orange: "#ff8800",       // Alert color
  }
}
```

## Animations Reference

```tsx
// Built-in animations
animate-scanlines        // CRT scanlines
animate-glitch          // Error/thinking effect
animate-flicker         // LED flicker
animate-pulse-neon      // Glowing effect
animate-pixel-bounce    // Notification bounce
animate-rotate-pixel    // Spinning indicator

// Usage
<div class="animate-pulse-neon">Loading...</div>
```

## State Helpers

### Is Agent Thinking?
```tsx
const isThinking = createMemo(() => {
  const lastMsg = messages().at(-1);
  return lastMsg?.role === 'assistant' && 
         !messages().some(m => m.parts?.some(p => p.type === 'tool'));
});
```

### Current Step (Tool Name)
```tsx
const currentStep = createMemo(() => {
  const msgs = messages();
  for (let i = msgs.length - 1; i >= 0; i--) {
    const tool = msgs[i].parts?.find(p => p.type === 'tool');
    if (tool?.tool) return tool.tool;
  }
  return '';
});
```

### Progress Percent
```tsx
const progressPercent = createMemo(() => {
  const allTools = messages().flatMap(m => m.parts || [])
    .filter(p => p.type === 'tool');
  const completed = allTools.filter(t => t.state?.status === 'completed').length;
  return allTools.length > 0 ? (completed / allTools.length) * 100 : 0;
});
```

## Common Patterns

### Message Conversion
```tsx
// Old format -> New format
const displayMessages = createMemo(() =>
  messages().map(msg => ({
    id: msg.info?.id,
    role: msg.info?.role,
    content: msg.parts?.[0]?.text || '',
    timestamp: new Date(msg.info?.time?.created).toLocaleTimeString(),
  }))
);
```

### Task Conversion
```tsx
const displayTasks = createMemo(() =>
  todos().map(todo => ({
    id: todo.id,
    text: todo.content,
    completed: todo.status === 'completed',
  }))
);
```

### Workspace Conversion
```tsx
const displayWorkspaces = createMemo(() =>
  workspaces.map(w => ({
    id: w.id,
    name: w.name,
    path: w.path,
  }))
);
```

## Theming

### Change Colors

Edit `tailwind.config.ts`:

```ts
colors: {
  retro: {
    bg: "#0a0e27",         // Change these
    magenta: "#ff00ff",
    cyan: "#00ffff",
    // ... etc
  }
}
```

### Change Fonts

Edit `tailwind.config.ts`:

```ts
fontFamily: {
  retro: ["'Your Heading Font'", "fallback"],
  pixel: ["'Your Mono Font'", "monospace"],
}
```

Also update `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet" />
```

### Adjust Scanlines

Use opacity:
```tsx
<div class="bg-scanlines opacity-10" />  // Subtle (default)
<div class="bg-scanlines opacity-20" />  // Heavy
<div class="bg-scanlines opacity-5" />   // Very subtle
```

## Mobile Responsive

Components automatically adapt:

```tsx
// Mobile (default): Stacked
// Tablet (md:): 2-column
// Desktop (lg:): 3-column

<div class="flex flex-col md:flex-row gap-4">
  <div class="flex-1">Main</div>
  <div class="w-full md:w-64">Sidebar</div>
</div>
```

## Debugging

### Enable Dev Console
```tsx
<Retro8BitAgentView
  showDevTools={true}
  onToggleDevTools={() => {}}
  // ... other props
/>
```

Shows:
- System status
- Message count
- Agent state
- Useful terminal output

### Log Component Props
```tsx
createEffect(() => {
  console.log('Messages:', messages());
  console.log('Tasks:', tasks());
  console.log('Is thinking:', isThinking());
});
```

## Performance Tips

1. **Memoize expensive calculations**
```tsx
const currentStep = createMemo(() => calculateStep(messages()));
```

2. **Limit visible message history**
```tsx
const visibleMessages = createMemo(() => 
  messages().slice(-50) // Show last 50
);
```

3. **Use Solid's reactivity correctly**
```tsx
// ✅ Good: Changes propagate automatically
const [count, setCount] = createSignal(0);

// ❌ Bad: Unnecessary re-renders
const count = () => messages().length; // Returns number, not signal
```

## Accessibility Quick Tips

- ✅ All buttons are keyboard navigable
- ✅ All inputs support tabbing
- ✅ Color contrast is WCAG AA compliant
- ✅ Add aria-labels for custom elements
- ✅ Semantic HTML (use button, not div)

Example:
```tsx
<RetroButton aria-label="Send message">
  SEND
</RetroButton>
```

## Files You'll Need

- `src/components/Retro8BitUI.tsx` - Component library
- `src/views/Retro8BitAgentView.tsx` - Agent interface
- `src/views/Retro8BitDashboard.tsx` - Dashboard
- `tailwind.config.ts` - Already updated
- `index.html` - Already updated

## Documentation Links

- **Full Reference**: `pr/retro-8bit-ui.md`
- **Integration Guide**: `pr/8bit-integration-guide.md`
- **README**: `RETRO_8BIT_README.md`
- **Summary**: `8BIT_UI_SUMMARY.md`

## Troubleshooting

**Fonts not showing?**
- Check Google Fonts link in `index.html`
- Clear browser cache
- Check network tab in DevTools

**Colors wrong?**
- Verify `tailwind.config.ts` has retro colors
- Run `npm run build` to rebuild CSS
- Clear `.next` or `dist` folder

**Animations stuttering?**
- Reduce scanline opacity
- Disable other CSS animations
- Profile with Chrome DevTools

**Mobile layout broken?**
- Test on real device (not just DevTools)
- Check responsive breakpoints (md:, lg:)
- Ensure touch targets are 44px+

## Common Gotchas

1. **Forgot to import Google Fonts?**
   - Add to `<head>` in `index.html`

2. **Components not styled?**
   - Check Tailwind config includes retro colors
   - Make sure CSS file is imported

3. **Props not working?**
   - Check component prop names exactly
   - Verify types match (string, number, etc.)

4. **State not updating?**
   - Use `createSignal` for reactive state
   - Use `createMemo` for derived values
   - Ensure you're calling setters with new values

## Next Steps

1. ✅ Run the demo
2. ✅ View the gallery
3. ✅ Integrate one view
4. ✅ Customize colors
5. ✅ Deploy!

## Quick Command Reference

```bash
# View demo
import Retro8BitDemo from "./views/Retro8BitDemo";

# View gallery
import Retro8BitComponentGallery from "./views/Retro8BitComponentGallery";

# Use agent view
<Retro8BitAgentView {...props} />

# Use dashboard
<Retro8BitDashboard {...props} />

# Import individual components
import { RetroButton, RetroPanel, ... } from "./components/Retro8BitUI";
```

## Community

- Questions? Check the documentation
- Found a bug? File an issue
- Want to contribute? PR welcome!
- Have ideas? Open a discussion

---

**That's it! You're ready to build with retro vibes.** 🎮

> Press ▶ to start your adventure
