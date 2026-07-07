"use client";

interface ChartCardProps {
  title: string;
  imgSrc: string;
  altText: string;
  children: React.ReactNode;
}

function ChartCard({ title, imgSrc, altText, children }: ChartCardProps) {
  return (
    <div className="bg-card-bg border border-border-warm p-6 rounded-sm shadow-xs flex flex-col justify-between hover:border-stone-700 transition-colors duration-250">
      <div>
        <h3 className="text-sm font-ibm font-bold text-stone-100 tracking-tight uppercase">
          {title}
        </h3>
      </div>
      
      {/* Image Container with high contrast border */}
      <div className="w-full my-6 bg-stone-900/40 border border-stone-850 p-2 rounded-xs overflow-hidden flex items-center justify-center">
        <img 
          src={imgSrc} 
          alt={altText}
          className="w-full h-auto object-contain max-h-56 filter brightness-95 contrast-105 hover:scale-[1.01] transition-transform duration-300"
        />
      </div>

      <div className="text-xs text-stone-400 font-geist leading-relaxed">
        {children}
      </div>
    </div>
  );
}

export default function ChartCards() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-4">
      {/* Chart 1: Nielsen & Gestalt Violations */}
      <ChartCard 
        title="Principle Violation Frequencies" 
        imgSrc="/images/chart-violations-frequency.png"
        altText="Overall Frequency of Nielsen and Gestalt Principle Violations Chart"
      >
        <p className="mb-2">
          <strong>Key Insight:</strong> Usability errors are highly concentrated in semantic heuristics. Heuristic <strong>H10 (Help & Documentation)</strong> led with <strong>21 violations</strong>, followed by <strong>H3 (User Control & Freedom)</strong> at <strong>15 violations</strong>, and <strong>H5 (Error Prevention)</strong> at <strong>9 violations</strong>.
        </p>
        <p>
          Conversely, all tested models scored <strong>0 violations</strong> across all <strong>Gestalt Principles (G1-G5)</strong>, showing visual grouping rules are highly structured while interactive design logic remains difficult.
        </p>
      </ChartCard>

      {/* Chart 2: Usability Violation Severity */}
      <ChartCard 
        title="Usability Severity Distribution" 
        imgSrc="/images/chart-violations-severity.png"
        altText="Distribution of Usability Violation Severity Chart"
      >
        <p className="mb-2">
          <strong>Key Insight:</strong> Layout defects span multiple tiers of usability impact. The audit logged <strong>31 Minor violations</strong> (micro-spacing inconsistencies and small alignment offsets) and <strong>25 Moderate violations</strong> (missing critical hover cues, focus rings, or clear validation rules).
        </p>
        <p>
          Notably, <strong>7 Major violations</strong> were documented—representing absolute visual or input blockers that halt standard user task flows.
        </p>
      </ChartCard>

      {/* Chart 3: Prompt Strategy Optimization */}
      <ChartCard 
        title="Prompt Methodology Impact" 
        imgSrc="/images/chart-prompt-conditions.png"
        altText="Average Usability Violations per UI Across Prompt Conditions Chart"
      >
        <p className="mb-2">
          <strong>Key Insight:</strong> Supplying the generation pipeline with spacing rules and UI design tokens yields clear improvements.
        </p>
        <p>
          <strong>RuleInjection</strong> prompts logged the lowest defect rates at an average of <strong>1.29 violations per interface</strong>. Direct <strong>Baseline</strong> instructions logged <strong>1.43 violations</strong>, while complex <strong>ContextAware</strong> prompts resulted in higher cognitive noise, averaging <strong>1.79 violations per UI</strong>.
        </p>
      </ChartCard>
    </div>
  );
}
