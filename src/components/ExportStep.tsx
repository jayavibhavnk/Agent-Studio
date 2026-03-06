"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/store/useStore";
import { generateCode } from "@/lib/generateCode";
import { BoltCharacter, RobotCharacter } from "./Characters";

export default function ExportStep() {
  const { getCrewConfig, generatedCode, setGeneratedCode, isGenerating, setIsGenerating, setStep, framework } = useStore();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"code" | "instructions">("code");
  const [useAI, setUseAI] = useState(false);

  const generate = useCallback(async () => {
    setIsGenerating(true);
    const config = getCrewConfig();
    const baseCode = generateCode(config);

    if (useAI) {
      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ config, baseCode }),
        });
        const data = await res.json();
        if (data.code && !data.fallback) {
          setGeneratedCode(data.code);
          setIsGenerating(false);
          return;
        }
      } catch {
        // fall through to local generation
      }
    }

    setTimeout(() => {
      setGeneratedCode(baseCode);
      setIsGenerating(false);
    }, 800);
  }, [getCrewConfig, setGeneratedCode, setIsGenerating, useAI]);

  useEffect(() => {
    if (!generatedCode) generate();
  }, [generatedCode, generate]);

  const handleCopy = async () => {
    if (generatedCode) {
      await navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!generatedCode) return;
    const blob = new Blob([generatedCode], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${useStore.getState().crewName.replace(/\s+/g, "_").toLowerCase() || "crew"}_${framework}.py`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const instructions = framework === "crewai"
    ? [
        { step: "1", text: "Install CrewAI:", code: "pip install crewai crewai-tools" },
        { step: "2", text: "Set your API key:", code: 'export OPENAI_API_KEY="your-key-here"' },
        { step: "3", text: "Save the generated code to a file", code: "# Save as my_crew.py" },
        { step: "4", text: "Run your crew:", code: "python my_crew.py" },
      ]
    : [
        { step: "1", text: "Install AutoGen:", code: "pip install pyautogen" },
        { step: "2", text: "Set your API key:", code: 'export OPENAI_API_KEY="your-key-here"' },
        { step: "3", text: "Save the generated code to a file", code: "# Save as my_agents.py" },
        { step: "4", text: "Run your agents:", code: "python my_agents.py" },
      ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <div className="flex justify-center items-center gap-3">
          <BoltCharacter size={30} />
          <h2 className="text-3xl font-bold">Your Code is Ready! 🚀</h2>
          <BoltCharacter size={30} />
        </div>
        <p className="text-gray-600 font-mono text-sm">
          Copy, download, or regenerate your agent code
        </p>
      </div>

      <AnimatePresence mode="wait">
        {isGenerating ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-16"
          >
            <RobotCharacter size={100} className="mx-auto mb-4" />
            <motion.p
              className="font-bold text-xl"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              Generating your code...
            </motion.p>
            <motion.div
              className="w-48 h-3 bg-white border-2 border-brutDark rounded-full mx-auto mt-4 overflow-hidden"
            >
              <motion.div
                className="h-full bg-brutGreen"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5 }}
              />
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="code"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="flex gap-2 justify-center flex-wrap">
              {(["code", "instructions"] as const).map((tab) => (
                <motion.button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`brutal-btn text-sm capitalize ${activeTab === tab ? "bg-brutYellow" : "bg-white"}`}
                  whileTap={{ scale: 0.95 }}
                >
                  {tab === "code" ? "💻" : "📖"} {tab}
                </motion.button>
              ))}
              <motion.button
                onClick={() => setUseAI(!useAI)}
                className={`brutal-btn text-sm ${useAI ? "bg-brutPurple text-white" : "bg-white"}`}
                whileTap={{ scale: 0.95 }}
              >
                ✨ {useAI ? "AI Enhanced: ON" : "AI Enhanced: OFF"}
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "code" ? (
                <motion.div
                  key="code-panel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="relative bg-brutDark border-3 border-brutDark rounded-xl overflow-hidden shadow-brutal-lg">
                    <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b-2 border-gray-600">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-brutRed" />
                        <div className="w-3 h-3 rounded-full bg-brutYellow" />
                        <div className="w-3 h-3 rounded-full bg-brutGreen" />
                      </div>
                      <span className="text-gray-400 text-xs font-mono">
                        {framework === "crewai" ? "crew.py" : "agents.py"}
                      </span>
                      <div className="flex gap-2">
                        <motion.button
                          onClick={handleCopy}
                          className="px-3 py-1 bg-gray-700 text-white text-xs rounded border border-gray-500 hover:bg-gray-600 transition-colors"
                          whileTap={{ scale: 0.95 }}
                        >
                          {copied ? "Copied! ✓" : "Copy"}
                        </motion.button>
                        <motion.button
                          onClick={handleDownload}
                          className="px-3 py-1 bg-brutGreen text-brutDark text-xs rounded border border-gray-500 font-bold hover:bg-green-300 transition-colors"
                          whileTap={{ scale: 0.95 }}
                        >
                          Download
                        </motion.button>
                      </div>
                    </div>
                    <pre className="p-4 overflow-x-auto text-sm text-green-300 font-mono max-h-[500px] overflow-y-auto leading-relaxed">
                      <code>{generatedCode}</code>
                    </pre>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="instructions-panel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  {instructions.map((inst, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white border-3 border-brutDark rounded-xl p-4 shadow-brutal"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-brutOrange border-2 border-brutDark rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                          {inst.step}
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-sm">{inst.text}</p>
                          <code className="block mt-1 px-3 py-2 bg-brutDark text-green-300 text-xs rounded-lg font-mono">
                            {inst.code}
                          </code>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between pt-4">
        <motion.button onClick={() => setStep("review")} className="brutal-btn bg-white" whileTap={{ scale: 0.95 }}>
          ← Back
        </motion.button>
        <motion.button
          onClick={() => { setGeneratedCode(null); generate(); }}
          className="brutal-btn bg-brutPurple"
          whileTap={{ scale: 0.95 }}
        >
          🔄 Regenerate
        </motion.button>
      </div>
    </motion.div>
  );
}
