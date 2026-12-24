import React from 'react';
import { ArrowLeft, Edit3, ShieldCheck, CheckCircle2, Layers } from 'lucide-react';

export default function BuilderPlaceholderView({ onBackToLanding, resumeData }) {
  return (
    <div className="py-16 sm:py-24 bg-slate-50 min-h-[80vh] flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        {/* Back Button */}
        <div className="mb-8 flex justify-center">
          <button
            type="button"
            onClick={onBackToLanding}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Landing Page</span>
          </button>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl shadow-slate-200/50">
          <div className="w-16 h-16 rounded-2xl bg-brand-50 border border-brand-200 flex items-center justify-center text-brand-600 mx-auto mb-6">
            <Edit3 className="w-8 h-8" />
          </div>

          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-200 mb-4">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-600" />
            <span>Navigation Verified</span>
          </div>

          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Resume Builder Form
          </h1>

          <p className="mt-4 text-slate-600 leading-relaxed text-sm sm:text-base">
            You successfully navigated to the Resume Builder! Per the project roadmap in <strong className="text-slate-800">AGENTS.md</strong>, the comprehensive builder form with the 14 structured sections will be implemented in <span className="font-semibold text-brand-600">Step 3</span>.
          </p>

          <div className="mt-8 p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs space-y-2">
            <div className="flex items-center justify-between text-slate-700 font-semibold border-b border-slate-200 pb-2">
              <span className="flex items-center space-x-1.5">
                <Layers className="w-4 h-4 text-brand-600" />
                <span>Centralized State Initialized</span>
              </span>
              <span className="text-emerald-600 flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>localStorage Synced</span>
              </span>
            </div>
            <div className="text-slate-500 font-mono text-[11px] truncate">
              Active profile: {resumeData?.personalInfo?.fullName || 'Tawwab Naitey'} ({resumeData?.personalInfo?.jobTitle})
            </div>
            <div className="text-slate-500 font-mono text-[11px]">
              Template selected: <span className="font-semibold capitalize text-brand-600">{resumeData?.template || 'modern'}</span>
            </div>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={onBackToLanding}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700 transition-colors shadow-sm cursor-pointer"
            >
              Return to Landing Page
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
