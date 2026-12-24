import React, { useState } from 'react';
import { FileText, ArrowRight, Menu, X, LayoutTemplate, Sparkles, HelpCircle, PenTool, Download } from 'lucide-react';

export default function Navbar({ 
  currentView = 'landing',
  onNavigateHome,
  onCreateResume, 
  onNavigateTemplates, 
  onNavigateFeatures,
  onNavigateHowItWorks,
  onDownloadPdf
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (callback, hash) => {
    setMobileMenuOpen(false);
    if (callback) {
      callback();
    } else if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const isLanding = currentView === 'landing';
  const isBuilder = currentView === 'builder';

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo / Name */}
        <a 
          href="#" 
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick(onNavigateHome);
          }}
          className="flex items-center space-x-2.5 group cursor-pointer"
          title="ResumeCraft - Home"
        >
          <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-sm group-hover:bg-brand-700 transition-colors">
            <FileText className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl text-slate-900 tracking-tight leading-none">
              ResumeCraft
            </span>
            <span className="text-[10px] text-slate-400 font-medium tracking-wide">
              Resume Builder
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 text-sm font-medium text-slate-600">
          <button 
            type="button" 
            onClick={() => handleLinkClick(onNavigateHome)}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              isLanding ? 'text-brand-600 font-semibold bg-brand-50' : 'hover:text-brand-600 hover:bg-slate-50'
            }`}
          >
            Home
          </button>

          <button 
            type="button" 
            onClick={() => handleLinkClick(onCreateResume)}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center space-x-1.5 ${
              isBuilder ? 'text-brand-600 font-semibold bg-brand-50' : 'hover:text-brand-600 hover:bg-slate-50'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Builder</span>
          </button>

          <button 
            type="button" 
            onClick={() => handleLinkClick(onNavigateTemplates, '#templates')}
            className="px-3 py-1.5 rounded-lg hover:text-brand-600 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Resume Design
          </button>

          <button 
            type="button" 
            onClick={() => handleLinkClick(onNavigateFeatures, '#features')}
            className="px-3 py-1.5 rounded-lg hover:text-brand-600 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Features
          </button>

          <button 
            type="button" 
            onClick={() => handleLinkClick(onNavigateHowItWorks, '#how-it-works')}
            className="px-3 py-1.5 rounded-lg hover:text-brand-600 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            How It Works
          </button>
        </nav>

        {/* Desktop Primary CTA Button */}
        <div className="hidden md:flex items-center space-x-3">
          {isBuilder ? (
            <>
              {onDownloadPdf && (
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700 transition-all shadow-xs cursor-pointer active:scale-[0.98]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
              )}
              <button
                type="button"
                onClick={onNavigateHome}
                className="px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Exit to Home
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onCreateResume}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700 transition-all shadow-sm hover:shadow active:scale-[0.99] cursor-pointer"
            >
              <span>Build Resume</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-5 space-y-2 shadow-lg">
          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateHome)}
            className={`w-full text-left py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
              isLanding ? 'text-brand-600 font-semibold bg-brand-50' : 'text-slate-700 hover:text-brand-600'
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick(onCreateResume)}
            className={`w-full text-left py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
              isBuilder ? 'text-brand-600 font-semibold bg-brand-50' : 'text-slate-700 hover:text-brand-600'
            }`}
          >
            Resume Builder
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateTemplates, '#templates')}
            className="w-full text-left py-2 px-3 rounded-lg text-sm font-medium text-slate-700 hover:text-brand-600 transition-colors"
          >
            Resume Design
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateFeatures, '#features')}
            className="w-full text-left py-2 px-3 rounded-lg text-sm font-medium text-slate-700 hover:text-brand-600 transition-colors"
          >
            Features
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateHowItWorks, '#how-it-works')}
            className="w-full text-left py-2 px-3 rounded-lg text-sm font-medium text-slate-700 hover:text-brand-600 transition-colors"
          >
            How It Works
          </button>

          <div className="pt-2">
            {isBuilder ? (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateHome();
                }}
                className="w-full py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors text-center cursor-pointer"
              >
                Exit to Home
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onCreateResume();
                }}
                className="w-full flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700 shadow-sm transition-colors cursor-pointer"
              >
                <span>Create My Resume</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
