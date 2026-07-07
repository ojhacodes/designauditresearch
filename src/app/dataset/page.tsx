"use client";

import Link from "next/link";
import { ArrowLeft, Mail, Lock } from "lucide-react";

export default function DatasetPage() {
  return (
    <main className="min-h-screen font-geist text-text-charcoal bg-bg-warm relative pb-20 selection:bg-stone-200">
      {/* Grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Header / Navigation */}
      <header className="border-b border-border-warm py-6 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link 
            href="/" 
            className="flex items-center space-x-2 text-xs font-ibm uppercase tracking-wider font-semibold text-stone-500 hover:text-stone-300 transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Research</span>
          </Link>
          <div className="flex items-center space-x-6">
            <span className="font-ibm font-bold tracking-tight uppercase text-xs text-stone-400">
              DesignAudit / Dataset Inquiries
            </span>
          </div>
        </div>
      </header>

      {/* Content Section */}
      <section className="px-6 md:px-12 lg:px-24 pt-16 md:pt-24 max-w-5xl mx-auto">
        
        {/* Title and NDA Alert */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-ibm font-extralight tracking-tight text-stone-100 leading-tight mb-6">
            Dataset Repository
          </h1>
          
          <div className="border border-border-warm bg-card-bg p-6 md:p-8 rounded-sm shadow-xs flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
            <div className="p-3 bg-stone-800 rounded-sm text-stone-300">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-sm font-ibm font-bold uppercase tracking-wider text-stone-100 flex items-center">
                <span className="text-amber-500 mr-2">●</span> Confidential Data Notice (NDA)
              </h2>
              <p className="text-xs md:text-sm text-stone-400 mt-2 leading-relaxed">
                The visual UI layouts, rendering scripts, and completed human expert evaluations comprising the DesignAudit corpus are protected under a **Non-Disclosure Agreement (NDA)**. The dataset is closed to public download but available for verified research verification upon request.
              </p>
            </div>
          </div>
        </div>

        {/* Grid: Inquiries & Request Guidelines */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
          
          {/* Inquiry Contact Card */}
          <div className="md:col-span-5 bg-card-bg border border-border-warm p-6 rounded-sm shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-ibm font-bold uppercase tracking-wider text-stone-500">
                Primary Contact
              </span>
              <h3 className="text-lg font-ibm font-bold text-stone-100 mt-2 mb-1">
                Ayush Ojha
              </h3>
              <p className="text-xs text-stone-500 font-medium font-ibm mb-6 uppercase">
                SURGE IIT Kanpur 2026 Research Intern
              </p>
              
              <div className="space-y-4 pt-4 border-t border-stone-800/80">
                <div className="flex items-center space-x-2.5">
                  <Mail className="w-4 h-4 text-stone-500" />
                  <a 
                    href="mailto:contact.ayushojha@gmail.com" 
                    className="text-xs md:text-sm font-ibm font-semibold text-stone-200 hover:underline"
                  >
                    contact.ayushojha@gmail.com
                  </a>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <a 
                href="mailto:contact.ayushojha@gmail.com?subject=DesignAudit Dataset Access Inquiry"
                className="w-full bg-stone-100 hover:bg-stone-200 text-stone-950 font-ibm uppercase tracking-wider text-[11px] font-semibold py-3 px-4 rounded-sm transition-colors flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Submit Inquiry Email</span>
              </a>
            </div>
          </div>

          {/* Request Guidelines */}
          <div className="md:col-span-7 space-y-6 text-stone-400 text-sm leading-relaxed font-geist">
            <h3 className="font-ibm font-bold text-stone-100 text-base uppercase tracking-tight">
              Inquiry Guidelines
            </h3>
            <p>
              To request academic access or verify our usability metrics in your research, please email us directly with the subject line <strong>&quot;DesignAudit Dataset Access Inquiry&quot;</strong>.
            </p>
            <p>
              Please include the following verified credentials in your message:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs text-stone-500">
              <li>Your full academic or industrial research affiliation.</li>
              <li>A short description of your research goal or verification intent.</li>
              <li>Declaration of compliance with non-commercial, academic citation agreements.</li>
            </ul>
          </div>
        </div>

        {/* Dataset Schema / Metadata Summary */}
        <div>
          <h3 className="font-ibm font-bold text-stone-100 text-base uppercase tracking-tight mb-6">
            Corpus Telemetry Schema
          </h3>
          
          <div className="w-full border border-border-warm rounded-sm bg-card-bg overflow-x-auto">
            <table className="w-full font-ibm text-xs text-left border-collapse">
              <thead>
                <tr className="bg-stone-900/20 border-b border-border-warm text-stone-500 font-bold uppercase tracking-wider text-[10px]">
                  <th className="p-4">Resource Schema</th>
                  <th className="p-4">Quantity</th>
                  <th className="p-4">Evaluation Scopes</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800/80 text-stone-400">
                <tr>
                  <td className="p-4 font-semibold text-stone-200">AI Generated UI Source Code</td>
                  <td className="p-4">42 HTML/Tailwind Files</td>
                  <td className="p-4">GPT OSS 120B, Llama 7B, and Gemini 3.5 Flash outputs</td>
                  <td className="p-4 text-stone-500">NDA Protected</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-stone-200">Visual Screenshot Renders</td>
                  <td className="p-4">42 Captured PNGs</td>
                  <td className="p-4">1200px responsive width viewport representations</td>
                  <td className="p-4 text-stone-500">NDA Protected</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-stone-200">Expert Violation Records</td>
                  <td className="p-4">630 Audit Lines</td>
                  <td className="p-4">Double-blind design guidelines audit scores</td>
                  <td className="p-4 text-stone-500">NDA Protected</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-stone-200">Heuristics Standards Mapping</td>
                  <td className="p-4">15 Guidelines Index</td>
                  <td className="p-4">Interaction, consistency, structure, accessibility indices</td>
                  <td className="p-4 text-stone-300 font-semibold">Open Access</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </section>
    </main>
  );
}
