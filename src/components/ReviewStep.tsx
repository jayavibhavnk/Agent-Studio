"use client";

import { motion } from "framer-motion";
import { useStore } from "@/store/useStore";
import { GearCharacter, StarCharacter } from "./Characters";

export default function ReviewStep() {
  const { agents, tasks, crewName, crewDescription, framework, process, setStep } = useStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <div className="flex justify-center gap-3 items-center">
          <StarCharacter size={35} />
          <h2 className="text-3xl font-bold">Review Your Crew 👀</h2>
          <GearCharacter size={35} />
        </div>
        <p className="text-gray-600 font-mono text-sm">
          Everything look good? Let&apos;s generate your code!
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-brutYellow border-3 border-brutDark rounded-xl p-5 shadow-brutal"
        >
          <h3 className="font-bold text-lg mb-2">Crew Info</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="font-bold">Name:</span> {crewName}
            </div>
            <div>
              <span className="font-bold">Framework:</span>{" "}
              <span className="px-2 py-0.5 bg-white border-2 border-brutDark rounded text-xs font-bold uppercase">
                {framework}
              </span>
            </div>
            <div>
              <span className="font-bold">Process:</span>{" "}
              <span className="capitalize">{process}</span>
            </div>
            <div>
              <span className="font-bold">Agents:</span> {agents.length}
            </div>
          </div>
          {crewDescription && (
            <p className="mt-2 text-sm font-mono text-gray-700">{crewDescription}</p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white border-3 border-brutDark rounded-xl p-5 shadow-brutal"
        >
          <h3 className="font-bold text-lg mb-3">Agents ({agents.length})</h3>
          <div className="space-y-3">
            {agents.map((agent, i) => (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className={`${agent.color} border-2 border-brutDark rounded-lg p-3 flex items-center gap-3`}
              >
                <span className="text-2xl">{agent.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm">{agent.name}</p>
                  <p className="text-xs text-gray-700 capitalize">
                    {agent.role === "custom" ? agent.customRole : agent.role} · {agent.llm}
                  </p>
                </div>
                <div className="flex gap-1">
                  {agent.tools.slice(0, 3).map((t) => (
                    <span key={t} className="px-1.5 py-0.5 bg-white/60 border border-brutDark rounded text-[9px] font-bold">
                      {t}
                    </span>
                  ))}
                  {agent.tools.length > 3 && (
                    <span className="text-[9px] font-bold">+{agent.tools.length - 3}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white border-3 border-brutDark rounded-xl p-5 shadow-brutal"
        >
          <h3 className="font-bold text-lg mb-3">Tasks ({tasks.length})</h3>
          <div className="space-y-2">
            {tasks.map((task, i) => {
              const agent = agents.find((a) => a.id === task.agentId);
              return (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-start gap-3 p-3 bg-brutCream border-2 border-brutDark rounded-lg"
                >
                  <div className="w-7 h-7 bg-brutOrange border-2 border-brutDark rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold line-clamp-2">{task.description}</p>
                    <p className="text-[10px] font-mono text-gray-500 mt-1">
                      → {agent?.emoji} {agent?.name ?? "Unassigned"}
                      {task.expectedOutput && ` · Output: ${task.expectedOutput}`}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <div className="flex justify-between pt-4">
        <motion.button onClick={() => setStep("tasks")} className="brutal-btn bg-white" whileTap={{ scale: 0.95 }}>
          ← Back
        </motion.button>
        <motion.button
          onClick={() => setStep("export")}
          className="brutal-btn bg-brutGreen text-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Generate Code 🚀
        </motion.button>
      </div>
    </motion.div>
  );
}
