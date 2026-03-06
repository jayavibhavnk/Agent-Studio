# Agent Creator

A visual, no-code wizard for building AI agent crews. Configure your agents, assign tasks, and export production-ready Python code for **CrewAI** or **AutoGen** — all in a few clicks.

---

## What it does

Agent Creator walks you through a 5-step process:

1. **Framework** — choose CrewAI or AutoGen, name your crew, and describe what it does
2. **Agents** — add individual agents with roles (researcher, writer, analyst, coder, etc.), goals, backstories, tools, and LLM model assignments
3. **Tasks** — define the tasks your agents will complete and assign them
4. **Review** — inspect your full crew configuration before generating
5. **Export** — get a ready-to-run Python file you can copy or download; optionally toggle **AI Enhancement** to have GPT-4o-mini polish the output with best practices and comments

---

## Getting started

### Prerequisites

- Node.js 18+
- An OpenAI API key (only needed for AI Enhancement; the base code generator works without one)

### Install & run

```bash
# 1. Install dependencies
npm install

# 2. Add your OpenAI key (optional — only for AI Enhanced code generation)
cp .env.local.example .env.local
# Then set OPENAI_API_KEY=sk-... in .env.local

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

---

## Using the wizard

### Step 1 — Framework & Crew Setup

| Field | Required | Notes |
|---|---|---|
| Framework | Yes | **CrewAI** (role-playing, sequential/hierarchical) or **AutoGen** (conversational, group-chat) |
| Crew name | Yes | Becomes the Python class/variable name in the generated code |
| Description | No | Helps document what the crew is for |

### Step 2 — Build Agents

Click **+ Add Agent** to open the agent form. Each agent has:

- **Name** — e.g. `Senior Researcher`
- **Role** — pick from Researcher, Writer, Analyst, Coder, Designer, Manager, or define a Custom role
- **Goal** — what this agent is trying to accomplish
- **Backstory** — optional personality / context to improve LLM behavior
- **Tools** — select from available tools (web search, file I/O, code execution, etc.)
- **LLM model** — assign any supported model (GPT-4o, GPT-4o-mini, Claude, etc.)

You can add as many agents as you need. Use the **Edit** button to change an agent or the red **✕** to remove one.

### Step 3 — Create Tasks

Assign concrete tasks to your agents. Each task maps to a step in the crew's execution pipeline.

### Step 4 — Review

See a summary of everything before generating. Use the **← Back** button at any step if you need to make changes.

### Step 5 — Export

- **Code tab** — view the generated Python code with syntax highlighting
- **Instructions tab** — step-by-step commands to install the framework and run the file
- **AI Enhanced toggle** — sends the base code to GPT-4o-mini to add error handling, comments, and production-ready patterns (requires `OPENAI_API_KEY`)
- **Copy** — copies to clipboard
- **Download** — saves as `<crew_name>_<framework>.py`
- **Regenerate** — re-runs the generator (useful after toggling AI Enhancement)

---

## Running the generated code

### CrewAI

```bash
pip install crewai crewai-tools
export OPENAI_API_KEY="sk-..."
python my_crew.py
```

### AutoGen

```bash
pip install pyautogen
export OPENAI_API_KEY="sk-..."
python my_agents.py
```

---

## Tech stack

| Layer | Library |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| State | Zustand |
| AI generation | OpenAI API (gpt-4o-mini) |
| Code display | react-syntax-highlighter |
