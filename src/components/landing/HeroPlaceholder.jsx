import React from 'react';
import { 
  ArrowRight, 
  Layers, 
  FileCheck, 
  Download, 
  Edit3, 
  Layout, 
  Check, 
  Code2, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';

export default function HeroPlaceholder() {
  const steps = [
    { num: '01', title: 'User Information', desc: '14 structured sections', icon: Edit3 },
    { num: '02', title: 'Choose Template', desc: 'Minimal, Modern, Pro, Creative', icon: Layout },
    { num: '03', title: 'Live Preview', desc: 'Instant real-time updates', icon: FileCheck },
    { num: '04', title: 'Download PDF', desc: 'High-res, clean print', icon: Download },
  ];

  const templates = [
    { name: 'Minimal', tag: 'Clean & Typography focused', color: 'border-slate-300 bg-white' },
    { name: 'Modern', tag: 'Balanced & Contemporary', color: 'border-brand-300 bg-brand-50/40' },
    { name: 'Professional', tag: 'Executive & Corporate', color: 'border-blue-300 bg-blue-50/30' },
    { name: 'Creative', tag: 'Distinctive & Expressive', color: 'border-purple-300 bg-purple-50/30' },
  ];

  const sections = [
    'Personal Information',
    'Professional Summary',
    'Education',
    'Technical Skills',
    'Soft Skills',
    'Projects',
    'Experience / Internship',
    'Certifications',
    'Achievements',
    'Languages',
    'Hobbies',
    'LinkedIn',
    'GitHub',
    'Portfolio',
  ];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Step 1 Complete: Project Foundation Ready</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight sm:leading-tight">
            Crafting resumes that stand out with <span className="text-brand-600">clarity & precision</span>.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
            Welcome to <strong className="text-slate-900 font-semibold">ResumeCraft</strong> — a simple, modern, and creative Resume Builder. Enter your career story, select a handcrafted template, enjoy instant live preview, and export a clean PDF.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button 
              type="button"
              disabled
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand-600 text-white font-medium text-sm shadow-sm flex items-center justify-center space-x-2 opacity-90 cursor-not-allowed hover:bg-brand-600"
            >
              <span>Resume Builder (Step 3)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a 
              href="#roadmap"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white text-slate-700 font-medium text-sm border border-slate-300 hover:bg-slate-50 transition-colors flex items-center justify-center space-x-2"
            >
              <Code2 className="w-4 h-4 text-slate-500" />
              <span>Explore Architecture</span>
            </a>
          </div>
        </div>

        {/* Core Flow Demonstration */}
        <div className="mt-16 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Core Application Flow</h2>
              <p className="text-xs sm:text-sm text-slate-500">The streamlined user journey defined in AGENTS.md</p>
            </div>
            <div className="inline-flex items-center text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-md self-start sm:self-auto">
              Single Centralized State
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div 
                  key={step.num}
                  className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 flex flex-col justify-between relative group hover:border-brand-300 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-slate-400">{step.num}</span>
                    <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-brand-600 shadow-xs">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{step.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">{step.desc}</p>
                  </div>
                  {idx < steps.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-slate-300">
                      →
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Templates Grid & Supported Sections */}
        <div id="roadmap" className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Templates Section */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 text-slate-900 font-bold text-lg mb-1">
                <Layout className="w-5 h-5 text-brand-600" />
                <h2>Planned Templates (4)</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mb-6">
                Tailored typographic styles designed to fit any industry or career level.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {templates.map((tpl) => (
                  <div 
                    key={tpl.name}
                    className={`p-4 rounded-xl border ${tpl.color} flex flex-col justify-between`}
                  >
                    <div>
                      <span className="text-xs uppercase tracking-wider font-semibold text-slate-500">Template</span>
                      <h4 className="text-base font-bold text-slate-900 mt-0.5">{tpl.name}</h4>
                    </div>
                    <p className="text-xs text-slate-600 mt-3">{tpl.tag}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Ready for Step 5 implementation</span>
              <span className="font-semibold text-slate-700">Responsive & A4 Print-ready</span>
            </div>
          </div>

          {/* 14 Structured Resume Sections */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 text-slate-900 font-bold text-lg mb-1">
                <Layers className="w-5 h-5 text-brand-600" />
                <h2>14 Resume Sections</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mb-6">
                Pre-configured in our centralized data object with localStorage persistence.
              </p>

              <div className="flex flex-wrap gap-2">
                {sections.map((sec) => (
                  <span 
                    key={sec}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-50 border border-slate-200 text-slate-700"
                  >
                    <Check className="w-3.5 h-3.5 text-brand-600 flex-shrink-0" />
                    <span>{sec}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Zero AI bloat or ATS buzzwords</span>
              <span className="font-semibold text-emerald-600 flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 inline" />
                <span>AGENTS.md Compliant</span>
              </span>
            </div>
          </div>
        </div>

        {/* Development Order Progress Checklist */}
        <div className="mt-12 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="text-lg font-bold">Project Development Order</h3>
              <p className="text-xs sm:text-sm text-slate-400">Strict adherence to the 7 project phases from AGENTS.md</p>
            </div>
            <span className="text-xs bg-slate-800 text-brand-300 font-mono px-3 py-1 rounded-md border border-slate-700 self-start sm:self-auto">
              Phase 1 / 7
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {[
              { num: '1', name: 'Project Foundation', done: true, current: true },
              { num: '2', name: 'Landing Page', done: false },
              { num: '3', name: 'Resume Builder Form', done: false },
              { num: '4', name: 'Live Resume Preview', done: false },
              { num: '5', name: 'Resume Templates', done: false },
              { num: '6', name: 'PDF Export', done: false },
              { num: '7', name: 'Final UI/UX Polish', done: false },
            ].map((phase) => (
              <div 
                key={phase.num}
                className={`p-3 rounded-xl border text-left ${
                  phase.done 
                    ? 'bg-brand-950/40 border-brand-500/50 text-white' 
                    : 'bg-slate-800/40 border-slate-800 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-mono font-bold text-brand-400">#{phase.num}</span>
                  {phase.done && <Check className="w-3.5 h-3.5 text-brand-400" />}
                </div>
                <div className="text-xs font-medium line-clamp-2">{phase.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
