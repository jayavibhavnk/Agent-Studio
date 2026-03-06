export type Framework = "crewai" | "autogen";

export type AgentRole = 
  | "researcher"
  | "writer"
  | "analyst"
  | "coder"
  | "designer"
  | "manager"
  | "custom";

export interface AgentConfig {
  id: string;
  name: string;
  role: AgentRole;
  customRole?: string;
  goal: string;
  backstory: string;
  tools: string[];
  llm: string;
  emoji: string;
  color: string;
}

export interface TaskConfig {
  id: string;
  description: string;
  expectedOutput: string;
  agentId: string;
}

export interface CrewConfig {
  name: string;
  description: string;
  framework: Framework;
  process: "sequential" | "hierarchical";
  agents: AgentConfig[];
  tasks: TaskConfig[];
  verbose: boolean;
}

export type BuilderStep = "framework" | "agents" | "tasks" | "review" | "export";

export const ROLE_EMOJIS: Record<AgentRole, string> = {
  researcher: "🔍",
  writer: "✍️",
  analyst: "📊",
  coder: "💻",
  designer: "🎨",
  manager: "📋",
  custom: "⭐",
};

export const ROLE_COLORS: Record<AgentRole, string> = {
  researcher: "bg-brutBlue",
  writer: "bg-brutPink",
  analyst: "bg-brutPurple",
  coder: "bg-brutGreen",
  designer: "bg-brutOrange",
  manager: "bg-brutYellow",
  custom: "bg-brutRed",
};

export const AVAILABLE_TOOLS = [
  { id: "search", name: "Web Search", icon: "🌐", description: "Search the internet" },
  { id: "scrape", name: "Web Scraper", icon: "🕷️", description: "Scrape web pages" },
  { id: "file_read", name: "File Reader", icon: "📄", description: "Read files" },
  { id: "file_write", name: "File Writer", icon: "📝", description: "Write files" },
  { id: "code_exec", name: "Code Executor", icon: "⚡", description: "Execute code" },
  { id: "calculator", name: "Calculator", icon: "🧮", description: "Math operations" },
  { id: "pdf_reader", name: "PDF Reader", icon: "📑", description: "Read PDFs" },
  { id: "csv_reader", name: "CSV Reader", icon: "📊", description: "Read CSV files" },
];

export const LLM_OPTIONS = [
  { id: "gpt-4o", name: "GPT-4o", provider: "OpenAI" },
  { id: "gpt-4o-mini", name: "GPT-4o Mini", provider: "OpenAI" },
  { id: "gpt-3.5-turbo", name: "GPT-3.5 Turbo", provider: "OpenAI" },
  { id: "o1-preview", name: "o1 Preview", provider: "OpenAI" },
  { id: "o1-mini", name: "o1 Mini", provider: "OpenAI" },
];
