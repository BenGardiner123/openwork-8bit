/**
 * RETRO 8-BIT AGENT UI - DEMO SHOWCASE
 *
 * This file demonstrates all retro components and can be used as a reference
 * for integrating the 8-bit UI into the main OpenWork application.
 */

import { createSignal, For, Show, createEffect } from "solid-js";
import Retro8BitAgentView from "./Retro8BitAgentView";
import Retro8BitDashboard from "./Retro8BitDashboard";

export const Retro8BitDemo = () => {
  const [view, setView] = createSignal<"dashboard" | "agent">("dashboard");
  const [messages, setMessages] = createSignal<
    Array<{
      id: string;
      role: "user" | "assistant" | "system";
      content: string;
      timestamp?: string;
    }>
  >([]);
  const [isThinking, setIsThinking] = createSignal(false);
  const [isExecuting, setIsExecuting] = createSignal(false);
  const [currentStep, setCurrentStep] = createSignal("");
  const [progress, setProgress] = createSignal(0);
  const [tasks, setTasks] = createSignal<
    Array<{ id: string; text: string; completed?: boolean }>
  >([]);

  const mockWorkspaces = [
    {
      id: "starter",
      name: "My First Workspace",
      path: "~/Documents/OpenWork/MyWorkspace",
    },
    {
      id: "alpha",
      name: "Project Alpha",
      path: "~/Code/project-alpha",
    },
    {
      id: "blog",
      name: "Personal Blog",
      path: "~/Projects/blog",
    },
  ];

  const mockSessions = [
    {
      id: "session-1",
      title: "Update Dependencies",
      status: "completed" as const,
      timestamp: "2 hours ago",
    },
    {
      id: "session-2",
      title: "Fix CSS Bug",
      status: "error" as const,
      timestamp: "1 hour ago",
    },
    {
      id: "session-3",
      title: "Deploy to Production",
      status: "running" as const,
      timestamp: "5 mins ago",
    },
  ];

  const mockResponses = [
    "I understand. Let me analyze the requirements and create a plan.",
    "I've identified 3 key steps to complete this task.",
    "Task completed successfully! Here's what was accomplished:",
    "All steps have been executed. Ready for the next task.",
  ];

  const steps = [
    "Analyzing files",
    "Creating plan",
    "Executing tasks",
    "Verifying output",
  ];

  const handleNewSession = () => {
    setMessages([]);
    setTasks([
      {
        id: "task-1",
        text: "Gather requirements",
        completed: false,
      },
      {
        id: "task-2",
        text: "Create implementation plan",
        completed: false,
      },
      {
        id: "task-3",
        text: "Execute tasks",
        completed: false,
      },
    ]);
    setView("agent");
  };

  const handleSendMessage = (message: string) => {
    // Add user message
    const userMsg = {
      id: `msg-${Date.now()}`,
      role: "user" as const,
      content: message,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);

    // Simulate agent thinking
    setIsThinking(true);

    setTimeout(() => {
      setIsThinking(false);
      setIsExecuting(true);

      // Add assistant response
      const response = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      const assistantMsg = {
        id: `msg-${Date.now()}-2`,
        role: "assistant" as const,
        content: response,
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, assistantMsg]);

      // Simulate task execution
      let stepIndex = 0;
      const stepInterval = setInterval(() => {
        if (stepIndex < steps.length) {
          setCurrentStep(steps[stepIndex]);
          setProgress(((stepIndex + 1) / steps.length) * 100);
          stepIndex++;
        } else {
          clearInterval(stepInterval);
          setIsExecuting(false);
          setCurrentStep("");

          // Mark tasks as completed
          setTasks((prev) =>
            prev.map((t, idx) => ({
              ...t,
              completed: idx < 2, // Complete first 2 tasks
            }))
          );

          // Add system message
          const sysMsg = {
            id: `msg-${Date.now()}-3`,
            role: "system" as const,
            content: "✓ All tasks completed successfully",
            timestamp: new Date().toLocaleTimeString(),
          };

          setMessages((prev) => [...prev, sysMsg]);
        }
      }, 1500);
    }, 1000);
  };

  return (
    <Show when={view() === "dashboard"} fallback={
      <Retro8BitAgentView
        sessionTitle="New Task Session"
        messages={messages()}
        tasks={tasks()}
        onSendMessage={handleSendMessage}
        isThinking={isThinking()}
        isExecuting={isExecuting()}
        currentStep={currentStep()}
        progressPercent={progress()}
        onToggleDevTools={() => {}}
        showDevTools={false}
      />
    }>
      <Retro8BitDashboard
        workspaces={mockWorkspaces}
        recentSessions={mockSessions}
        activeWorkspaceId="starter"
        connectedStatus={true}
        onNewSession={handleNewSession}
        onSelectSession={(id) => setView("agent")}
        onSelectWorkspace={(id) => console.log("Selected workspace:", id)}
      />
    </Show>
  );
};

export default Retro8BitDemo;
