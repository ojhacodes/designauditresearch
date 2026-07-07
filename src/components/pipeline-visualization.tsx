"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Terminal, 
  Cpu, 
  Code2, 
  Camera, 
  FileJson, 
  CheckSquare, 
  BarChart4, 
  Award, 
  ArrowRight
} from "lucide-react";

interface PipelineStep {
  id: string;
  label: string;
  icon: any;
  shortDesc: string;
  detailedDesc: string;
  metric?: string;
}

const steps: PipelineStep[] = [
  {
    id: "prompt",
    label: "Prompt",
    icon: Terminal,
    shortDesc: "Structuring instructions",
    detailedDesc: "Carefully designed UI system prompts including layout guidelines, component requests, styling rules, and constraints (e.g., standard vs. chain-of-thought vs. system-driven prompting).",
    metric: "3 Prompt Strategies"
  },
  {
    id: "llm",
    label: "LLM",
    icon: Cpu,
    shortDesc: "UI generation models",
    detailedDesc: "Executing inference across tested models (GPT OSS 120B, Llama 7B, and Gemini 3.5 Flash) to synthesize functional frontend code.",
    metric: "3 Evaluation Models"
  },
  {
    id: "html",
    label: "HTML/CSS",
    icon: Code2,
    shortDesc: "Synthesized source code",
    detailedDesc: "Generated production-grade markup containing Tailwind CSS, inline styling, or semantic HTML tags defining layout, color hierarchies, and visual components.",
    metric: "42 Unique Interfaces"
  },
  {
    id: "screenshot",
    label: "Screenshot",
    icon: Camera,
    shortDesc: "Visual rendering",
    detailedDesc: "Automated rendering of the generated code inside a headless browser environment to capture identical high-resolution visual screenshots for layout evaluation.",
    metric: "100% Render Rate"
  },
  {
    id: "metadata",
    label: "Metadata",
    icon: FileJson,
    shortDesc: "Code telemetry",
    detailedDesc: "Extracting design tokens, DOM element counts, CSS rule weights, and responsive layout configurations directly from the code markup.",
    metric: "12 Telemetry Points"
  },
  {
    id: "annotation",
    label: "Annotation",
    icon: CheckSquare,
    shortDesc: "Expert evaluation",
    detailedDesc: "Rigorous manual audit by human design experts grading the layouts based on 15 visual usability heuristics and human-centered design principles.",
    metric: "630 Expert Evaluations"
  },
  {
    id: "statistics",
    label: "Statistics",
    icon: BarChart4,
    shortDesc: "Violation counting",
    detailedDesc: "Computing statistical significance, violation frequencies, and performance distributions across models, prompt types, and design domains.",
    metric: "95% Conf. Interval"
  },
  {
    id: "benchmark",
    label: "Benchmark",
    icon: Award,
    shortDesc: "Standardized indices",
    detailedDesc: "Publishing final design usability index scores to rank and benchmark LLM interface generation capability on standardized criteria.",
    metric: "Global Usability Rank"
  }
];

