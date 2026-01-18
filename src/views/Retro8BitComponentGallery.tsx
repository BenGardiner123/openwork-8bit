/**
 * RETRO 8-BIT UI - COMPONENT GALLERY
 *
 * A comprehensive showcase of all retro components with live examples.
 * Perfect for designers, developers, and documenting the design system.
 */

import { createSignal, For, Show } from "solid-js";
import {
  RetroButton,
  RetroCard,
  RetroChatBubble,
  RetroPanel,
  RetroStatusBar,
  RetroProgressBar,
  RetroAgentStatus,
  RetroTaskList,
  RetroTerminal,
  RetroWindow,
  RetroToggle,
  RetroNotification,
} from "../components/Retro8BitUI";

const SectionTitle = (props: { title: string; description?: string }) => (
  <div class="mb-6">
    <h2 class="text-retro-cyan font-retro text-sm mb-1">{props.title}</h2>
    {props.description && (
      <p class="text-retro-text-secondary text-xs font-pixel">
        {props.description}
      </p>
    )}
    <div class="h-px bg-retro-cyan/30 mt-2" />
  </div>
);

const ComponentRow = (props: { children: any }) => (
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
    {props.children}
  </div>
);

const ComponentBox = (props: { label: string; children: any }) => (
  <div class="border-2 border-retro-magenta/50 p-4 bg-retro-surface/50">
    <div class="text-[10px] text-retro-magenta font-pixel mb-3">
      {props.label}
    </div>
    {props.children}
  </div>
);

