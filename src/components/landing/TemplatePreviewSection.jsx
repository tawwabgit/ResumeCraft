import React from 'react';
import { ArrowRight, CheckCircle2, FileText, Sparkles, Layout, Eye, ShieldCheck, Printer } from 'lucide-react';

/**
 * Resume Design Showcase Section
 * Highlights the single, recruiter-approved Modern resume template.
 */
export default function TemplatePreviewSection({ onCreateResume }) {
  const highlights = [
    {
      title: 'Recruiter-Approved Hierarchy',
      desc: 'Engineered for quick 6-second recruiter scans with prioritized headers, skills, and projects.',
      icon: Eye,
    },
    {
      title: 'Balanced Modern Accents',
      desc: 'Tasteful indigo highlight accents and clean borders add polish without visual distraction.',
      icon: Sparkles,
    },
    {
      title: 'A4 Standard Print Alignment',
      desc: 'Pre-calibrated page margins and spacing prevent awkward text clipping during PDF generation.',
      icon: Printer,
    },
    {
      title: 'Complete 14-Section Support',
      desc: 'Seamlessly accommodates personal info, education, technical skills, projects, and certifications.',
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="templates" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Modern Template</span>
          </div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-2">Resume Design</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            One refined design crafted for results
          </p>
          <p className="mt-3 text-slate-600 text-base">
            No decision fatigue or cluttered templates. ResumeCraft focuses on a single, contemporary Modern layout optimized for tech students, developers, and hiring managers.
          </p>
        </div>

        {/* Feature Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Key Template Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:shadow-sm transition-all"
                  >
                    <div className="w-9 h-9 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center text-brand-600 mb-3">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onCreateResume}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-7 py-3.5 rounded-xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 transition-all shadow-sm hover:shadow-md cursor-pointer group"
              >
                <span>Create Resume with Modern Layout</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: Template Miniature Mockup Card */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/60 overflow-hidden">
              {/* Header Accent Bar */}
              <div className="h-2 bg-gradient-to-r from-brand-600 via-brand-500 to-indigo-600" />
              
              <div className="p-6 space-y-4 text-xs">
                {/* Header Mockup */}
                <div className="border-b border-slate-100 pb-3">
                  <div className="h-4 w-36 bg-slate-900 rounded-xs mb-1.5" />
                  <div className="h-2.5 w-48 bg-brand-600 rounded-xs mb-2" />
                  <div className="flex gap-2">
                    <div className="h-2 w-20 bg-slate-200 rounded-xs" />
                    <div className="h-2 w-24 bg-slate-200 rounded-xs" />
                    <div className="h-2 w-28 bg-slate-200 rounded-xs" />
                  </div>
                </div>

                {/* Summary Mockup */}
                <div className="space-y-1.5">
                  <div className="h-2.5 w-24 bg-slate-700 rounded-xs" />
                  <div className="h-2 w-full bg-slate-100 rounded-xs" />
                  <div className="h-2 w-5/6 bg-slate-100 rounded-xs" />
                </div>

                {/* Projects Mockup */}
                <div className="space-y-2 pt-1 border-t border-slate-100">
                  <div className="h-2.5 w-28 bg-slate-700 rounded-xs" />
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70 space-y-1">
                    <div className="flex justify-between">
                      <div className="h-2.5 w-36 bg-slate-800 rounded-xs" />
                      <div className="h-2 w-12 bg-brand-200 rounded-xs" />
                    </div>
                    <div className="h-2 w-full bg-slate-200 rounded-xs" />
                    <div className="h-2 w-3/4 bg-slate-200 rounded-xs" />
                  </div>
                </div>

                {/* Education & Skills Split */}
                <div className="grid grid-cols-2 gap-3 pt-1 border-t border-slate-100">
                  <div className="space-y-1">
                    <div className="h-2.5 w-16 bg-slate-700 rounded-xs" />
                    <div className="h-2 w-full bg-slate-100 rounded-xs" />
                    <div className="h-2 w-20 bg-slate-100 rounded-xs" />
                  </div>
                  <div className="space-y-1">
                    <div className="h-2.5 w-16 bg-slate-700 rounded-xs" />
                    <div className="flex flex-wrap gap-1">
                      <div className="h-3 w-10 bg-brand-50 border border-brand-200 rounded-xs" />
                      <div className="h-3 w-12 bg-brand-50 border border-brand-200 rounded-xs" />
                      <div className="h-3 w-8 bg-brand-50 border border-brand-200 rounded-xs" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="bg-slate-50 px-6 py-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="font-semibold text-slate-700">Modern Layout</span>
                <span className="text-emerald-600 font-medium">Standard A4 Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
