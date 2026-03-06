"use client";

import { motion } from "framer-motion";
import { Framework } from "@/types";
import { useStore } from "@/store/useStore";
import { RobotCharacter } from "./Characters";

export default function FrameworkStep() {
  const { framework, setFramework, crewName, setCrewName, crewDescription, setCrewDescription, setStep } = useStore();

  const frameworks: { id: Framework; name: string; tagline: string; color: string; features: string[] }[] = [
    {
      id: "crewai",
      name: "CrewAI",
      tagline: "Role-playing AI agents that work together",
      color: "bg-brutBlue",
      features: ["Role-based agents", "Sequential & hierarchical", "Built-in tools", "Easy to learn"],
    },
    {
      id: "autogen",
      name: "AutoGen",
      tagline: "Microsoft's multi-agent conversation framework",
      color: "bg-brutPurple",
      features: ["Conversational agents", "Group chat patterns", "Code execution", "Highly flexible"],
    },
  ];

  const canProceed = framework && crewName.trim().length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="text-center space-y-3">
        <div className="flex justify-center">
          <RobotCharacter size={80} />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold">
          Pick your framework
        </h2>
        <p className="text-gray-600 font-mono text-sm max-w-lg mx-auto">
          Choose between CrewAI or AutoGen to power your AI agents. Both are awesome!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {frameworks.map((fw) => (
          <motion.button
            key={fw.id}
            onClick={() => setFramework(fw.id)}
            className={`
              relative p-6 border-3 border-brutDark rounded-xl text-left
              transition-all duration-200
              ${framework === fw.id ? `${fw.color} shadow-brutal-lg scale-[1.02]` : "bg-white shadow-brutal hover:shadow-brutal-lg"}
            `}
            whileHover={{ scale: framework === fw.id ? 1.02 : 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            {framework === fw.id && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-3 -right-3 w-8 h-8 bg-brutGreen border-3 border-brutDark rounded-full flex items-center justify-center text-sm font-bold"
              >
                ✓
              </motion.div>
            )}
            <h3 className="text-2xl font-bold mb-1">{fw.name}</h3>
            <p className="text-sm text-gray-600 font-mono mb-4">{fw.tagline}</p>
            <div className="flex flex-wrap gap-2">
              {fw.features.map((f) => (
                <span
                  key={f}
                  className="px-3 py-1 bg-white/70 border-2 border-brutDark rounded-full text-xs font-bold"
                >
                  {f}
                </span>
              ))}
            </div>
          </motion.button>
        ))}
      </div>

      <div className="max-w-xl mx-auto space-y-4">
        <div>
          <label className="block font-bold text-sm mb-2">
            Name your crew ✨
          </label>
          <input
            type="text"
            value={crewName}
            onChange={(e) => setCrewName(e.target.value)}
            placeholder="e.g. Research Squad, Content Machine..."
            className="brutal-input"
          />
        </div>
        <div>
          <label className="block font-bold text-sm mb-2">
            What will it do? (optional)
          </label>
          <textarea
            value={crewDescription}
            onChange={(e) => setCrewDescription(e.target.value)}
            placeholder="Describe what your crew of agents will accomplish..."
            rows={3}
            className="brutal-input resize-none"
          />
        </div>
      </div>

      <div className="flex justify-center">
        <motion.button
          onClick={() => canProceed && setStep("agents")}
          disabled={!canProceed}
          className={`brutal-btn text-lg ${canProceed ? "bg-brutYellow" : "bg-gray-200 opacity-50 cursor-not-allowed"}`}
          whileHover={canProceed ? { scale: 1.05 } : {}}
          whileTap={canProceed ? { scale: 0.95 } : {}}
        >
          Next: Create Agents →
        </motion.button>
      </div>
    </motion.div>
  );
}
