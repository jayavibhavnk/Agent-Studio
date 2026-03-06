"use client";

import { motion } from "framer-motion";
import { BuilderStep } from "@/types";

const STEPS: { key: BuilderStep; label: string; icon: string }[] = [
  { key: "framework", label: "Framework", icon: "🏗️" },
  { key: "agents", label: "Agents", icon: "🤖" },
  { key: "tasks", label: "Tasks", icon: "📝" },
  { key: "review", label: "Review", icon: "👀" },
  { key: "export", label: "Export", icon: "🚀" },
];

interface StepIndicatorProps {
  currentStep: BuilderStep;
  onStepClick: (step: BuilderStep) => void;
}

export default function StepIndicator({ currentStep, onStepClick }: StepIndicatorProps) {
  const currentIndex = STEPS.findIndex((s) => s.key === currentStep);

  return (
    <div className="flex items-center justify-center gap-2 md:gap-4 mb-8">
      {STEPS.map((step, index) => {
        const isActive = step.key === currentStep;
        const isCompleted = index < currentIndex;
        const isClickable = index <= currentIndex;

        return (
          <div key={step.key} className="flex items-center gap-2 md:gap-4">
            <motion.button
              onClick={() => isClickable && onStepClick(step.key)}
              className={`
                relative flex items-center gap-2 px-3 py-2 md:px-5 md:py-3 border-3 border-brutDark rounded-xl
                font-bold text-xs md:text-sm transition-colors
                ${isActive ? "bg-brutYellow shadow-brutal" : ""}
                ${isCompleted ? "bg-brutGreen shadow-brutal-hover" : ""}
                ${!isActive && !isCompleted ? "bg-white opacity-50" : ""}
                ${isClickable ? "cursor-pointer" : "cursor-not-allowed"}
              `}
              whileHover={isClickable ? { scale: 1.05 } : {}}
              whileTap={isClickable ? { scale: 0.95 } : {}}
            >
              <span className="text-base md:text-lg">{step.icon}</span>
              <span className="hidden md:inline">{step.label}</span>
              {isCompleted && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-5 h-5 bg-brutGreen border-2 border-brutDark rounded-full flex items-center justify-center text-[10px]"
                >
                  ✓
                </motion.span>
              )}
            </motion.button>
            {index < STEPS.length - 1 && (
              <div
                className={`w-4 md:w-8 h-[3px] ${
                  isCompleted ? "bg-brutGreen" : "bg-gray-300"
                } border border-brutDark`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
