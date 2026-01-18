import { createSignal, Show, For, JSX } from "solid-js";

// ============================================================================
// 8-bit RETRO UI COMPONENTS FOR AGENT INTERACTION
// ============================================================================

/**
 * RetroButton: Pixel-art styled button with neon glow
 */
export const RetroButton = (props: {
  variant?: "primary" | "secondary" | "danger" | "success";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  disabled?: boolean;
  children: JSX.Element;
  class?: string;
}) => {
  const sizeClasses = {
    sm: "px-2 py-1 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const variantClasses = {
    primary: "bg-retro-cyan text-retro-bg font-bold hover:shadow-neon-cyan active:scale-95",
    secondary: "bg-retro-magenta text-white font-bold hover:shadow-neon-magenta active:scale-95",
    danger: "bg-retro-orange text-retro-bg font-bold hover:shadow-neon-magenta active:scale-95",
    success: "bg-retro-lime text-retro-bg font-bold hover:shadow-neon-lime active:scale-95",
  };

  return (
    <button
      onClick={props.onClick}
      disabled={props.disabled}
      class={`
        ${sizeClasses[props.size ?? "md"]}
        ${variantClasses[props.variant ?? "primary"]}
        shadow-pixel-sm border-2 border-retro-bg
        transition-all duration-100
        cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
        ${props.class ?? ""}
      `}
    >
      {props.children}
    </button>
  );
};

/**
 * RetroCard: Bordered card with pixel aesthetic
 */
export const RetroCard = (props: {
  children: JSX.Element;
  title?: string;
  class?: string;
}) => {
  return (
    <div
      class={`
        bg-retro-surface border-4 border-retro-cyan
        p-4 shadow-pixel-sm
        ${props.class ?? ""}
      `}
    >
      {props.title && (
        <div class="text-retro-cyan font-bold text-sm mb-3 border-b-2 border-retro-cyan pb-2">
          {props.title}
        </div>
      )}
      {props.children}
    </div>
  );
};

/**
 * RetroChatBubble: Pixel-styled chat message
 */
