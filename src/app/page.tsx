"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/store/useStore";
import StepIndicator from "@/components/StepIndicator";
import FrameworkStep from "@/components/FrameworkStep";
import AgentsStep from "@/components/AgentsStep";
import TasksStep from "@/components/TasksStep";
import ReviewStep from "@/components/ReviewStep";
import ExportStep from "@/components/ExportStep";
import { FloatingParticles, RobotCharacter, GearCharacter, StarCharacter, BoltCharacter } from "@/components/Characters";

export default function Home() {
  const { currentStep, setStep, reset } = useStore();

  const renderStep = () => {
    switch (currentStep) {
      case "framework":
        return <FrameworkStep key="framework" />;
      case "agents":
        return <AgentsStep key="agents" />;
      case "tasks":
        return <TasksStep key="tasks" />;
      case "review":
        return <ReviewStep key="review" />;
      case "export":
        return <ExportStep key="export" />;
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden">
      <FloatingParticles />

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b-3 border-brutDark bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <motion.div
              className="flex items-center gap-3 cursor-pointer"
              onClick={reset}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <RobotCharacter size={40} />
              <div>
                <h1 className="text-xl font-bold leading-tight">Agent Creator</h1>
                <p className="text-[10px] font-mono text-gray-500 leading-tight">
                  build your AI crew
                </p>
              </div>
            </motion.div>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2">
                <GearCharacter size={24} />
                <StarCharacter size={20} />
                <BoltCharacter size={22} />
              </div>
              <motion.button
                onClick={reset}
                className="brutal-btn bg-brutRed text-white text-xs py-2 px-4"
                whileTap={{ scale: 0.95 }}
              >
                Start Over
              </motion.button>
            </div>
          </div>
        </header>

        {/* Step Indicator */}
        <div className="max-w-6xl mx-auto px-4 pt-6">
          <StepIndicator currentStep={currentStep} onStepClick={setStep} />
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto px-4 pb-16">
          <AnimatePresence mode="wait">
            {renderStep()}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <footer className="border-t-3 border-brutDark bg-white/80 backdrop-blur-sm py-4 mt-8">
          <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
            <p className="text-xs font-mono text-gray-500">
              Built with Next.js, Tailwind, & Framer Motion
            </p>
            <div className="flex items-center gap-2">
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="text-sm"
              >
                ⚙️
              </motion.span>
              <span className="text-xs font-mono text-gray-500">
                CrewAI & AutoGen
              </span>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