export const Retro8BitComponentGallery = () => {
  const [toggleState, setToggleState] = createSignal(false);
  const [showWindow, setShowWindow] = createSignal(true);
  const [showNotification, setShowNotification] = createSignal(false);
  const [currentProgress, setCurrentProgress] = createSignal(0);
  const [currentThinking, setCurrentThinking] = createSignal(false);

  // Simulate progress
  createEffect(() => {
    const interval = setInterval(() => {
      setCurrentProgress((p) => (p + 10) % 110);
    }, 500);
    return () => clearInterval(interval);
  });

  // Toggle thinking effect
  createEffect(() => {
    const timeout = setTimeout(() => {
      setCurrentThinking((t) => !t);
    }, 3000);
    return () => clearTimeout(timeout);
  });

  return (
    <div class="min-h-screen bg-retro-bg text-retro-text-primary font-pixel p-6 overflow-y-auto">
      {/* Header */}
      <div class="mb-12">
        <h1 class="font-retro text-retro-cyan text-sm mb-2 tracking-widest">
          ◆ RETRO 8-BIT COMPONENT GALLERY ◆
        </h1>
        <p class="text-retro-text-secondary text-xs mb-4">
          Complete showcase of the OpenWork retro UI component library
        </p>
        <div class="h-px bg-retro-cyan" />
      </div>

      <div class="max-w-6xl mx-auto space-y-12">
        {/* Buttons Section */}
        <section>
          <SectionTitle
            title="BUTTONS"
            description="Various button styles and states"
          />
          <ComponentRow>
            <ComponentBox label="Primary">
              <RetroButton variant="primary">PRIMARY</RetroButton>
            </ComponentBox>
            <ComponentBox label="Secondary">
              <RetroButton variant="secondary">SECONDARY</RetroButton>
            </ComponentBox>
            <ComponentBox label="Danger">
              <RetroButton variant="danger">DANGER</RetroButton>
            </ComponentBox>
            <ComponentBox label="Success">
              <RetroButton variant="success">SUCCESS</RetroButton>
            </ComponentBox>
            <ComponentBox label="Small">
              <RetroButton variant="primary" size="sm">
                SMALL
              </RetroButton>
            </ComponentBox>
            <ComponentBox label="Large">
              <RetroButton variant="primary" size="lg">
                LARGE
              </RetroButton>
            </ComponentBox>
            <ComponentBox label="Disabled">
              <RetroButton variant="primary" disabled>
                DISABLED
              </RetroButton>
            </ComponentBox>
          </ComponentRow>
        </section>

        {/* Chat Bubbles Section */}
        <section>
          <SectionTitle
            title="CHAT BUBBLES"
            description="Message display with role-based styling"
          />
          <ComponentBox label="User Message">
            <RetroChatBubble
              role="user"
              content="Can you analyze this data and generate a report?"
              timestamp="14:32:15"
            />
          </ComponentBox>
          <ComponentBox label="Assistant Message">
            <RetroChatBubble
              role="assistant"
              content="I'll analyze the data and create a comprehensive report for you."
              timestamp="14:32:18"
            />
          </ComponentBox>
          <ComponentBox label="System Message">
            <RetroChatBubble
              role="system"
              content="✓ Tool execution completed successfully"
              timestamp="14:32:25"
            />
          </ComponentBox>
        </section>

        {/* Cards Section */}
        <section>
          <SectionTitle title="CARDS" description="Card containers with titles" />
          <ComponentRow>
            <RetroCard title="BASIC CARD">
              <p class="text-xs text-retro-text-secondary">
                This is a basic retro card with a cyan border and title.
              </p>
            </RetroCard>
            <RetroCard title="WITH CONTENT">
              <div class="space-y-2 text-[10px]">
                <div class="flex justify-between">
                  <span class="text-retro-text-muted">Status:</span>
                  <span class="text-retro-lime">ACTIVE</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-retro-text-muted">Progress:</span>
                  <span class="text-retro-orange">65%</span>
                </div>
              </div>
            </RetroCard>
          </ComponentRow>
        </section>

        {/* Panels Section */}
        <section>
          <SectionTitle
            title="PANELS"
            description="Main containers with glow and scanlines"
          />
          <div class="space-y-4">
            <RetroPanel title="CYAN PANEL" glowColor="cyan">
              <p class="text-xs text-retro-text-secondary">
                This panel has a cyan glow effect. Used for primary content areas.
              </p>
            </RetroPanel>
            <RetroPanel title="MAGENTA PANEL" glowColor="magenta">
              <p class="text-xs text-retro-text-secondary">
                Magenta glow for secondary or action areas.
              </p>
            </RetroPanel>
            <RetroPanel title="LIME PANEL" glowColor="lime">
              <p class="text-xs text-retro-text-secondary">
                Lime glow for success or completed states.
              </p>
            </RetroPanel>
          </div>
        </section>

        {/* Progress Bars Section */}
        <section>
          <SectionTitle
            title="PROGRESS BARS"
            description="Progress indicators with labels"
          />
          <div class="space-y-4">
            <RetroProgressBar progress={25} label="LOADING" showPercent />
            <RetroProgressBar progress={50} label="PROCESSING" showPercent />
            <RetroProgressBar progress={75} label="EXECUTING" showPercent />
            <RetroProgressBar progress={100} label="COMPLETE" showPercent />
            <RetroProgressBar
              progress={currentProgress()}
              label="ANIMATED"
              showPercent
            />
          </div>
        </section>

        {/* Agent Status Section */}
        <section>
          <SectionTitle
            title="AGENT STATUS"
            description="Agent state indicators"
          />
          <div class="space-y-4">
            <RetroAgentStatus thinking={false} executing={false} />
            <RetroAgentStatus
              thinking={true}
              currentStep="Analyzing requirements"
            />
            <RetroAgentStatus
              executing={true}
              currentStep="Executing task 2 of 4"
            />
          </div>
        </section>

        {/* Task Lists Section */}
        <section>
          <SectionTitle title="TASK LISTS" description="Interactive todo items" />
          <RetroPanel title="SAMPLE TASKS">
            <RetroTaskList
              items={[
                { id: "1", text: "Gather requirements", completed: true },
                { id: "2", text: "Design interface", completed: true },
                { id: "3", text: "Implement features", completed: false },
                { id: "4", text: "Test functionality", completed: false },
                { id: "5", text: "Deploy to production", completed: false },
              ]}
              onToggle={(id) => console.log("Toggled:", id)}
            />
          </RetroPanel>
        </section>

        {/* Terminal Section */}
        <section>
          <SectionTitle
            title="TERMINAL"
            description="Code/terminal output display"
          />
          <RetroTerminal
            lines={[
              "$ openwork execute task-123",
              "Starting agent session...",
              "Initializing environment",
              "Loading models and tools",
              "Ready for instructions",
              "Listening for prompts",
            ]}
            blinking
            promptPrefix="$ "
          />
        </section>

        {/* Toggles Section */}
        <section>
          <SectionTitle title="TOGGLES" description="Toggle switches" />
          <div class="space-y-4">
            <RetroToggle
              checked={toggleState()}
              onChange={setToggleState}
              label="Developer Mode"
            />
            <RetroToggle
              checked={true}
              onChange={() => {}}
              label="Notifications Enabled"
            />
            <RetroToggle
              checked={false}
              onChange={() => {}}
              label="Sound Effects"
            />
          </div>
        </section>

        {/* Windows Section */}
        <section>
          <SectionTitle
            title="WINDOWS"
            description="Window-like containers"
          />
          <Show when={showWindow()}>
            <RetroWindow
              title="SAMPLE WINDOW"
              onClose={() => setShowWindow(false)}
              maximizable
            >
              <div class="space-y-3 text-xs text-retro-text-secondary">
                <p>This is a retro window with a magenta title bar.</p>
                <p>It features:</p>
                <ul class="list-disc list-inside space-y-1 ml-2">
                  <li>Close button</li>
                  <li>Maximize button</li>
                  <li>Pixel-perfect borders</li>
                </ul>
              </div>
            </RetroWindow>
          </Show>
          <Show when={!showWindow()}>
            <RetroButton
              variant="secondary"
              onClick={() => setShowWindow(true)}
            >
              OPEN WINDOW
            </RetroButton>
          </Show>
        </section>

        {/* Status Bar Section */}
        <section>
          <SectionTitle
            title="STATUS BAR"
            description="Bottom taskbar-style status"
          />
          <div class="bg-retro-bg border-4 border-retro-magenta p-4">
            <div class="mb-4 text-[10px] text-retro-text-secondary">
              Example status bar (appears at bottom of screen):
            </div>
            <RetroStatusBar
              items={[
                { label: "READY", status: "idle" },
                { label: "AGENT", status: "idle" },
                { label: "CONNECTED", status: "active" },
                { label: "CPU", status: "idle" },
              ]}
            />
          </div>
        </section>

        {/* Notifications Section */}
        <section>
          <SectionTitle
            title="NOTIFICATIONS"
            description="Toast-style notifications"
          />
          <div class="space-y-3">
            <RetroNotification message="Info notification" type="info" />
            <RetroNotification
              message="Success: Task completed!"
              type="success"
            />
            <RetroNotification message="Error: Connection failed" type="error" />
            <RetroNotification
              message="Warning: High memory usage"
              type="warning"
            />
            <button
              onClick={() => setShowNotification(!showNotification())}
              class="border border-retro-cyan px-2 py-1 text-xs hover:bg-retro-cyan/20"
            >
              TOGGLE DEMO NOTIFICATION
            </button>
          </div>
          <Show when={showNotification()}>
            <div class="mt-4">
              <RetroNotification
                message="This is a demo notification"
                type="success"
                onClose={() => setShowNotification(false)}
              />
            </div>
          </Show>
        </section>

        {/* Color Palette Section */}
        <section>
          <SectionTitle
            title="COLOR PALETTE"
            description="Complete retro color scheme"
          />
          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {[
              { name: "BG", color: "bg-retro-bg", text: "#0a0e27" },
              { name: "SURFACE", color: "bg-retro-surface", text: "#1a1f3a" },
              { name: "CYAN", color: "bg-retro-cyan", text: "#00ffff" },
              { name: "MAGENTA", color: "bg-retro-magenta", text: "#ff00ff" },
              { name: "LIME", color: "bg-retro-lime", text: "#00ff00" },
              { name: "ORANGE", color: "bg-retro-orange", text: "#ff8800" },
              { name: "YELLOW", color: "bg-retro-yellow", text: "#ffff00" },
              { name: "PURPLE", color: "bg-retro-purple", text: "#8800ff" },
            ].map((col) => (
              <div class="border-2 border-retro-cyan p-2">
                <div class={`${col.color} h-12 mb-2 border border-retro-text-muted`} />
                <div class="text-[9px] font-bold text-retro-cyan">{col.name}</div>
                <div class="text-[8px] text-retro-text-muted font-mono">
                  {col.text}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <section class="mt-12 pt-6 border-t-2 border-retro-cyan">
          <p class="text-[10px] text-retro-text-muted text-center mb-2">
            ◆ RETRO 8-BIT UI COMPONENT GALLERY ◆
          </p>
          <p class="text-[10px] text-retro-text-muted text-center">
            For more information, see pr/retro-8bit-ui.md
          </p>
        </section>
      </div>
    </div>
  );
};

import { createEffect } from "solid-js";

export default Retro8BitComponentGallery;
