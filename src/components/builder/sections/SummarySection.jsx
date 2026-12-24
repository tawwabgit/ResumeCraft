import React from 'react';
import { FileText, Lightbulb } from 'lucide-react';

export default function SummarySection({ data, onChange }) {
  const summary = typeof data?.professionalSummary === 'string' 
    ? data.professionalSummary 
    : (Array.isArray(data?.professionalSummary) 
        ? data.professionalSummary.join('\n') 
        : (data?.professionalSummary ? String(data.professionalSummary) : ''));

  const handleChange = (e) => {
    onChange({
      ...data,
      professionalSummary: e.target.value,
    });
  };

  const wordCount = summary.trim() ? summary.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Professional Summary</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Summarize your background, key strengths, and what value you bring to prospective employers.
        </p>
      </div>

      {/* Helpful Guidance Card */}
      <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 text-amber-900 text-xs flex items-start space-x-3">
        <Lightbulb className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-semibold">Tips for an impactful summary:</span>
          <p className="text-amber-800 leading-relaxed">
            Aim for 2–4 concise sentences. Highlight your core role, years of experience, top technical achievements, and your primary career objective or specialty.
          </p>
        </div>
      </div>

      {/* Textarea Input */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="block text-xs font-semibold text-slate-700">
            Summary / Career Objective
          </label>
          <span className="text-[11px] text-slate-400 font-mono">
            {wordCount} {wordCount === 1 ? 'word' : 'words'}
          </span>
        </div>
        <textarea
          rows={6}
          value={summary}
          onChange={handleChange}
          placeholder="e.g. Dedicated Computer Science student and aspiring software developer with solid foundations in Python, JavaScript, React, and SQL database systems. Experienced in building full-stack web applications, machine learning prediction models, and embedded IoT hardware prototypes through hands-on academic projects."
          className="w-full p-4 bg-white rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all leading-relaxed"
        />
      </div>
    </div>
  );
}
