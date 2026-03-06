"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/store/useStore";
import {
  AgentConfig,
  AgentRole,
  ROLE_EMOJIS,
  ROLE_COLORS,
  AVAILABLE_TOOLS,
  LLM_OPTIONS,
} from "@/types";

function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

function AgentCard({ agent, onEdit, onRemove }: {
  agent: AgentConfig;
  onEdit: () => void;
  onRemove: () => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8, y: 20 }}
      className={`${agent.color} border-3 border-brutDark rounded-xl p-5 shadow-brutal relative`}
    >
      <motion.button
        onClick={onRemove}
        className="absolute -top-2 -right-2 w-7 h-7 bg-brutRed border-2 border-brutDark rounded-full flex items-center justify-center text-white text-xs font-bold hover:scale-110 transition-transform"
        whileTap={{ scale: 0.9 }}
      >
        ✕
      </motion.button>
      <div className="flex items-start gap-3">
        <motion.span
          className="text-3xl"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          {agent.emoji}
        </motion.span>
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-lg truncate">{agent.name}</h4>
          <p className="text-xs font-mono text-gray-700 capitalize">
            {agent.role === "custom" ? agent.customRole : agent.role}
          </p>
          <p className="text-sm mt-1 text-gray-800 line-clamp-2">{agent.goal}</p>
          <div className="flex flex-wrap gap-1 mt-2">
            {agent.tools.map((t) => {
              const tool = AVAILABLE_TOOLS.find((at) => at.id === t);
              return (
                <span key={t} className="px-2 py-0.5 bg-white/60 border border-brutDark rounded text-[10px] font-bold">
                  {tool?.icon} {tool?.name}
                </span>
              );
            })}
          </div>
          <div className="mt-2 text-[10px] font-mono text-gray-600">
            LLM: {agent.llm}
          </div>
        </div>
      </div>
      <motion.button
        onClick={onEdit}
        className="mt-3 w-full brutal-btn bg-white text-xs py-2"
        whileTap={{ scale: 0.95 }}
      >
        Edit Agent
      </motion.button>
    </motion.div>
  );
}

