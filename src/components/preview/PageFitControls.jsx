import React from 'react';
import { Sparkles, FileText, Files, AlertTriangle, CheckCircle2 } from 'lucide-react';

/**
 * PageFitControls Component
 * Provides clean segmented controls for:
 * - Auto Fit (Default): Automatically decides 1 page or multi-page based on readable density
 * - Fit to 1 Page: Intelligently condenses spacing and typography for single-page A4
 * - Multiple Pages: Allows natural multi-page flow with comfortable spacing
 */
export default function PageFitControls({
  pageMode = 'auto',
  onChangePageMode,
  pageFitInfo = {},
}) {
  const {
    effectivePages = 1,
    contentExceedsOnePage = false,
    showWarning = false,
    isCompressed = false,
  } = pageFitInfo;

  // Options configuration
  const options = [
    {
      id: 'auto',
      label: 'Auto Fit',
      icon: Sparkles,
      tooltip: 'Automatically formats to 1 page or multiple pages based on content length',
    },
    {
      id: 'one_page',
      label: 'Fit to 1 Page',
      icon: FileText,
      tooltip: 'Condenses spacing and typography to fit onto a single A4 page',
    },
    {
      id: 'multi_page',
      label: 'Multiple Pages',
      icon: Files,
      tooltip: 'Allows natural multi-page flow with standard comfortable spacing',
    },
  ];

  // If content comfortably fits on 1 page and mode is default Auto Fit, show a minimal subtle indicator
  if (!contentExceedsOnePage && pageMode === 'auto') {
    return (
      <div className="flex items-center justify-between px-3 py-1.5 bg-emerald-50/70 border border-emerald-200/80 rounded-xl text-xs text-emerald-800">
        <div className="flex items-center space-x-1.5 font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Fits comfortably on 1 A4 Page (Auto Fit)</span>
        </div>
        <button
          type="button"
          onClick={() => onChangePageMode('multi_page')}
          className="text-[11px] text-emerald-700 hover:text-emerald-900 underline cursor-pointer"
        >
          Force Multi-Page
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {/* Control Bar Container */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 bg-slate-900 text-white rounded-xl shadow-xs text-xs">
        {/* Left: Section Label & Current Page Badge */}
        <div className="flex items-center space-x-2 pl-1">
          <span className="font-semibold text-slate-200">Page Layout:</span>
          <span className="px-2 py-0.5 rounded-md bg-brand-950/80 border border-brand-500/40 text-brand-300 font-mono text-[11px] font-semibold">
            {effectivePages} {effectivePages === 1 ? 'Page' : 'Pages'}
          </span>
          {isCompressed && (
            <span className="hidden sm:inline-block text-[10px] text-slate-400 font-medium">
              (Smart Compact)
            </span>
          )}
        </div>

        {/* Right: Segmented Mode Selector Buttons */}
        <div className="flex items-center bg-slate-800/90 p-0.5 rounded-lg border border-slate-700/80">
          {options.map((opt) => {
            const Icon = opt.icon;
            const isActive = pageMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangePageMode(opt.id)}
                title={opt.tooltip}
                className={`flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-xs font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
                }`}
              >
                <Icon className={`w-3 h-3 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Warning Callout when a resume is too long for 1 page even at the smallest readable size */}
      {showWarning && (
        <div className="flex items-start space-x-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed animate-in fade-in duration-200">
          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-medium text-amber-950">
              Your resume is too long for one page, so the end of it is cut off. The text is already at its smallest readable size. Shorten your resume or use multiple pages.
            </p>
            <div className="mt-1.5">
              <button
                type="button"
                onClick={() => onChangePageMode('multi_page')}
                className="font-semibold text-amber-800 underline hover:text-amber-950 cursor-pointer"
              >
                Switch to Multiple Pages →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
