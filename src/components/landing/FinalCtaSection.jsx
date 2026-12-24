import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function FinalCtaSection({ onCreateResume }) {
  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-brand-300 border border-slate-700">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Fast, Free & Easy to Use</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
          Your next opportunity starts with a great resume.
        </h2>

        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
          Take the first step toward landing your dream job with a polished, modern resume built in minutes.
        </p>

        <div className="pt-4">
          <button
            type="button"
            onClick={onCreateResume}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-brand-600 text-white font-semibold text-base hover:bg-brand-500 transition-all shadow-lg shadow-brand-600/25 active:scale-[0.99] cursor-pointer"
          >
            <span>Create My Resume</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
