import { create } from "zustand";
import {
  AgentConfig,
  TaskConfig,
  Framework,
  BuilderStep,
  CrewConfig,
} from "@/types";

interface AppState {
  currentStep: BuilderStep;
  framework: Framework | null;
  crewName: string;
  crewDescription: string;
  process: "sequential" | "hierarchical";
  agents: AgentConfig[];
  tasks: TaskConfig[];
  verbose: boolean;
  generatedCode: string | null;
  isGenerating: boolean;

  setStep: (step: BuilderStep) => void;
  setFramework: (fw: Framework) => void;
  setCrewName: (name: string) => void;
  setCrewDescription: (desc: string) => void;
  setProcess: (p: "sequential" | "hierarchical") => void;
  addAgent: (agent: AgentConfig) => void;
  updateAgent: (id: string, agent: Partial<AgentConfig>) => void;
  removeAgent: (id: string) => void;
  addTask: (task: TaskConfig) => void;
  updateTask: (id: string, task: Partial<TaskConfig>) => void;
  removeTask: (id: string) => void;
  setVerbose: (v: boolean) => void;
  setGeneratedCode: (code: string | null) => void;
  setIsGenerating: (v: boolean) => void;
  getCrewConfig: () => CrewConfig;
  reset: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  currentStep: "framework",
  framework: null,
  crewName: "",
  crewDescription: "",
  process: "sequential",
  agents: [],
  tasks: [],
  verbose: true,
  generatedCode: null,
  isGenerating: false,

  setStep: (step) => set({ currentStep: step }),
  setFramework: (fw) => set({ framework: fw }),
  setCrewName: (name) => set({ crewName: name }),
  setCrewDescription: (desc) => set({ crewDescription: desc }),
  setProcess: (p) => set({ process: p }),

  addAgent: (agent) => set((s) => ({ agents: [...s.agents, agent] })),
  updateAgent: (id, updates) =>
    set((s) => ({
      agents: s.agents.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    })),
  removeAgent: (id) =>
    set((s) => ({
      agents: s.agents.filter((a) => a.id !== id),
      tasks: s.tasks.map((t) =>
        t.agentId === id ? { ...t, agentId: "" } : t
      ),
    })),

  addTask: (task) => set((s) => ({ tasks: [...s.tasks, task] })),
  updateTask: (id, updates) =>
    set((s) => ({
      tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    })),
  removeTask: (id) =>
    set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),

  setVerbose: (v) => set({ verbose: v }),
  setGeneratedCode: (code) => set({ generatedCode: code }),
  setIsGenerating: (v) => set({ isGenerating: v }),

  getCrewConfig: () => {
    const s = get();
    return {
      name: s.crewName,
      description: s.crewDescription,
      framework: s.framework!,
      process: s.process,
      agents: s.agents,
      tasks: s.tasks,
      verbose: s.verbose,
    };
  },

  reset: () =>
    set({
      currentStep: "framework",
      framework: null,
      crewName: "",
      crewDescription: "",
      process: "sequential",
      agents: [],
      tasks: [],
      verbose: true,
      generatedCode: null,
      isGenerating: false,
    }),
}));
