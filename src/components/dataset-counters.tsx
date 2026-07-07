"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

interface StatItemProps {
  value: number;
  suffix?: string;
  prefix?: string;
  title: string;
  description: string;
  duration?: number;
}

function Counter({ value, duration = 1.5, inView }: { value: number; duration?: number; inView: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    if (!inView) return;
    
    let start = 0;
    const end = value;
    if (start === end) {
      if (ref.current) ref.current.textContent = String(end);
      return;
    }
    
    const totalMiliseconds = duration * 1000;
    const startTime = performance.now();
    let animationFrameId: number;
    
    const updateNumber = (now: number) => {
      const elapsed = now - startTime;
      if (elapsed >= totalMiliseconds) {
        if (ref.current) ref.current.textContent = String(end);
        return;
      }
      
      const progress = elapsed / totalMiliseconds;
      const easeOut = progress * (2 - progress);
      const current = Math.round(start + (end - start) * easeOut);
      
      if (ref.current) ref.current.textContent = String(current);
      animationFrameId = requestAnimationFrame(updateNumber);
    };
    
    animationFrameId = requestAnimationFrame(updateNumber);
    return () => cancelAnimationFrame(animationFrameId);
  }, [inView, value, duration]);

  return <span ref={ref}>0</span>;
}

function StatCard({ value, suffix = "", prefix = "", title, description, duration = 1.5 }: StatItemProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-50px" });

  return (
    <div 
      ref={containerRef}
      className="bg-card-bg border border-border-warm p-6 rounded-sm shadow-xs flex flex-col justify-between hover:border-stone-700 transition-colors duration-250"
    >
      <div>
        <h3 className="text-xs font-ibm uppercase tracking-wider font-semibold text-stone-550 mb-2">
          {title}
        </h3>
        <p className="text-xs text-stone-400 font-geist leading-relaxed">
          {description}
        </p>
      </div>
      <div className="mt-8 flex items-baseline">
        {prefix && <span className="text-xl md:text-2xl font-ibm font-light text-stone-405 mr-1">{prefix}</span>}
        <span className="text-4xl md:text-5xl font-ibm font-light tracking-tight text-stone-100">
          <Counter value={value} duration={duration} inView={inView} />
        </span>
        {suffix && <span className="text-xl md:text-2xl font-ibm font-light text-stone-405 ml-1">{suffix}</span>}
      </div>
    </div>
  );
}

export default function DatasetCounters() {
  const stats: StatItemProps[] = [
    {
      value: 42,
      title: "Interfaces Synthesized",
      description: "Unique user interfaces generated across experimental conditions, encapsulating diverse layout design scopes.",
      suffix: ""
    },
    {
      value: 630,
      title: "Expert Evaluations",
      description: "Individual usability audits executed by design researchers scoring interfaces on heuristic compliance.",
      suffix: ""
    },
    {
      value: 15,
      title: "Evaluation Heuristics",
      description: "Human-centered design principles assessed, derived from Nielsen's guidelines and visual layout theory.",
      suffix: ""
    },
    {
      value: 3,
      title: "Evaluation Models",
      description: "Evaluation targets representing tested open and closed LLM architectures (GPT OSS 120B, Llama 7B, and Gemini 3.5 Flash).",
      suffix: ""
    },
    {
      value: 3,
      title: "Target Domains",
      description: "Core software UI scopes tested: E-Commerce portals, SaaS Analytics dashboards, and Article Reading layouts.",
      suffix: ""
    },
    {
      value: 3,
      title: "Prompting Strategies",
      description: "Prompt configurations evaluated: Standard Direct requests, detailed System Guidelines, and multi-step Chain-of-Thought.",
      suffix: ""
    }
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, idx) => (
          <StatCard key={idx} {...stat} />
        ))}
      </div>
    </div>
  );
}
