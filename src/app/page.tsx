"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  BookOpen, 
  Github, 
  Mail, 
  MapPin, 
  QrCode, 
  ExternalLink,
  ChevronDown,
  Database,
  Cpu
} from "lucide-react";

import PipelineVisualization from "@/components/pipeline-visualization";
import DatasetCounters from "@/components/dataset-counters";
import ChartCards from "@/components/chart-cards";
import Findings from "@/components/findings";
import Roadmap from "@/components/roadmap";

export default function Home() {
  const problemRef = useRef<HTMLDivElement>(null);

  const scrollToResearch = () => {
    problemRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen font-geist text-text-charcoal bg-bg-warm relative pb-10 selection:bg-stone-850">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[95vh] flex flex-col justify-between px-6 md:px-12 lg:px-24 pt-10 pb-12 border-b border-border-warm">
        {/* Navigation / Header */}
        <div className="flex justify-between items-center w-full max-w-7xl mx-auto z-20">
          <Link href="/" className="font-ibm font-bold tracking-tight uppercase text-xs md:text-sm text-stone-100">
            DesignAudit
          </Link>
          <div className="flex items-center space-x-6">
            <div className="flex space-x-6 text-xs font-ibm uppercase tracking-wider font-semibold text-stone-500">
              <a href="#problem" className="hover:text-stone-300 transition-colors">Problem</a>
              <a href="#framework" className="hover:text-stone-300 transition-colors">Pipeline</a>
              <a href="#dataset" className="hover:text-stone-300 transition-colors">Dataset</a>
              <a href="#results" className="hover:text-stone-300 transition-colors">Results</a>
            </div>
          </div>
        </div>

        {/* Hero Title Area */}
        <div className="w-full max-w-5xl mx-auto my-auto flex flex-col justify-center items-start text-left pt-16 md:pt-0 z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <h1 className="text-3xl md:text-5xl lg:text-[52px] font-ibm font-extralight tracking-tight text-stone-100 leading-[1.15] mb-8">
              When you hear &quot;best model for design&quot;, have you ever asked how and what made it the best model?
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <p className="font-ibm text-xs md:text-sm text-stone-400 font-semibold uppercase tracking-wider leading-relaxed mb-6">
              Benchmarking AI Generated User Interfaces
            </p>
            <p className="text-stone-400 text-xs md:text-sm leading-relaxed font-geist mb-10 max-w-xl">
              DesignAudit introduces a standardized, human-centered design evaluation benchmark to audit structural layout capabilities, visual hierarchy alignment, and interactive usability heuristics in commercial and open source LLMs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full sm:w-auto"
          >
            <button
              onClick={scrollToResearch}
              className="bg-stone-100 hover:bg-stone-200 text-stone-950 font-ibm uppercase tracking-wider text-xs font-semibold py-3.5 px-6 rounded-sm transition-colors flex items-center justify-center space-x-2 cursor-pointer"
              id="cta-read-research"
            >
              <BookOpen className="w-4 h-4" />
              <span>Read the Research</span>
            </button>
            <Link
              href="/dataset"
              className="border border-border-warm hover:border-stone-500 bg-card-bg hover:bg-stone-900/60 text-stone-300 font-ibm uppercase tracking-wider text-xs font-semibold py-3.5 px-6 rounded-sm transition-all flex items-center justify-center space-x-2"
              id="cta-dataset-link"
            >
              <Database className="w-4 h-4" />
              <span>Request Dataset</span>
            </Link>
          </motion.div>
        </div>

        {/* Bottom CTA / Scroll indicator */}
        <div className="w-full max-w-7xl mx-auto flex justify-between items-center text-xs font-ibm text-stone-500">
          <span>Dept. of Design, IIT Kanpur</span>
          <motion.button 
            onClick={scrollToResearch}
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex items-center space-x-2 text-stone-400 hover:text-stone-200 transition-colors cursor-pointer"
            aria-label="Scroll to next section"
          >
            <span>Scroll to discover</span>
            <ChevronDown className="w-4 h-4" />
          </motion.button>
          <span>Research Release</span>
        </div>
      </section>

      {/* 2. RESEARCH PROBLEM */}
      <section 
        ref={problemRef}
        className="px-6 md:px-12 lg:px-24 py-20 md:py-28 border-b border-border-warm max-w-7xl mx-auto"
        id="problem"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-xs font-ibm uppercase tracking-wider font-bold text-stone-500">
              Research Problem
            </h2>
            <h3 className="text-2xl md:text-3xl font-ibm font-light text-stone-100 tracking-tight mt-3 max-w-xs leading-tight">
              The Illusion of Aesthetic Correctness
            </h3>
          </div>
          <div className="lg:col-span-8 space-y-6 text-stone-450 text-sm md:text-[15px] leading-relaxed max-w-2xl font-geist">
            <p>
              Frontier Generative AI models are increasingly capable of generating fully functional code for user interfaces. A direct prompt can instantly generate an operational e-commerce checkout page or an analytical dashboard. Visually, these mockups appear convincing.
            </p>
            <p className="font-semibold text-stone-200 font-ibm">
              However, design is more than layout alignment.
            </p>
            <p>
              Underneath the aesthetic surface lies a significant usability deficit. LLM-generated code consistently violates core human-computer interaction (HCI) standards. Spacing rules are ignored, states fail to communicate actions, form inputs lack labels, and keyboard navigability is neglected. These failures constitute a major barrier to using AI for autonomous design systems.
            </p>
            <p>
              <strong>DesignAudit</strong> addresses this issue by establishing a systematic, quantitative benchmark measuring visual layout accuracy alongside interactive usability heuristic compliance.
            </p>
          </div>
        </div>
      </section>

      {/* 3. FRAMEWORK & METHODOLOGY */}
      <section className="px-6 md:px-12 lg:px-24 py-20 md:py-28 border-b border-border-warm bg-stone-900/10" id="framework">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-4">
              <h2 className="text-xs font-ibm uppercase tracking-wider font-bold text-stone-500">
                Evaluation Pipeline
              </h2>
              <h3 className="text-2xl md:text-3xl font-ibm font-light text-stone-100 tracking-tight mt-3 leading-tight">
                Our Auditing Framework
              </h3>
            </div>
            <div className="lg:col-span-8 text-stone-450 text-sm md:text-[15px] leading-relaxed max-w-2xl font-geist">
              <p>
                We engineered an end-to-end telemetry system that guides the interface lifecycle from prompt synthesis to multi-dimensional data compilation. Explore each phase of our research pipeline below.
              </p>
            </div>
          </div>

          <PipelineVisualization />
        </div>
      </section>

      {/* 4. METHODOLOGY SUMMARY */}
      <section className="px-6 md:px-12 lg:px-24 py-20 md:py-28 border-b border-border-warm max-w-7xl mx-auto" id="methodology">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-xs font-ibm uppercase tracking-wider font-bold text-stone-500">
              Methodology
            </h2>
            <h3 className="text-2xl md:text-3xl font-ibm font-light text-stone-100 tracking-tight mt-3 leading-tight">
              Rigorous Auditing Variables
            </h3>
          </div>
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs md:text-sm font-geist text-stone-400">
              <div className="border-l border-border-warm pl-4 py-1">
                <h4 className="font-ibm font-bold uppercase text-[10px] text-stone-300 mb-2">3 Target Domains</h4>
                <p className="leading-relaxed">E-Commerce Landing/Cart views, SaaS Analytics dashboards, and Editorial Article interfaces.</p>
              </div>
              <div className="border-l border-border-warm pl-4 py-1">
                <h4 className="font-ibm font-bold uppercase text-[10px] text-stone-300 mb-2">3 Prompting Scenarios</h4>
                <p className="leading-relaxed">Direct prompts, structured Chain-of-Thought (CoT) prompts, and token/guideline-driven System Rules.</p>
              </div>
              <div className="border-l border-border-warm pl-4 py-1">
                <h4 className="font-ibm font-bold uppercase text-[10px] text-stone-300 mb-2">Evaluators</h4>
                <p className="leading-relaxed">Double-blind expert designers checking against 15 strict usability heuristic benchmarks.</p>
              </div>
            </div>
            
            {/* Google Colab Pipeline details */}
            <div className="border border-border-warm bg-card-bg p-5 rounded-sm flex items-start space-x-4">
              <div className="p-2 bg-stone-800 rounded-sm text-stone-300 mt-0.5">
                <Cpu className="w-5 h-5" />
              </div>
              <div className="font-geist text-xs text-stone-400 leading-relaxed">
                <h4 className="font-ibm font-bold uppercase text-[10px] text-stone-200 mb-1">
                  Google Colab Telemetry Processing
                </h4>
                <p>
                  The entire interface evaluation pipeline—including prompt compilation, layout rendering telemetry, screenshot script execution, and metadata compiling—was automated and executed using **Google Colab** notebooks. This ensures a fully reproducible design analysis pipeline.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DATASET SECTION */}
      <section className="px-6 md:px-12 lg:px-24 py-20 md:py-28 border-b border-border-warm bg-stone-900/10" id="dataset">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-4">
              <h2 className="text-xs font-ibm uppercase tracking-wider font-bold text-stone-500">
                Dataset Metrics
              </h2>
              <h3 className="text-2xl md:text-3xl font-ibm font-light text-stone-100 tracking-tight mt-3 leading-tight">
                Evaluating Scale
              </h3>
            </div>
            <div className="lg:col-span-8 text-stone-450 text-sm md:text-[15px] leading-relaxed max-w-2xl font-geist">
              <p>
                Our experimental dataset covers multiple generation matrices, evaluating standard parameters to establish statistical significance. View the NDA data schema and details in our dataset portal.
              </p>
              <div className="mt-4">
                <Link 
                  href="/dataset"
                  className="inline-flex items-center text-xs font-ibm font-bold uppercase tracking-wider text-stone-100 border-b border-stone-100 pb-0.5 hover:opacity-75 transition-opacity"
                >
                  <span>Dataset Inquiries & NDA Request Portal</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                </Link>
              </div>
            </div>
          </div>

          <DatasetCounters />
        </div>
      </section>

      {/* 6. RESULTS SECTION */}
      <section className="px-6 md:px-12 lg:px-24 py-20 md:py-28 border-b border-border-warm max-w-7xl mx-auto" id="results">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-4">
            <h2 className="text-xs font-ibm uppercase tracking-wider font-bold text-stone-500">
              Benchmark Results
            </h2>
            <h3 className="text-2xl md:text-3xl font-ibm font-light text-stone-100 tracking-tight mt-3 leading-tight">
              Quantitative Scores
            </h3>
          </div>
          <div className="lg:col-span-8 text-stone-450 text-sm md:text-[15px] leading-relaxed max-w-2xl font-geist">
            <p>
              The audited metrics compare layout alignment and usability bugs across **GPT OSS 120B**, **Llama 7B**, and **Gemini 3.5 Flash** models, demonstrating how different prompt configurations affect layout quality.
            </p>
          </div>
        </div>

        <ChartCards />
      </section>

      {/* 7. KEY FINDINGS */}
      <section className="px-6 md:px-12 lg:px-24 py-20 md:py-28 border-b border-border-warm bg-stone-900/10" id="findings">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-4">
              <h2 className="text-xs font-ibm uppercase tracking-wider font-bold text-stone-500">
                Key Findings
              </h2>
              <h3 className="text-2xl md:text-3xl font-ibm font-light text-stone-100 tracking-tight mt-3 leading-tight">
                Significant Discoveries
              </h3>
            </div>
            <div className="lg:col-span-8 text-stone-450 text-sm md:text-[15px] leading-relaxed max-w-2xl font-geist">
              <p>
                Our expert audits synthesized four key observations that outline the strengths and core weaknesses of LLMs in visual generation.
              </p>
            </div>
          </div>

          <Findings />
        </div>
      </section>

      {/* 8. FUTURE WORK ROADMAP */}
      <section className="px-6 md:px-12 lg:px-24 py-20 md:py-28 border-b border-border-warm max-w-7xl mx-auto" id="future-work">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-4">
            <h2 className="text-xs font-ibm uppercase tracking-wider font-bold text-stone-500">
              Future Work
            </h2>
            <h3 className="text-2xl md:text-3xl font-ibm font-light text-stone-100 tracking-tight mt-3 leading-tight">
              Research Timeline
            </h3>
          </div>
          <div className="lg:col-span-8 text-stone-450 text-sm md:text-[15px] leading-relaxed max-w-2xl font-geist">
            <p>
              Establishing static benchmarks is the baseline. We are expanding the pipeline to explore dynamic state workflows, collaborative human-agent team loops, and visual linters.
            </p>
          </div>
        </div>

        <Roadmap />
      </section>

      {/* 9. ABOUT SECTION */}
      <section className="px-6 md:px-12 lg:px-24 py-20 md:py-28 border-b border-border-warm bg-stone-900/10" id="about">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-xs font-ibm uppercase tracking-wider font-bold text-stone-500">
                About The Project
              </h2>
              <h3 className="text-3xl font-ibm font-extralight text-stone-100 tracking-tight leading-tight">
                Visual Analytics & HCI Research
              </h3>
              <p className="text-stone-450 text-sm leading-relaxed font-geist">
                DesignAudit represents an academic research project combining software engineering, artificial intelligence, and human-computer interaction (HCI). Conducted at the Department of Design, IIT Kanpur, we establish formal validation guidelines to rate design automation.
              </p>
              <div className="pt-4 border-t border-stone-800/80">
                <p className="text-xs text-stone-400 font-medium font-geist leading-relaxed">
                  <strong>Academic Credit:</strong> This work was conducted under the **SURGE IIT Kanpur 2026** program by **Ayush Ojha** as a **Research Intern**, supervised by Prof. Amar Kumar Behera, Department of Design, IIT Kanpur.
                </p>
              </div>
            </div>
            
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-card-bg border border-border-warm p-6 rounded-sm shadow-xs">
                <h4 className="text-xs font-ibm uppercase tracking-wider font-bold text-stone-500 mb-1">
                  Supervisor
                </h4>
                <h5 className="text-sm font-ibm font-bold text-stone-100">
                  Prof. Amar Kumar Behera
                </h5>
                <p className="text-[11px] text-stone-500 font-medium font-ibm mb-4 uppercase">
                  Department of Design, IIT Kanpur
                </p>
                <p className="text-xs text-stone-400 leading-relaxed font-geist">
                  Directing visual interface research, usability engineering systems, and human-computer interaction studies.
                </p>
              </div>

              <div className="bg-card-bg border border-border-warm p-6 rounded-sm shadow-xs">
                <h4 className="text-xs font-ibm uppercase tracking-wider font-bold text-stone-500 mb-1">
                  Research Intern
                </h4>
                <h5 className="text-sm font-ibm font-bold text-stone-100">
                  Ayush Ojha
                </h5>
                <p className="text-[11px] text-stone-500 font-medium font-ibm mb-4 uppercase">
                  SURGE IIT Kanpur 2026
                </p>
                <p className="text-xs text-stone-400 leading-relaxed font-geist">
                  Visual layout data compiler, pipeline engineer, and principal evaluator of the usability heuristics dataset.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. CONTACT SECTION */}
      <section className="px-6 md:px-12 lg:px-24 py-20 md:py-28 border-b border-border-warm max-w-7xl mx-auto" id="contact">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-xs font-ibm uppercase tracking-wider font-bold text-stone-500">
              Get in Touch
            </h2>
            <h3 className="text-2xl md:text-3xl font-ibm font-light text-stone-100 tracking-tight mt-3 leading-tight">
              Collaboration & Inquiries
            </h3>
          </div>
          <div className="lg:col-span-8 flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-8">
            <div className="bg-card-bg border border-border-warm p-6 rounded-sm shadow-xs flex-1">
              <div className="flex items-center space-x-2.5 text-stone-200 mb-3">
                <Mail className="w-4 h-4 text-stone-500" />
                <h4 className="text-xs font-ibm font-bold uppercase tracking-wider">Email Inquiry</h4>
              </div>
              <a href="mailto:contact.ayushojha@gmail.com" className="text-sm font-ibm font-semibold text-stone-100 hover:underline">
                contact.ayushojha@gmail.com
              </a>
              <p className="text-xs text-stone-400 mt-2 font-geist">
                Contact for academic collaboration, dataset verification requests, or presenting at design workshops.
              </p>
            </div>
            
            <div className="bg-card-bg border border-border-warm p-6 rounded-sm shadow-xs flex-1">
              <div className="flex items-center space-x-2.5 text-stone-200 mb-3">
                <MapPin className="w-4 h-4 text-stone-500" />
                <h4 className="text-xs font-ibm font-bold uppercase tracking-wider">Laboratory</h4>
              </div>
              <p className="text-sm font-ibm font-semibold text-stone-100">
                Department of Design
              </p>
              <p className="text-xs text-stone-400 mt-1 font-geist">
                Indian Institute of Technology Kanpur, Kalyanpur, Kanpur, Uttar Pradesh 208016, India
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FOOTER SECTION */}
      <footer className="bg-stone-950 text-stone-400 px-6 md:px-12 lg:px-24 py-16 font-ibm text-xs border-t border-stone-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between items-start md:items-center space-y-8 md:space-y-0">
          
          {/* Supervisor / Department / IITK details */}
          <div className="space-y-2">
            <h4 className="text-white font-bold text-sm tracking-tight">DesignAudit</h4>
            <p className="text-stone-400 max-w-sm font-geist">
              Benchmarking AI Generated User Interfaces Using Human-Centered Design Principles.
            </p>
            <div className="pt-2 text-stone-550 text-[11px] space-y-0.5 font-geist">
              <p>Supervisor: Prof. Amar Kumar Behera (Dept. of Design, IIT Kanpur)</p>
              <p>Researcher: Ayush Ojha (Research Intern, SURGE IIT Kanpur 2026)</p>
            </div>
          </div>

          {/* Placeholders Row: QR, GitHub, Paper */}
          <div className="flex flex-wrap items-center gap-6">
            
            {/* NDA Dataset link */}
            <Link 
              href="/dataset"
              className="flex items-center space-x-3 bg-stone-900 hover:bg-stone-900/80 border border-stone-850 p-3 rounded-sm hover:border-stone-850 transition-colors"
            >
              <div className="p-1.5 bg-stone-800 text-stone-300 rounded-sm">
                <QrCode className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-wider font-bold text-stone-500">Dataset Request</span>
                <span className="text-[10px] font-semibold text-stone-200 hover:text-white transition-colors flex items-center cursor-pointer">
                  <span>NDA Inquiries</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                </span>
              </div>
            </Link>

            {/* Paper Placeholder Card */}
            <div className="flex items-center space-x-3 bg-stone-900 border border-stone-850 p-3 rounded-sm">
              <div className="p-1.5 bg-stone-800 text-stone-300 rounded-sm">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-wider font-bold text-stone-500">Research Paper</span>
                <span className="text-[10px] font-semibold text-stone-200 hover:text-white transition-colors flex items-center cursor-pointer">
                  <span>PDF Download</span>
                  <ExternalLink className="w-3 h-3 ml-1" />
                </span>
              </div>
            </div>

            {/* GitHub Code Placeholder Card */}
            <a 
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 bg-stone-900 border border-stone-850 p-3 rounded-sm hover:border-stone-800 transition-colors"
            >
              <div className="p-1.5 bg-stone-800 text-stone-300 rounded-sm">
                <Github className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-wider font-bold text-stone-500">Source Code</span>
                <span className="text-[10px] font-semibold text-stone-200 flex items-center">
                  <span>Repository</span>
                  <ExternalLink className="w-3 h-3 ml-1" />
                </span>
              </div>
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-stone-900 mt-12 pt-8 flex flex-col md:flex-row md:justify-between text-stone-550 text-[11px] font-geist">
          <p>© 2026 DesignAudit. IIT Kanpur. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Conducted as part of the SURGE program at IIT Kanpur.</p>
        </div>
      </footer>
    </main>
  );
}
