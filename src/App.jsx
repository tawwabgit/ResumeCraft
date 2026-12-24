import React, { useState, useEffect } from 'react';
import Navbar from './components/common/Navbar';
import HeroSection from './components/landing/HeroSection';
import FeaturesSection from './components/landing/FeaturesSection';
import HowItWorksSection from './components/landing/HowItWorksSection';
import TemplatePreviewSection from './components/landing/TemplatePreviewSection';
import FinalCtaSection from './components/landing/FinalCtaSection';
import ResumeBuilder from './components/builder/ResumeBuilder';
import Footer from './components/common/Footer';
import { INITIAL_RESUME_DATA } from './data/initialResumeData';

import { loadResumeDataFromStorage, saveResumeDataToStorage, VIEW_STORAGE_KEY } from './utils/resumeDataNormalizer';

export default function App() {
  // Navigation view state: 'home' | 'builder' (restored from localStorage)
  const [currentView, setCurrentView] = useState(() => {
    try {
      const saved = localStorage.getItem(VIEW_STORAGE_KEY);
      if (saved === 'builder') return 'builder';
      if (saved === 'home' || saved === 'landing') return 'home';
    } catch (e) {
      // ignore storage errors
    }
    return 'home';
  });

  // Single centralized resume data state adhering to AGENTS.md with safe loading & normalization
  const [resumeData, setResumeData] = useState(() => {
    return loadResumeDataFromStorage();
  });

  // Persist currentView to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(VIEW_STORAGE_KEY, currentView === 'builder' ? 'builder' : 'home');
    } catch (e) {
      // ignore storage errors
    }
  }, [currentView]);

  // Sync centralized data to localStorage safely with backup
  useEffect(() => {
    saveResumeDataToStorage(resumeData);
  }, [resumeData]);

  const handleCreateResume = () => {
    setCurrentView('builder');
    try {
      localStorage.setItem(VIEW_STORAGE_KEY, 'builder');
    } catch (e) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToLanding = () => {
    setCurrentView('home');
    try {
      localStorage.setItem(VIEW_STORAGE_KEY, 'home');
    } catch (e) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateTemplates = () => {
    if (currentView !== 'home' && currentView !== 'landing') {
      setCurrentView('home');
      try {
        localStorage.setItem(VIEW_STORAGE_KEY, 'home');
      } catch (e) {}
      setTimeout(() => {
        const el = document.getElementById('templates');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      const el = document.getElementById('templates');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateFeatures = () => {
    if (currentView !== 'home' && currentView !== 'landing') {
      setCurrentView('home');
      try {
        localStorage.setItem(VIEW_STORAGE_KEY, 'home');
      } catch (e) {}
      setTimeout(() => {
        const el = document.getElementById('features');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      const el = document.getElementById('features');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateHowItWorks = () => {
    if (currentView !== 'home' && currentView !== 'landing') {
      setCurrentView('home');
      try {
        localStorage.setItem(VIEW_STORAGE_KEY, 'home');
      } catch (e) {}
      setTimeout(() => {
        const el = document.getElementById('how-it-works');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      const el = document.getElementById('how-it-works');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-brand-500 selection:text-white">
      {/* Navigation Bar */}
      <Navbar 
        currentView={currentView}
        onNavigateHome={handleBackToLanding}
        onCreateResume={handleCreateResume}
        onNavigateTemplates={handleNavigateTemplates}
        onNavigateFeatures={handleNavigateFeatures}
        onNavigateHowItWorks={handleNavigateHowItWorks}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentView !== 'builder' ? (
          <>
            <HeroSection 
              onCreateResume={handleCreateResume}
              onExploreTemplates={handleNavigateTemplates}
            />
            <FeaturesSection />
            <HowItWorksSection />
            <TemplatePreviewSection 
              onCreateResume={handleCreateResume}
            />
            <FinalCtaSection 
              onCreateResume={handleCreateResume}
            />
          </>
        ) : (
          <ResumeBuilder 
            resumeData={resumeData}
            onUpdateResumeData={setResumeData}
            onBackToHome={handleBackToLanding}
          />
        )}
      </main>

      {/* Footer */}
      <Footer 
        onNavigateHome={handleBackToLanding}
        onCreateResume={handleCreateResume}
        onNavigateTemplates={handleNavigateTemplates}
        onNavigateFeatures={handleNavigateFeatures}
        onNavigateHowItWorks={handleNavigateHowItWorks}
      />
    </div>
  );
}
