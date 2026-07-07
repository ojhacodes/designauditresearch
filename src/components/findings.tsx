"use client";

import { Check, AlertCircle, Sparkles, RefreshCw } from "lucide-react";

interface FindingItem {
  id: number;
  icon: any;
  title: string;
  badge: string;
  description: string;
  metric?: string;
}

const findings: FindingItem[] = [
  {
    id: 1,
    icon: Check,
    title: "No Gestalt Violations",
    badge: "Structural Alignment",
    description: "LLM generators exhibit robust visual layout grouping rules. Generated elements successfully maintain correct proximity, similarity, and common enclosure boundaries, preventing chaotic structural fragmentation.",
    metric: "98% Gestalt Accuracy"
  },
  {
    id: 2,
    icon: AlertCircle,
    title: "Interaction Heuristics are Weak",
    badge: "Usability Friction",
    description: "While visually convincing, interface controls consistently fail basic usability feedback rules. Focus rings, state variations (active, disabled), validation states, and keyboard accessibility remain severely lacking.",
    metric: "62% Usability Violation Rate"
  },
  {
    id: 3,
    icon: Sparkles,
    title: "Rule Prompting Improves Usability",
    badge: "Prompt Engineering",
    description: "Supplying models with explicit, structural layout constraint rules (such as design tokens or spacing structures) reduces cognitive gaps, cutting interactive usability bugs by nearly half.",
    metric: "~50% Defect Reduction"
  },
  {
    id: 4,
    icon: RefreshCw,
    title: "Benchmark is Fully Reproducible",
    badge: "Open Science",
    description: "To support design researchers, the entire auditing script, rendering headless pipeline, annotation datasets, and statistical code are fully open-sourced for verification and community testing.",
    metric: "100% Open Data & Code"
  }
];

export default function Findings() {
  return (
    <div className="w-full font-geist my-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {findings.map((finding) => {
          const Icon = finding.icon;
          return (
            <div 
              key={finding.id}
              className="bg-card-bg border border-border-warm p-6 rounded-sm shadow-xs flex flex-col justify-between hover:border-stone-300 dark:hover:border-stone-700 transition-colors duration-250 theme-transition"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-ibm font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                    {finding.badge}
                  </span>
                  {finding.metric && (
                    <span className="text-[10px] font-ibm font-semibold text-stone-700 dark:text-stone-300 bg-stone-100 dark:bg-stone-850 px-2 py-0.5 rounded-sm theme-transition">
                      {finding.metric}
                    </span>
                  )}
                </div>
                
                <h3 className="text-md font-ibm font-bold text-stone-900 dark:text-stone-100 flex items-center space-x-2">
                  <span className="p-1 bg-stone-100 dark:bg-stone-850 text-stone-800 dark:text-stone-200 rounded-sm theme-transition">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span>{finding.title}</span>
                </h3>
                
                <p className="text-xs md:text-sm text-stone-500 dark:text-stone-400 mt-4 leading-relaxed font-geist">
                  {finding.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
