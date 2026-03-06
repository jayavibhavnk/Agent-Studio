"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/store/useStore";
import { TaskConfig } from "@/types";

function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

function TaskCard({
  task,
  agentName,
  agentEmoji,
  index,
  onEdit,
  onRemove,
}: {
  task: TaskConfig;
  agentName: string;
  agentEmoji: string;
  index: number;
  onEdit: () => void;
  onRemove: () => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white border-3 border-brutDark rounded-xl p-5 shadow-brutal relative"
    >
      <motion.button
        onClick={onRemove}
        className="absolute -top-2 -right-2 w-7 h-7 bg-brutRed border-2 border-brutDark rounded-full flex items-center justify-center text-white text-xs font-bold hover:scale-110 transition-transform"
        whileTap={{ scale: 0.9 }}
      >
        ✕
      </motion.button>
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 bg-brutYellow border-2 border-brutDark rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
          {index + 1}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm line-clamp-2">{task.description}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="px-2 py-1 bg-brutBlue/30 border border-brutDark rounded text-[10px] font-bold">
              {agentEmoji} {agentName}
            </span>
          </div>
          {task.expectedOutput && (
            <p className="mt-2 text-xs font-mono text-gray-500 line-clamp-1">
              Output: {task.expectedOutput}
            </p>
          )}
        </div>
      </div>
      <motion.button
        onClick={onEdit}
        className="mt-3 w-full brutal-btn bg-brutCream text-xs py-2"
        whileTap={{ scale: 0.95 }}
      >
        Edit Task
      </motion.button>
    </motion.div>
  );
}

function TaskForm({
  initial,
  onSave,
  onCancel,
}: {
  initial?: TaskConfig;
  onSave: (task: TaskConfig) => void;
  onCancel: () => void;
}) {
  const { agents } = useStore();
  const [description, setDescription] = useState(initial?.description ?? "");
  const [expectedOutput, setExpectedOutput] = useState(initial?.expectedOutput ?? "");
  const [agentId, setAgentId] = useState(initial?.agentId ?? (agents[0]?.id ?? ""));

  const canSave = description.trim() && agentId;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white border-3 border-brutDark rounded-xl p-6 shadow-brutal-lg space-y-4"
    >
      <h3 className="text-xl font-bold">
        {initial ? "Edit Task ✏️" : "New Task 📋"}
      </h3>

      <div>
        <label className="block font-bold text-sm mb-1">Task Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What should this task accomplish?"
          rows={3}
          className="brutal-input resize-none"
        />
      </div>

      <div>
        <label className="block font-bold text-sm mb-1">Expected Output</label>
        <input
          type="text"
          value={expectedOutput}
          onChange={(e) => setExpectedOutput(e.target.value)}
          placeholder="e.g. A detailed report, A list of recommendations..."
          className="brutal-input"
        />
      </div>

      <div>
        <label className="block font-bold text-sm mb-1">Assign to Agent</label>
        <select
          value={agentId}
          onChange={(e) => setAgentId(e.target.value)}
          className="brutal-select"
        >
          <option value="">Select an agent...</option>
          {agents.map((a) => (
            <option key={a.id} value={a.id}>
              {a.emoji} {a.name} ({a.role === "custom" ? a.customRole : a.role})
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-3">
        <motion.button
          onClick={() => canSave && onSave({ id: initial?.id ?? generateId(), description, expectedOutput, agentId })}
          disabled={!canSave}
          className={`brutal-btn flex-1 ${canSave ? "bg-brutGreen" : "bg-gray-200 opacity-50 cursor-not-allowed"}`}
          whileTap={canSave ? { scale: 0.95 } : {}}
        >
          {initial ? "Save Changes" : "Add Task"} ✓
        </motion.button>
        <motion.button onClick={onCancel} className="brutal-btn bg-white" whileTap={{ scale: 0.95 }}>
          Cancel
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function TasksStep() {
  const { tasks, agents, addTask, updateTask, removeTask, setStep, process, setProcess } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskConfig | null>(null);

  const handleSave = (task: TaskConfig) => {
    if (editingTask) {
      updateTask(task.id, task);
    } else {
      addTask(task);
    }
    setShowForm(false);
    setEditingTask(null);
  };

  const getAgentInfo = (agentId: string) => {
    const agent = agents.find((a) => a.id === agentId);
    return { name: agent?.name ?? "Unassigned", emoji: agent?.emoji ?? "❓" };
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Define Tasks 📝</h2>
        <p className="text-gray-600 font-mono text-sm">
          Create tasks and assign them to your agents
        </p>
      </div>

      <div className="max-w-md mx-auto">
        <label className="block font-bold text-sm mb-2">Process Type</label>
        <div className="flex gap-3">
          {(["sequential", "hierarchical"] as const).map((p) => (
            <motion.button
              key={p}
              onClick={() => setProcess(p)}
              className={`
                flex-1 brutal-btn text-sm capitalize
                ${process === p ? "bg-brutYellow" : "bg-white"}
              `}
              whileTap={{ scale: 0.95 }}
            >
              {p === "sequential" ? "📏" : "🏛️"} {p}
            </motion.button>
          ))}
        </div>
        <p className="text-xs font-mono text-gray-500 mt-1">
          {process === "sequential"
            ? "Tasks run one after another in order"
            : "A manager agent delegates tasks dynamically"}
        </p>
      </div>

      <AnimatePresence mode="popLayout">
        {tasks.length > 0 && (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence>
              {tasks.map((task, i) => {
                const info = getAgentInfo(task.agentId);
                return (
                  <TaskCard
                    key={task.id}
                    task={task}
                    agentName={info.name}
                    agentEmoji={info.emoji}
                    index={i}
                    onEdit={() => { setEditingTask(task); setShowForm(true); }}
                    onRemove={() => removeTask(task.id)}
                  />
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {tasks.length === 0 && !showForm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 border-3 border-dashed border-gray-300 rounded-xl"
        >
          <span className="text-5xl block mb-3">📋</span>
          <p className="font-bold text-gray-500">No tasks yet!</p>
          <p className="text-sm text-gray-400 font-mono">Add tasks for your agents to work on</p>
        </motion.div>
      )}

      <AnimatePresence>
        {showForm && (
          <TaskForm
            initial={editingTask ?? undefined}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditingTask(null); }}
          />
        )}
      </AnimatePresence>

      {!showForm && (
        <div className="flex justify-center">
          <motion.button
            onClick={() => { setEditingTask(null); setShowForm(true); }}
            className="brutal-btn bg-brutOrange text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            + Add Task
          </motion.button>
        </div>
      )}

      <div className="flex justify-between pt-4">
        <motion.button onClick={() => setStep("agents")} className="brutal-btn bg-white" whileTap={{ scale: 0.95 }}>
          ← Back
        </motion.button>
        <motion.button
          onClick={() => tasks.length > 0 && setStep("review")}
          disabled={tasks.length === 0}
          className={`brutal-btn text-lg ${tasks.length > 0 ? "bg-brutYellow" : "bg-gray-200 opacity-50 cursor-not-allowed"}`}
          whileTap={tasks.length > 0 ? { scale: 0.95 } : {}}
        >
          Next: Review →
        </motion.button>
      </div>
    </motion.div>
  );
}