export default function PipelineVisualization() {
  const [activeStep, setActiveStep] = useState<PipelineStep | null>(null);
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);

  const displayedStep = activeStep || steps[0];

  return (
    <div className="w-full font-geist my-8">
      {/* Desktop Pipeline Flow */}
      <div className="hidden lg:block relative mb-12">
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-border-warm -translate-y-1/2 z-0" />
        
        <div className="relative z-10 flex justify-between items-center w-full px-4">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isHovered = hoveredStep === step.id;
            const isActive = displayedStep.id === step.id;
            
            return (
              <div 
                key={step.id} 
                className="flex items-center flex-1 last:flex-initial"
              >
                {/* Node Button */}
                <div 
                  className="flex flex-col items-center cursor-pointer group"
                  onMouseEnter={() => {
                    setHoveredStep(step.id);
                    setActiveStep(step);
                  }}
                  onMouseLeave={() => {
                    setHoveredStep(null);
                  }}
                >
                  <motion.div 
                    animate={{
                      scale: isActive ? 1.08 : isHovered ? 1.05 : 1,
                      backgroundColor: isActive ? "var(--foreground)" : "var(--background)",
                      borderColor: isActive ? "var(--foreground)" : "var(--border-color)",
                    }}
                    transition={{ duration: 0.2 }}
                    className="w-12 h-12 rounded-full border flex items-center justify-center shadow-xs"
                  >
                    <Icon 
                      className={`w-5 h-5 transition-colors duration-150 ${
                        isActive 
                          ? "text-bg-warm dark:text-stone-900" 
                          : "text-stone-500 group-hover:text-stone-100"
                      }`}
                    />
                  </motion.div>
                  
                  {/* Step Label */}
                  <span className={`mt-3 text-xs font-ibm uppercase tracking-wider font-semibold transition-colors duration-150 ${
                    isActive 
                      ? "text-stone-100 font-bold" 
                      : "text-stone-500 group-hover:text-stone-300"
                  }`}>
                    {step.label}
                  </span>
                  <span className="text-[10px] text-stone-500 mt-1 max-w-[90px] text-center leading-tight">
                    {step.shortDesc}
                  </span>
                </div>

                {/* Arrow Connector (except last) */}
                {idx < steps.length - 1 && (
                  <div className="flex-grow flex justify-center items-center h-4 relative">
                    <motion.div 
                      animate={{
                        x: [0, 6, 0],
                        opacity: hoveredStep === step.id ? [0.4, 1, 0.4] : 0.4
                      }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 1.5,
                        ease: "easeInOut"
                      }}
                    >
                      <ArrowRight className="w-4 h-4 text-stone-600" />
                    </motion.div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile / Tablet Vertical Stepper */}
      <div className="lg:hidden flex flex-col space-y-6 mb-8 px-2">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isActive = displayedStep.id === step.id;
          
          return (
            <div 
              key={step.id} 
              className="flex items-start space-x-4 cursor-pointer"
              onClick={() => setActiveStep(step)}
            >
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
                  isActive 
                    ? "bg-text-charcoal border-text-charcoal text-bg-warm dark:text-stone-900" 
                    : "bg-bg-warm border-border-warm text-stone-405"
                }`}>
                  <Icon className="w-4.5 h-4.5" />
                </div>
                {idx < steps.length - 1 && (
                  <div className="w-[1px] h-10 bg-border-warm my-1" />
                )}
              </div>
              <div className="flex-1 pt-1">
                <h4 className={`text-sm font-semibold font-ibm tracking-wide uppercase ${
                  isActive ? "text-stone-100" : "text-stone-500"
                }`}>
                  {step.label}
                </h4>
                <p className="text-xs text-stone-500 mt-0.5">{step.shortDesc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Step Detail Explanation Panel */}
      <div className="w-full bg-card-bg border border-border-warm p-6 md:p-8 rounded-sm shadow-xs min-h-[170px] flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-stone-800/80 pb-3 mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-1.5 bg-stone-800/70 text-stone-300 rounded-sm">
                {(() => {
                  const Icon = displayedStep.icon;
                  return <Icon className="w-4.5 h-4.5" />;
                })()}
              </div>
              <h3 className="text-md font-ibm font-bold tracking-tight text-stone-100 uppercase">
                {displayedStep.label} Stage
              </h3>
            </div>
            {displayedStep.metric && (
              <span className="text-[10px] md:text-xs font-ibm font-medium text-stone-400 bg-stone-800/40 border border-stone-700/40 px-2 py-0.5 rounded-full">
                {displayedStep.metric}
              </span>
            )}
          </div>
          
          <motion.div
            key={displayedStep.id}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="text-stone-400 text-sm md:text-[15px] leading-relaxed max-w-4xl font-geist"
          >
            {displayedStep.detailedDesc}
          </motion.div>
        </div>
        
        <div className="mt-4 pt-3 border-t border-stone-800/80 text-[10px] text-stone-550 flex items-center">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-stone-600 mr-2 animate-pulse"></span>
          <span>Hover or tap different stages above to explore structural workflow telemetry.</span>
        </div>
      </div>
    </div>
  );
}
