import { createSignal, For, Show, JSX, createMemo } from "solid-js";
import {
  RetroPanel,
  RetroButton,
  RetroCard,
  RetroStatusBar,
  RetroWindow,
  RetroTaskList,
  RetroToggle,
} from "../components/Retro8BitUI";

interface Session {
  id: string;
  title: string;
  status: "idle" | "running" | "completed" | "error";
  timestamp: string;
}

interface Workspace {
  id: string;
  name: string;
  path: string;
}

export const Retro8BitDashboard = (props: {
  workspaces?: Workspace[];
  recentSessions?: Session[];
  onNewSession?: () => void;
  onSelectSession?: (sessionId: string) => void;
  onSelectWorkspace?: (workspaceId: string) => void;
  activeWorkspaceId?: string;
  connectedStatus?: boolean;
}) => {
  const [showWorkspacePicker, setShowWorkspacePicker] = createSignal(false);
  const [showAbout, setShowAbout] = createSignal(false);

  const workspaces = () => props.workspaces ?? [];
  const recentSessions = () => props.recentSessions ?? [];
  const activeWorkspace = createMemo(
    () =>
      workspaces().find((w) => w.id === props.activeWorkspaceId) ||
      workspaces()[0]
  );

  return (
    <div class="min-h-screen bg-retro-bg text-retro-text-primary font-pixel overflow-hidden">
      {/* Scanlines overlay */}
      <div class="fixed inset-0 pointer-events-none bg-scanlines opacity-5 mix-blend-multiply" />

      <div class="relative z-10 h-screen flex flex-col">
        {/* Header */}
        <div class="border-b-4 border-retro-cyan bg-gradient-to-r from-retro-cyan to-retro-magenta px-4 py-3">
          <h1 class="text-retro-bg text-sm font-bold tracking-widest">
            ◆ OPENWORK AGENT DASHBOARD ◆
          </h1>
          <p class="text-retro-bg/80 text-xs mt-1">
            Ready to execute your tasks
          </p>
        </div>

        {/* Main Content */}
        <div class="flex-1 overflow-y-auto p-4 flex flex-col md:flex-row gap-4">
          {/* Left Column */}
          <div class="flex-1 space-y-4">
            {/* Welcome Panel */}
            <RetroPanel title="WELCOME" glowColor="cyan">
              <div class="space-y-3">
                <p class="text-xs text-retro-text-secondary leading-relaxed">
                  Welcome to the 8-bit Agent Interface. Initiate a new task or
                  resume a previous session.
                </p>

                {activeWorkspace() && (
                  <div class="bg-retro-surface border-2 border-retro-cyan p-2">
                    <div class="text-[10px] text-retro-text-muted">
                      ACTIVE WORKSPACE:
                    </div>
                    <div class="text-xs text-retro-cyan font-bold mt-1">
                      {activeWorkspace().name}
                    </div>
                    <div class="text-[10px] text-retro-text-secondary font-mono mt-1">
                      {activeWorkspace().path}
                    </div>
                  </div>
                )}

                <div class="flex gap-2">
                  <RetroButton
                    variant="primary"
                    size="md"
                    onClick={props.onNewSession}
                  >
                    NEW TASK
                  </RetroButton>
                  <RetroButton
                    variant="secondary"
                    size="md"
                    onClick={() => setShowWorkspacePicker(!showWorkspacePicker())}
                  >
                    WORKSPACE
                  </RetroButton>
                </div>
              </div>
            </RetroPanel>

            {/* Quick Stats */}
            <RetroCard title="STATS">
              <div class="grid grid-cols-2 gap-2 text-[10px]">
                <div class="bg-retro-bg border border-retro-cyan p-2">
                  <div class="text-retro-text-muted">SESSIONS</div>
                  <div class="text-retro-lime text-lg font-bold">
                    {recentSessions().length}
                  </div>
                </div>
                <div class="bg-retro-bg border border-retro-magenta p-2">
                  <div class="text-retro-text-muted">WORKSPACES</div>
                  <div class="text-retro-magenta text-lg font-bold">
                    {workspaces().length}
                  </div>
                </div>
              </div>
            </RetroCard>

            {/* Recent Sessions */}
            <RetroCard title="RECENT SESSIONS">
              <Show
                when={recentSessions().length > 0}
                fallback={
                  <div class="text-center py-4 text-retro-text-muted text-xs">
                    NO SESSIONS YET
                  </div>
                }
              >
                <div class="space-y-1 max-h-48 overflow-y-auto">
                  <For each={recentSessions()}>
                    {(session) => (
                      <button
                        onClick={() => props.onSelectSession?.(session.id)}
                        class={`w-full text-left px-2 py-1 border border-retro-cyan text-xs transition-colors ${
                          session.status === "running"
                            ? "bg-retro-lime/20 text-retro-lime animate-pulse-neon"
                            : session.status === "completed"
                            ? "bg-retro-lime/10 text-retro-lime hover:bg-retro-lime/20"
                            : session.status === "error"
                            ? "bg-retro-orange/10 text-retro-orange"
                            : "hover:bg-retro-cyan/20 text-retro-text-primary"
                        }`}
                      >
                        <div class="flex items-center justify-between">
                          <span class="truncate">{session.title}</span>
                          <span
                            class={`text-[8px] px-1 ${
                              session.status === "running"
                                ? "text-retro-lime"
                                : session.status === "completed"
                                ? "text-retro-lime"
                                : session.status === "error"
                                ? "text-retro-orange"
                                : "text-retro-text-muted"
                            }`}
                          >
                            {session.status.toUpperCase()}
                          </span>
                        </div>
                        <div class="text-[8px] text-retro-text-muted mt-0.5">
                          {session.timestamp}
                        </div>
                      </button>
                    )}
                  </For>
                </div>
              </Show>
            </RetroCard>
          </div>

          {/* Right Column */}
          <div class="w-full md:w-80 space-y-4">
            {/* System Status */}
            <RetroPanel title="SYSTEM STATUS" glowColor="lime">
              <div class="space-y-2 text-xs">
                <div class="flex items-center justify-between">
                  <span class="text-retro-text-secondary">CONNECTION:</span>
                  <span
                    class={`px-2 border ${
                      props.connectedStatus
                        ? "bg-retro-lime text-retro-bg"
                        : "bg-retro-orange text-retro-bg"
                    }`}
                  >
                    {props.connectedStatus ? "ONLINE" : "OFFLINE"}
                  </span>
                </div>

                <div class="border-t border-retro-text-muted pt-2 mt-2">
                  <div class="text-retro-text-muted text-[10px] mb-2">
                    CAPABILITY CHECK:
                  </div>
                  <div class="space-y-1 text-[10px]">
                    {["SESSION", "TASKS", "TOOLS", "AGENTS"].map((cap) => (
                      <div class="flex items-center gap-2">
                        <span class="w-1.5 h-1.5 bg-retro-lime" />
                        <span class="text-retro-text-secondary">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </RetroPanel>

            {/* Workspace Picker Modal */}
            <Show when={showWorkspacePicker()}>
              <RetroWindow
                title="SELECT WORKSPACE"
                onClose={() => setShowWorkspacePicker(false)}
              >
                <div class="space-y-1 max-h-48 overflow-y-auto">
                  <For each={workspaces()}>
                    {(ws) => (
                      <button
                        onClick={() => {
                          props.onSelectWorkspace?.(ws.id);
                          setShowWorkspacePicker(false);
                        }}
                        class={`w-full text-left px-2 py-1 border text-xs transition-colors ${
                          ws.id === props.activeWorkspaceId
                            ? "bg-retro-cyan text-retro-bg border-retro-cyan"
                            : "border-retro-magenta text-retro-text-primary hover:bg-retro-magenta/20"
                        }`}
                      >
                        <div class="font-bold">{ws.name}</div>
                        <div class="text-[9px] text-retro-text-secondary font-mono">
                          {ws.path}
                        </div>
                      </button>
                    )}
                  </For>
                </div>
              </RetroWindow>
            </Show>

            {/* About Panel */}
            <RetroPanel title="INFO" glowColor="magenta">
              <div class="space-y-2 text-xs">
                <button
                  onClick={() => setShowAbout(!showAbout())}
                  class="w-full text-left px-2 py-1 border border-retro-magenta hover:bg-retro-magenta/20 text-retro-text-primary transition-colors"
                >
                  ABOUT OPENWORK v0.1 ▶
                </button>

                <Show when={showAbout()}>
                  <div class="bg-retro-bg border-2 border-retro-magenta p-2 mt-2 text-[10px] text-retro-text-secondary leading-relaxed">
                    <p class="mb-1">
                      OpenWork is a native agentic interface for OpenCode.
                    </p>
                    <p>
                      Execute complex tasks with visual feedback in glorious 8-bit
                      retro style.
                    </p>
                  </div>
                </Show>
              </div>
            </RetroPanel>

            {/* Quick Commands */}
            <RetroCard title="COMMANDS">
              <div class="grid gap-1">
                <RetroButton variant="secondary" size="sm">
                  [F1] HELP
                </RetroButton>
                <RetroButton variant="secondary" size="sm">
                  [F5] REFRESH
                </RetroButton>
                <RetroButton variant="danger" size="sm">
                  [DEL] RESET
                </RetroButton>
              </div>
            </RetroCard>
          </div>
        </div>

        {/* Status Bar */}
        <RetroStatusBar
          items={[
            { label: "READY", status: "idle" },
            { label: "AGENT", status: "idle" },
            {
              label: props.connectedStatus ? "CONNECTED" : "DISCONNECTED",
              status: props.connectedStatus ? "active" : "error",
            },
          ]}
        />
      </div>
    </div>
  );
};

export default Retro8BitDashboard;