function AgentForm({ initial, onSave, onCancel }: {
  initial?: AgentConfig;
  onSave: (agent: AgentConfig) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [role, setRole] = useState<AgentRole>(initial?.role ?? "researcher");
  const [customRole, setCustomRole] = useState(initial?.customRole ?? "");
  const [goal, setGoal] = useState(initial?.goal ?? "");
  const [backstory, setBackstory] = useState(initial?.backstory ?? "");
  const [tools, setTools] = useState<string[]>(initial?.tools ?? []);
  const [llm, setLlm] = useState(initial?.llm ?? "gpt-4o");

  const toggleTool = (id: string) => {
    setTools((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const canSave = name.trim() && goal.trim() && (role !== "custom" || customRole.trim());

  const handleSave = () => {
    if (!canSave) return;
    onSave({
      id: initial?.id ?? generateId(),
      name,
      role,
      customRole: role === "custom" ? customRole : undefined,
      goal,
      backstory,
      tools,
      llm,
      emoji: ROLE_EMOJIS[role],
      color: ROLE_COLORS[role],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white border-3 border-brutDark rounded-xl p-6 shadow-brutal-lg space-y-5"
    >
      <h3 className="text-xl font-bold flex items-center gap-2">
        <span className="text-2xl">{ROLE_EMOJIS[role]}</span>
        {initial ? "Edit Agent" : "Create New Agent"}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-bold text-sm mb-1">Agent Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Senior Researcher"
            className="brutal-input"
          />
        </div>
        <div>
          <label className="block font-bold text-sm mb-1">Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as AgentRole)}
            className="brutal-select"
          >
            <option value="researcher">🔍 Researcher</option>
            <option value="writer">✍️ Writer</option>
            <option value="analyst">📊 Analyst</option>
            <option value="coder">💻 Coder</option>
            <option value="designer">🎨 Designer</option>
            <option value="manager">📋 Manager</option>
            <option value="custom">⭐ Custom</option>
          </select>
        </div>
      </div>

      {role === "custom" && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}>
          <label className="block font-bold text-sm mb-1">Custom Role Name</label>
          <input
            type="text"
            value={customRole}
            onChange={(e) => setCustomRole(e.target.value)}
            placeholder="e.g. Data Scientist"
            className="brutal-input"
          />
        </motion.div>
      )}

      <div>
        <label className="block font-bold text-sm mb-1">Goal</label>
        <textarea
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="What should this agent accomplish?"
          rows={2}
          className="brutal-input resize-none"
        />
      </div>

      <div>
        <label className="block font-bold text-sm mb-1">Backstory (optional)</label>
        <textarea
          value={backstory}
          onChange={(e) => setBackstory(e.target.value)}
          placeholder="Give your agent a personality and context..."
          rows={2}
          className="brutal-input resize-none"
        />
      </div>

      <div>
        <label className="block font-bold text-sm mb-2">Tools</label>
        <div className="flex flex-wrap gap-2">
          {AVAILABLE_TOOLS.map((tool) => (
            <motion.button
              key={tool.id}
              onClick={() => toggleTool(tool.id)}
              className={`
                px-3 py-2 border-2 border-brutDark rounded-lg text-xs font-bold
                transition-colors
                ${tools.includes(tool.id) ? "bg-brutGreen shadow-brutal-hover" : "bg-white hover:bg-gray-50"}
              `}
              whileTap={{ scale: 0.95 }}
            >
              {tool.icon} {tool.name}
            </motion.button>
          ))}
        </div>
      </div>

      <div>
        <label className="block font-bold text-sm mb-1">LLM Model</label>
        <select
          value={llm}
          onChange={(e) => setLlm(e.target.value)}
          className="brutal-select"
        >
          {LLM_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.name} ({opt.provider})
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-3">
        <motion.button
          onClick={handleSave}
          disabled={!canSave}
          className={`brutal-btn flex-1 ${canSave ? "bg-brutGreen" : "bg-gray-200 opacity-50 cursor-not-allowed"}`}
          whileTap={canSave ? { scale: 0.95 } : {}}
        >
          {initial ? "Save Changes" : "Add Agent"} ✓
        </motion.button>
        <motion.button
          onClick={onCancel}
          className="brutal-btn bg-white"
          whileTap={{ scale: 0.95 }}
        >
          Cancel
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function AgentsStep() {
  const { agents, addAgent, updateAgent, removeAgent, setStep } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [editingAgent, setEditingAgent] = useState<AgentConfig | null>(null);

  const handleSave = (agent: AgentConfig) => {
    if (editingAgent) {
      updateAgent(agent.id, agent);
    } else {
      addAgent(agent);
    }
    setShowForm(false);
    setEditingAgent(null);
  };

  const handleEdit = (agent: AgentConfig) => {
    setEditingAgent(agent);
    setShowForm(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Build Your Agents 🤖</h2>
        <p className="text-gray-600 font-mono text-sm">
          Create the AI agents that will work together in your crew
        </p>
      </div>

      <AnimatePresence mode="popLayout">
        {agents.length > 0 && (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence>
              {agents.map((agent) => (
                <AgentCard
                  key={agent.id}
                  agent={agent}
                  onEdit={() => handleEdit(agent)}
                  onRemove={() => removeAgent(agent.id)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {agents.length === 0 && !showForm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 border-3 border-dashed border-gray-300 rounded-xl"
        >
          <span className="text-5xl block mb-3">🤷</span>
          <p className="font-bold text-gray-500">No agents yet!</p>
          <p className="text-sm text-gray-400 font-mono">Click below to create your first agent</p>
        </motion.div>
      )}

      <AnimatePresence>
        {showForm && (
          <AgentForm
            initial={editingAgent ?? undefined}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditingAgent(null); }}
          />
        )}
      </AnimatePresence>

      {!showForm && (
        <div className="flex justify-center">
          <motion.button
            onClick={() => { setEditingAgent(null); setShowForm(true); }}
            className="brutal-btn bg-brutPink text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            + Add Agent
          </motion.button>
        </div>
      )}

      <div className="flex justify-between pt-4">
        <motion.button
          onClick={() => setStep("framework")}
          className="brutal-btn bg-white"
          whileTap={{ scale: 0.95 }}
        >
          ← Back
        </motion.button>
        <motion.button
          onClick={() => agents.length > 0 && setStep("tasks")}
          disabled={agents.length === 0}
          className={`brutal-btn text-lg ${agents.length > 0 ? "bg-brutYellow" : "bg-gray-200 opacity-50 cursor-not-allowed"}`}
          whileTap={agents.length > 0 ? { scale: 0.95 } : {}}
        >
          Next: Create Tasks →
        </motion.button>
      </div>
    </motion.div>
  );
}
