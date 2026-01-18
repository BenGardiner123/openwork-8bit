import { createSignal, createMemo, For, Show, JSX } from "solid-js";
import {
  RetroPanel,
  RetroChatBubble,
  RetroButton,
  RetroCard,
  RetroStatusBar,
  RetroProgressBar,
  RetroAgentStatus,
  RetroTaskList,
  RetroTerminal,
  RetroWindow,
  RetroToggle,
  RetroNotification,
} from "../components/Retro8BitUI";

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp?: string;
}

interface Task {
  id: string;
  text: string;
  completed?: boolean;
}

export const Retro8BitAgentView = (props: {
  sessionTitle?: string;
  messages?: Message[];
  tasks?: Task[];
  onSendMessage?: (message: string) => void;
  isThinking?: boolean;
  isExecuting?: boolean;
  currentStep?: string;
  showDevTools?: boolean;
  onToggleDevTools?: () => void;
  progressPercent?: number;
}) => {
  const [input, setInput] = createSignal("");
  const [notification, setNotification] = createSignal<{
    message: string;
    type: "info" | "success" | "error" | "warning";
  } | null>(null);

  const messages = () => props.messages ?? [];
  const tasks = () => props.tasks ?? [];

  const handleSendMessage = () => {
    const msg = input().trim();
    if (!msg) return;

    props.onSendMessage?.(msg);
    setInput("");
    setNotification({
      message: `MESSAGE SENT: "${msg.substring(0, 20)}..."`,
      type: "success",
    });

    setTimeout(() => setNotification(null), 2000);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const statusItems = createMemo(() => {
    const items: {
      label: string;
      status?: "active" | "idle" | "error";
    }[] = [];

    if (props.isThinking) items.push({ label: "THINKING", status: "active" });
    if (props.isExecuting) items.push({ label: "EXECUTING", status: "active" });
    if (props.currentStep)
      items.push({ label: `STEP: ${props.currentStep}`, status: "idle" });
    if (!props.isThinking && !props.isExecuting && messages().length === 0) {
      items.push({ label: "READY", status: "idle" });
    }

    return items;
  });

  return (
    <div class="min-h-screen bg-retro-bg text-retro-text-primary font-pixel overflow-hidden">
      {/* Scanlines overlay */}
      <div class="fixed inset-0 pointer-events-none bg-scanlines opacity-5 mix-blend-multiply" />

      {/* Main Grid Layout */}
      <div class="relative z-10 h-screen flex flex-col">
        {/* Header */}
        <div class="border-b-4 border-retro-cyan bg-retro-surface px-4 py-3 flex items-center justify-between">
          <div>
            <h1 class="text-retro-cyan text-sm font-bold tracking-widest">
              OPENWORK AGENT
            </h1>
            {props.sessionTitle && (
              <p class="text-retro-text-secondary text-xs mt-1">
                SESSION: {props.sessionTitle}
              </p>
            )}
          </div>
          <Show when={props.showDevTools !== undefined}>
            <RetroToggle
              checked={props.showDevTools ?? false}
              onChange={props.onToggleDevTools ?? (() => {})}
              label="DEV"
            />
          </Show>
        </div>

        {/* Main Content Area */}
        <div class="flex-1 overflow-hidden flex flex-col md:flex-row gap-3 p-3">
          {/* Left Panel - Messages */}
          <div class="flex-1 flex flex-col min-w-0">
            <div class="border-4 border-retro-cyan bg-retro-surface flex-1 overflow-y-auto mb-3 p-3 relative">
              {/* CRT Effect */}
              <div class="absolute inset-0 pointer-events-none bg-scanlines opacity-10" />

              <div class="relative z-10 space-y-2">
                <Show
                  when={messages().length > 0}
                  fallback={
                    <div class="flex items-center justify-center h-full text-retro-text-secondary text-center">
                      <div>
                        <div class="text-2xl mb-2">▲</div>
                        <p class="text-xs">NO MESSAGES YET</p>
                        <p class="text-[10px] mt-1">Send a message to start</p>
                      </div>
                    </div>
                  }
                >
                  <For each={messages()}>
                    {(msg) => (
                      <RetroChatBubble
                        role={msg.role}
                        content={msg.content}
                        timestamp={msg.timestamp}
                      />
                    )}
                  </For>
                </Show>
              </div>
            </div>

            {/* Agent Status */}
            <Show when={props.isThinking || props.isExecuting || props.currentStep}>
              <RetroAgentStatus
                thinking={props.isThinking}
                executing={props.isExecuting}
                currentStep={props.currentStep}
              />
            </Show>

            {/* Progress Bar */}
            <Show when={props.progressPercent !== undefined}>
              <RetroProgressBar
                progress={props.progressPercent ?? 0}
                label="PROGRESS"
                showPercent
              />
            </Show>

            {/* Input Area */}
            <div class="border-4 border-retro-magenta bg-retro-surface p-2">
              <textarea
                value={input()}
                onInput={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="TYPE YOUR MESSAGE..."
                class="w-full bg-retro-bg border-2 border-retro-magenta px-2 py-1 text-xs text-retro-text-primary placeholder-retro-text-muted focus:outline-none focus:border-retro-cyan resize-none"
                rows="3"
              />
              <div class="flex gap-1 mt-2">
                <RetroButton
                  variant="primary"
                  size="sm"
                  onClick={handleSendMessage}
                  disabled={!input().trim()}
                >
                  SEND [ENTER]
                </RetroButton>
                <RetroButton
                  variant="secondary"
                  size="sm"
                  onClick={() => setInput("")}
                >
                  CLEAR
                </RetroButton>
              </div>
            </div>
          </div>

          {/* Right Panel - Tasks & Status */}
          <div class="w-full md:w-64 flex flex-col gap-3">
            {/* Task List */}
            <Show when={tasks().length > 0}>
              <RetroCard title="TASKS">
                <RetroTaskList
                  items={tasks()}
                  onToggle={(id) => {
                    setNotification({
                      message: `TASK TOGGLED: ${id}`,
                      type: "info",
                    });
                    setTimeout(() => setNotification(null), 1500);
                  }}
                />
              </RetroCard>
            </Show>

            {/* System Status */}
            <RetroCard title="SYSTEM">
              <div class="space-y-2 text-[10px] text-retro-text-secondary">
                <div class="flex justify-between">
                  <span>MESSAGES:</span>
                  <span class="text-retro-cyan">{messages().length}</span>
                </div>
                <div class="flex justify-between">
                  <span>TASKS:</span>
                  <span class="text-retro-lime">
                    {tasks().filter((t) => t.completed).length}/{tasks().length}
                  </span>
                </div>
                <div class="border-t border-retro-text-muted pt-2 mt-2">
                  <div class="flex justify-between">
                    <span>CPU LOAD:</span>
                    <span class="text-retro-orange">
                      {props.isExecuting ? "██░░" : "░░░░"}
                    </span>
                  </div>
                </div>
              </div>
            </RetroCard>

            {/* Developer Tools */}
            <Show when={props.showDevTools}>
              <RetroWindow
                title="DEV CONSOLE"
                onClose={props.onToggleDevTools}
              >
                <RetroTerminal
                  lines={[
                    "> System initialized",
                    "> Listening for commands...",
                    `> Messages: ${messages().length}`,
                    `> Status: ${props.isThinking ? "THINKING" : props.isExecuting ? "EXECUTING" : "IDLE"}`,
                  ]}
                  blinking
                />
              </RetroWindow>
            </Show>
          </div>
        </div>

        {/* Status Bar */}
        <RetroStatusBar items={statusItems()} />

        {/* Notification */}
        <Show when={notification()}>
          {(notif) => (
            <div class="fixed bottom-8 right-4 z-50">
              <RetroNotification
                message={notif().message}
                type={notif().type}
                onClose={() => setNotification(null)}
              />
            </div>
          )}
        </Show>
      </div>
    </div>
  );
};

export default Retro8BitAgentView;
