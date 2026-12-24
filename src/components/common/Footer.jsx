import React from 'react';
import { FileText, ArrowRight } from 'lucide-react';

export default function Footer({ 
  onNavigateHome,
  onCreateResume, 
  onNavigateTemplates, 
  onNavigateFeatures,
  onNavigateHowItWorks 
}) {
  const handleScroll = (callback, hash) => {
    if (callback) {
      callback();
    } else if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div className="md:col-span-2 space-y-4">
            <div 
              onClick={() => handleScroll(onNavigateHome)}
              className="flex items-center space-x-2.5 cursor-pointer group w-fit"
            >
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white shadow-xs group-hover:bg-brand-700 transition-colors">
                <FileText className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg text-slate-900 tracking-tight">ResumeCraft</span>
            </div>
            <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
              A simple, modern, and creative Resume Builder. Build polished resumes with instant live previews and clean PDF exports.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handleScroll(onNavigateHome)}
                  className="hover:text-brand-600 transition-colors text-slate-600 cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleScroll(onNavigateTemplates, '#templates')}
                  className="hover:text-brand-600 transition-colors text-slate-600 cursor-pointer"
                >
                  Resume Design
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleScroll(onNavigateFeatures, '#features')}
                  className="hover:text-brand-600 transition-colors text-slate-600 cursor-pointer"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleScroll(onNavigateHowItWorks, '#how-it-works')}
                  className="hover:text-brand-600 transition-colors text-slate-600 cursor-pointer"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onCreateResume}
                  className="hover:text-brand-600 transition-colors text-brand-600 font-medium flex items-center space-x-1 cursor-pointer"
                >
                  <span>Build Resume</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* Product Principles */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">Architecture</h4>
            <ul className="space-y-2 text-xs text-slate-500">
              <li>• Centralized State Architecture</li>
              <li>• LocalStorage Persistence</li>
              <li>• Modern Recruiter Layout</li>
              <li>• Zero AI Bloat & Clean Code</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar / Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} ResumeCraft. All rights reserved.</p>
          <p className="text-slate-400">Built with React, Vite & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