export const RetroChatBubble = (props: {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp?: string;
}) => {
  const isUser = props.role === "user";
  const isSystem = props.role === "system";

  return (
    <div class={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div
        class={`
          border-4 max-w-xs p-3
          ${
            isSystem
              ? "bg-retro-orange/20 border-retro-orange text-retro-text-muted italic"
              : isUser
              ? "bg-retro-magenta border-retro-magenta text-white"
              : "bg-retro-cyan border-retro-cyan text-retro-bg"
          }
          font-pixel text-xs leading-relaxed
          shadow-pixel-sm
        `}
      >
        <div>{props.content}</div>
        {props.timestamp && (
          <div class="text-[10px] mt-2 opacity-70">{props.timestamp}</div>
        )}
      </div>
    </div>
  );
};

/**
 * RetroStatusBar: Bottom taskbar-style status indicator
 */
export const RetroStatusBar = (props: {
  items: { label: string; status?: "active" | "idle" | "error" }[];
}) => {
  return (
    <div class="bg-retro-panel border-t-4 border-retro-cyan px-2 py-1 flex items-center gap-2 text-[10px] font-pixel">
      {props.items.map((item) => (
        <div class="flex items-center gap-1 px-1 border-r border-retro-cyan last:border-r-0">
          <div
            class={`w-2 h-2 ${
              item.status === "active"
                ? "bg-retro-lime animate-pulse-neon"
                : item.status === "error"
                ? "bg-retro-orange animate-flicker"
                : "bg-retro-text-secondary"
            }`}
          />
          <span class="text-retro-text-secondary">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

/**
 * RetroProgressBar: 8-bit style progress indicator
 */
export const RetroProgressBar = (props: {
  progress: number; // 0-100
  label?: string;
  showPercent?: boolean;
}) => {
  const barWidth = Math.round((props.progress / 100) * 32);

  return (
    <div class="space-y-1">
      {(props.label || props.showPercent) && (
        <div class="flex justify-between text-[10px] font-pixel text-retro-text-secondary">
          {props.label && <span>{props.label}</span>}
          {props.showPercent && <span>{Math.round(props.progress)}%</span>}
        </div>
      )}
      <div class="bg-retro-panel border-2 border-retro-cyan h-4 overflow-hidden">
        <div
          class={`bg-retro-lime h-full transition-all duration-300`}
          style={{ width: `${props.progress}%` }}
        />
      </div>
    </div>
  );
};

/**
 * RetroPanel: Main container with CRT effect
 */
export const RetroPanel = (props: {
  children: JSX.Element;
  title?: string;
  glowColor?: "cyan" | "magenta" | "lime" | "orange";
  class?: string;
}) => {
  const glowMap = {
    cyan: "shadow-neon-cyan",
    magenta: "shadow-neon-magenta",
    lime: "shadow-neon-lime",
    orange: "shadow-neon-magenta",
  };

  return (
    <div
      class={`
        relative
        bg-retro-bg
        border-4 border-double
        ${
          props.glowColor
            ? `border-retro-${props.glowColor} ${glowMap[props.glowColor]}`
            : "border-retro-cyan shadow-neon-cyan"
        }
        p-4
        ${props.class ?? ""}
      `}
    >
      {/* CRT Scanlines effect */}
      <div class="absolute inset-0 pointer-events-none bg-scanlines opacity-10 mix-blend-multiply" />

      {props.title && (
        <div class="border-b-2 border-retro-cyan mb-4 pb-2">
          <h2 class="font-retro text-xs text-retro-cyan tracking-widest">
            {props.title}
          </h2>
        </div>
      )}

      <div class="relative z-10">{props.children}</div>
    </div>
  );
};

/**
 * RetroTerminal: Code/terminal output display
 */
export const RetroTerminal = (props: {
  lines: string[];
  blinking?: boolean;
  promptPrefix?: string;
}) => {
  return (
    <div class="bg-retro-bg border-4 border-retro-lime p-3 font-pixel text-xs text-retro-lime overflow-x-auto shadow-pixel-sm">
      <For each={props.lines}>
        {(line) => (
          <div class="leading-relaxed">
            {props.promptPrefix && (
              <span class="text-retro-cyan">{props.promptPrefix}</span>
            )}
            {line}
          </div>
        )}
      </For>
      {props.blinking && <span class="animate-flicker">_</span>}
    </div>
  );
};

/**
 * RetroToggle: 8-bit style toggle switch
 */
export const RetroToggle = (props: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label?: string;
}) => {
  return (
    <label class="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={props.checked}
        onChange={(e) => props.onChange(e.target.checked)}
        class="hidden"
      />
      <div
        class={`
          w-8 h-4 border-2 flex items-center px-0.5 transition-colors
          ${
            props.checked
              ? "bg-retro-lime border-retro-lime"
              : "bg-retro-panel border-retro-text-secondary"
          }
        `}
      >
        <div
          class={`w-2 h-2 transition-transform ${
            props.checked ? "translate-x-3 bg-retro-bg" : "translate-x-0 bg-retro-text-secondary"
          }`}
        />
      </div>
      {props.label && (
        <span class="font-pixel text-xs text-retro-text-primary">{props.label}</span>
      )}
    </label>
  );
};

/**
 * RetroAgentStatus: Shows agent activity status
 */
export const RetroAgentStatus = (props: {
  thinking?: boolean;
  executing?: boolean;
  currentStep?: string;
}) => {
  const colors = ["retro-magenta", "retro-cyan", "retro-lime", "retro-orange"];
  const [colorIndex] = createSignal(
    Math.floor(Math.random() * colors.length)
  );

  return (
    <RetroPanel
      title="AGENT STATUS"
      glowColor={
        props.thinking
          ? "magenta"
          : props.executing
          ? "cyan"
          : "lime"
      }
    >
      <div class="space-y-2">
        {props.thinking && (
          <div class="flex items-center gap-2">
            <div class="animate-rotate-pixel text-retro-magenta">◆</div>
            <span class="font-pixel text-xs text-retro-text-primary">
              THINKING...
            </span>
          </div>
        )}
        {props.executing && (
          <div class="flex items-center gap-2">
            <div class="animate-pulse-neon text-retro-cyan">►</div>
            <span class="font-pixel text-xs text-retro-text-primary">
              EXECUTING...
            </span>
          </div>
        )}
        {props.currentStep && (
          <div class="text-[10px] text-retro-text-secondary font-pixel">
            Step: {props.currentStep}
          </div>
        )}
      </div>
    </RetroPanel>
  );
};

/**
 * RetroTaskList: Todo/task items in retro style
 */
export const RetroTaskList = (props: {
  items: { id: string; text: string; completed?: boolean }[];
  onToggle?: (id: string) => void;
}) => {
  return (
    <div class="space-y-1">
      <For each={props.items}>
        {(item) => (
          <div
            class={`
              flex items-center gap-2 px-2 py-1 border-2 cursor-pointer
              transition-colors
              ${
                item.completed
                  ? "bg-retro-lime/20 border-retro-lime text-retro-text-secondary line-through"
                  : "bg-retro-surface border-retro-cyan text-retro-text-primary hover:bg-retro-cyan hover:text-retro-bg"
              }
              font-pixel text-xs
            `}
            onClick={() => props.onToggle?.(item.id)}
          >
            <span class="w-4 h-4 border border-current flex items-center justify-center">
              {item.completed ? "✓" : " "}
            </span>
            {item.text}
          </div>
        )}
      </For>
    </div>
  );
};

/**
 * RetroNotification: Toast-like notification in 8-bit style
 */
export const RetroNotification = (props: {
  message: string;
  type?: "info" | "success" | "error" | "warning";
  onClose?: () => void;
}) => {
  const typeConfig = {
    info: { bg: "bg-retro-cyan", text: "text-retro-bg" },
    success: { bg: "bg-retro-lime", text: "text-retro-bg" },
    error: { bg: "bg-retro-orange", text: "text-retro-bg" },
    warning: { bg: "bg-retro-yellow", text: "text-retro-bg" },
  };

  const config = typeConfig[props.type ?? "info"];

  return (
    <div
      class={`
        ${config.bg} ${config.text}
        px-4 py-2 border-4 border-retro-bg
        font-pixel text-xs
        shadow-pixel-lg
        flex items-center justify-between gap-4
        animate-pixel-bounce
      `}
    >
      <span>{props.message}</span>
      {props.onClose && (
        <button
          onClick={props.onClose}
          class="font-bold hover:opacity-70 transition-opacity"
        >
          [✕]
        </button>
      )}
    </div>
  );
};

/**
 * RetroWindow: Resizable window-like container
 */
export const RetroWindow = (props: {
  title: string;
  children: JSX.Element;
  onClose?: () => void;
  maximizable?: boolean;
  onMaximize?: () => void;
  class?: string;
}) => {
  const [isMaximized, setIsMaximized] = createSignal(false);

  return (
    <div
      class={`
        bg-retro-panel border-4 border-retro-magenta
        shadow-neon-magenta
        ${props.class ?? ""}
      `}
    >
      {/* Title Bar */}
      <div class="bg-retro-magenta text-retro-bg px-2 py-1 flex items-center justify-between border-b-2 border-retro-magenta font-pixel text-xs">
        <span>{props.title}</span>
        <div class="flex gap-1">
          {props.maximizable && (
            <button
              onClick={() => {
                setIsMaximized(!isMaximized());
                props.onMaximize?.();
              }}
              class="px-2 border border-retro-bg hover:bg-retro-bg hover:text-retro-magenta"
            >
              [□]
            </button>
          )}
          {props.onClose && (
            <button
              onClick={props.onClose}
              class="px-2 border border-retro-bg hover:bg-retro-orange hover:text-retro-bg"
            >
              [✕]
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div class="p-3">{props.children}</div>
    </div>
  );
};
