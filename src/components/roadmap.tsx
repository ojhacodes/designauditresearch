"use client";

import { ArrowDown } from "lucide-react";

interface RoadmapNode {
  title: string;
  subtitle: string;
  description: string;
  status: "Completed" | "In Progress" | "Planned";
}

const roadmapNodes: RoadmapNode[] = [
  {
    title: "Paper 1 (Current)",
    subtitle: "Static Usability Benchmarks",
    description: "Auditing layout alignment, visual hierarchy, consistency, and basic structural design heuristics on single-view LLM generated user interfaces.",
    status: "Completed"
  },
  {
    title: "Paper 2",
    subtitle: "Dynamic Actionable Auditing",
    description: "Evaluating dynamic user transitions, modal states, input feedback loops, and multi-step workflows of generated application frontends.",
    status: "In Progress"
  },
  {
    title: "Paper 3",
    subtitle: "Co-Creation Efficiency Studies",
    description: "Conducting controlled lab studies measuring human designers paired with LLM generators to test visual workflow velocity and friction.",
    status: "Planned"
  },
  {
    title: "Automated DesignAudit",
    subtitle: "Standardized Linting Engine",
    description: "Deploying a real-time web extension that automatically checks page markup and screenshot visuals against our benchmarked rules.",
    status: "Planned"
  }
];

export default function Roadmap() {
  return (
    <div className="w-full font-geist my-8">
      {/* Desktop Roadmap */}
      <div className="hidden lg:grid grid-cols-4 gap-4 relative">
        {roadmapNodes.map((node, idx) => {
          const isCompleted = node.status === "Completed";
          const isInProgress = node.status === "In Progress";
          
          return (
            <div key={idx} className="relative flex flex-col h-full">
              {/* Connector line (except last item) */}
              {idx < roadmapNodes.length - 1 && (
                <div className="absolute top-10 -right-2.5 w-5 h-[1px] bg-border-warm z-0 theme-transition" />
              )}
              
              <div 
                className={`bg-card-bg border p-6 rounded-sm shadow-xs flex-1 flex flex-col justify-between z-10 transition-colors duration-250 theme-transition ${
                  isCompleted 
                    ? "border-stone-400/80 dark:border-stone-500" 
                    : isInProgress 
                      ? "border-stone-300 dark:border-stone-750 border-dashed" 
                      : "border-border-warm"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-ibm uppercase tracking-wider font-bold text-stone-450 dark:text-stone-500">
                      {node.title}
                    </span>
                    <span className={`text-[9px] font-ibm font-medium px-2 py-0.5 rounded-full border theme-transition ${
                      isCompleted 
                        ? "bg-stone-100 dark:bg-stone-850 text-stone-800 dark:text-stone-300 border-stone-200 dark:border-stone-700" 
                        : isInProgress 
                          ? "bg-amber-50/60 dark:bg-amber-950/20 text-amber-850 dark:text-amber-400 border-amber-200/50 dark:border-amber-900/30" 
                          : "bg-stone-50/50 dark:bg-stone-900/40 text-stone-400 dark:text-stone-500 border-stone-100 dark:border-stone-800/40"
                    }`}>
                      {node.status}
                    </span>
                  </div>
                  <h3 className="text-sm font-ibm font-bold text-stone-900 dark:text-stone-100 leading-tight">
                    {node.subtitle}
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-3 leading-relaxed">
                    {node.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile / Tablet Roadmap */}
      <div className="lg:hidden flex flex-col space-y-4">
        {roadmapNodes.map((node, idx) => {
          const isCompleted = node.status === "Completed";
          const isInProgress = node.status === "In Progress";
          
          return (
            <div key={idx} className="flex flex-col">
              <div 
                className={`bg-card-bg border p-5 rounded-sm shadow-xs flex flex-col justify-between transition-colors duration-250 theme-transition ${
                  isCompleted 
                    ? "border-stone-400/80 dark:border-stone-500" 
                    : isInProgress 
                      ? "border-stone-300 dark:border-stone-750 border-dashed" 
                      : "border-border-warm"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-ibm uppercase tracking-wider font-bold text-stone-450 dark:text-stone-550">
                    {node.title}
                  </span>
                  <span className={`text-[9px] font-ibm font-medium px-2 py-0.5 rounded-full border theme-transition ${
                    isCompleted 
                      ? "bg-stone-50 dark:bg-stone-850 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700" 
                      : isInProgress 
                        ? "bg-amber-50/60 dark:bg-amber-950/20 text-amber-800 dark:text-amber-400 border-amber-200/40 dark:border-amber-900/30" 
                        : "bg-stone-50/50 dark:bg-stone-900/40 text-stone-400 dark:text-stone-550 border-stone-100 dark:border-stone-800/40"
                  }`}>
                    {node.status}
                  </span>
                </div>
                <h3 className="text-sm font-ibm font-bold text-stone-900 dark:text-stone-100">
                  {node.subtitle}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-2 leading-relaxed font-geist">
                  {node.description}
                </p>
              </div>
              {idx < roadmapNodes.length - 1 && (
                <div className="flex justify-center my-2">
                  <ArrowDown className="w-4 h-4 text-stone-300 dark:text-stone-700" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
