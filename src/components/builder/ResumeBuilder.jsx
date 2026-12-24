import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Save, 
  RotateCcw, 
  CheckCircle2, 
  Eye,
  Edit3,
  Columns,
  Download,
  Loader2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Trash2,
  Sparkles
} from 'lucide-react';
import BuilderSidebar, { BUILDER_SECTIONS } from './BuilderSidebar';
import PersonalInfoSection from './sections/PersonalInfoSection';
import SummarySection from './sections/SummarySection';
import EducationSection from './sections/EducationSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import ExperienceSection from './sections/ExperienceSection';
import CertificationsSection from './sections/CertificationsSection';
import AchievementsSection from './sections/AchievementsSection';
import LanguagesSection from './sections/LanguagesSection';
import HobbiesSection from './sections/HobbiesSection';
import ResumePreview from '../preview/ResumePreview';
import ConfirmationModal from '../common/ConfirmationModal';
import ToastNotification from '../common/ToastNotification';
import { INITIAL_RESUME_DATA } from '../../data/initialResumeData';
import { exportResumeToPdf } from '../../utils/pdfExport';
import { saveResumeDataToStorage } from '../../utils/resumeDataNormalizer';

export default function ResumeBuilder({ 
  resumeData, 
  onUpdateResumeData, 
  onBackToHome 
}) {
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [lastSavedTime, setLastSavedTime] = useState('Auto-saved');

  // PDF Export states
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // Zoom control state for Live Preview (80% to 120%)
  const [previewZoom, setPreviewZoom] = useState(100);

  // Toast state
  const [toast, setToast] = useState(null);

  // Confirmation modal state
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmText: '',
    confirmVariant: 'danger',
    onConfirm: () => {},
  });

  // View modes
  const [desktopView, setDesktopView] = useState('split'); // 'split' | 'form' | 'preview'
  const [mobileTab, setMobileTab] = useState('form'); // 'form' | 'preview'

  // Safe string helper for completion calculations
  const safeStr = (val) => {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val.trim();
    if (typeof val === 'number') return String(val).trim();
    if (Array.isArray(val)) return val.map(safeStr).filter(Boolean).join('\n');
    if (typeof val === 'object') return (val.name || val.title || val.skill || val.language || '').trim();
    return String(val).trim();
  };

  // Compute completion status for each of the 10 sections defensively
  const completionStatus = useMemo(() => {
    const personal = (resumeData?.personalInfo && typeof resumeData.personalInfo === 'object') ? resumeData.personalInfo : {};
    const eduList = Array.isArray(resumeData?.education) ? resumeData.education : [];
    const techList = Array.isArray(resumeData?.technicalSkills) ? resumeData.technicalSkills : [];
    const softList = Array.isArray(resumeData?.softSkills) ? resumeData.softSkills : [];
    const projList = Array.isArray(resumeData?.projects) ? resumeData.projects : [];
    const expList = Array.isArray(resumeData?.experience) ? resumeData.experience : [];
    const certList = Array.isArray(resumeData?.certifications) ? resumeData.certifications : [];
    const achList = Array.isArray(resumeData?.achievements) ? resumeData.achievements : [];
    const langList = Array.isArray(resumeData?.languages) ? resumeData.languages : [];
    const hobList = Array.isArray(resumeData?.hobbies) ? resumeData.hobbies : [];

    return [
      // 0. Personal Info
      Boolean(safeStr(personal.fullName) && safeStr(personal.email)),
      // 1. Summary
      Boolean(safeStr(resumeData?.professionalSummary).length > 15),
      // 2. Education
      Boolean(eduList.length > 0 && eduList.some(e => e && safeStr(e.degree) && safeStr(e.institution))),
      // 3. Skills
      Boolean(techList.length > 0 || softList.length > 0),
      // 4. Projects
      Boolean(projList.length > 0 && projList.some(p => p && safeStr(p.name))),
      // 5. Experience (optional)
      Boolean(expList.length > 0 && expList.some(e => e && safeStr(e.role))),
      // 6. Certifications (optional)
      Boolean(certList.length > 0 && certList.some(c => c && safeStr(c.name))),
      // 7. Achievements (optional)
      Boolean(achList.length > 0 && achList.some(a => a && safeStr(a.title))),
      // 8. Languages
      Boolean(langList.length > 0 && langList.some(l => l && (typeof l === 'string' ? Boolean(l.trim()) : Boolean(safeStr(l.language))))),
      // 9. Hobbies (optional)
      Boolean(hobList.length > 0),
    ];
  }, [resumeData]);

  // Calculate progress percentage
  const progressPercentage = useMemo(() => {
    const completedCount = completionStatus.filter(Boolean).length;
    return Math.round((completedCount / BUILDER_SECTIONS.length) * 100);
  }, [completionStatus]);

  const handleManualSave = () => {
    try {
      const success = saveResumeDataToStorage(resumeData);
      if (success) {
        setIsSaved(true);
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        setLastSavedTime(`Saved at ${timeStr}`);
        setToast({
          type: 'success',
          title: 'Saved to LocalStorage',
          description: 'Your resume data is safely stored in your browser.',
        });
        setTimeout(() => {
          setIsSaved(false);
        }, 2500);
      } else {
        throw new Error('Save storage returned false');
      }
    } catch (err) {
      console.error('Failed to save to localStorage:', err);
      setToast({
        type: 'error',
        title: 'Save Failed',
        description: 'Could not write to localStorage.',
      });
    }
  };

  const handleDownloadPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);

    try {
      const { isCutOff } = await exportResumeToPdf('resume-preview-canvas', resumeData?.personalInfo?.fullName);
      setToast(isCutOff ? {
        type: 'warning',
        title: 'Downloaded, but the end is cut off',
        description: 'Your resume is too long for one page. Shorten it or choose Multiple Pages, then download it again.',
        duration: 9000,
      } : {
        type: 'success',
        title: 'Resume Downloaded!',
        description: 'Your print-ready PDF has been generated and saved.',
      });
    } catch (err) {
      console.error('Failed to export PDF:', err);
      setToast({
        type: 'error',
        title: 'PDF Export Failed',
        description: 'An error occurred while generating the PDF. Please try again.',
      });
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const openResetModal = () => {
    setConfirmModal({
      isOpen: true,
      title: 'Load Sample Data?',
      message: 'This will replace your current fields with comprehensive sample resume details. You can edit or customize anything afterwards.',
      confirmText: 'Load Sample Data',
      confirmVariant: 'brand',
      onConfirm: () => {
        onUpdateResumeData(INITIAL_RESUME_DATA);
        setActiveSectionIndex(0);
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
        setToast({
          type: 'info',
          title: 'Sample Data Loaded',
          description: 'Resume populated with full professional sample data.',
        });
      },
    });
  };

  const openClearModal = () => {
    setConfirmModal({
      isOpen: true,
      title: 'Clear All Resume Data?',
      message: 'Are you sure you want to clear all fields? This will empty all sections to start from a completely blank canvas.',
      confirmText: 'Clear All Fields',
      confirmVariant: 'danger',
      onConfirm: () => {
        onUpdateResumeData({
          template: resumeData?.selectedTemplate || 'modern',
          selectedTemplate: resumeData?.selectedTemplate || 'modern',
          personalInfo: {
            fullName: '',
            jobTitle: '',
            photoUrl: '',
            email: '',
            phone: '',
            location: '',
            linkedin: '',
            github: '',
            portfolio: '',
          },
          professionalSummary: '',
          education: [],
          technicalSkills: [],
          softSkills: [],
          projects: [],
          experience: [],
          certifications: [],
          achievements: [],
          languages: [],
          hobbies: [],
        });
        setActiveSectionIndex(0);
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
        setToast({
          type: 'warning',
          title: 'Resume Cleared',
          description: 'All fields have been reset to blank.',
        });
      },
    });
  };

  const handleNext = () => {
    if (activeSectionIndex < BUILDER_SECTIONS.length - 1) {
      setActiveSectionIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (activeSectionIndex > 0) {
      setActiveSectionIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Zoom handlers
  const handleZoomIn = () => {
    setPreviewZoom(prev => Math.min(prev + 10, 130));
  };

  const handleZoomOut = () => {
    setPreviewZoom(prev => Math.max(prev - 10, 70));
  };

  const handleZoomReset = () => {
    setPreviewZoom(100);
  };

  // Render the current active form section
  const renderActiveSection = () => {
    switch (activeSectionIndex) {
      case 0:
        return <PersonalInfoSection data={resumeData} onChange={onUpdateResumeData} />;
      case 1:
        return <SummarySection data={resumeData} onChange={onUpdateResumeData} />;
      case 2:
        return <EducationSection data={resumeData} onChange={onUpdateResumeData} />;
      case 3:
        return <SkillsSection data={resumeData} onChange={onUpdateResumeData} />;
      case 4:
        return <ProjectsSection data={resumeData} onChange={onUpdateResumeData} />;
      case 5:
        return <ExperienceSection data={resumeData} onChange={onUpdateResumeData} />;
      case 6:
        return <CertificationsSection data={resumeData} onChange={onUpdateResumeData} />;
      case 7:
        return <AchievementsSection data={resumeData} onChange={onUpdateResumeData} />;
      case 8:
        return <LanguagesSection data={resumeData} onChange={onUpdateResumeData} />;
      case 9:
        return <HobbiesSection data={resumeData} onChange={onUpdateResumeData} />;
      default:
        return <PersonalInfoSection data={resumeData} onChange={onUpdateResumeData} />;
    }
  };

  const currentSection = BUILDER_SECTIONS[activeSectionIndex];
  const nextSection = BUILDER_SECTIONS[activeSectionIndex + 1];

  return (
    <div className="bg-slate-100/70 min-h-screen pb-20">
      {/* ================= TOP UTILITY HEADER ================= */}
      <div className="bg-white border-b border-slate-200 sticky top-16 z-40 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
            <span className="text-slate-300">|</span>
            <div className="hidden sm:flex items-center space-x-2 text-xs text-slate-500 font-medium">
              <span>Section {activeSectionIndex + 1} of {BUILDER_SECTIONS.length}:</span>
              <span className="font-semibold text-slate-900">{currentSection.title}</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Desktop View Mode Switcher */}
            <div className="hidden lg:flex items-center space-x-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
              <button
                type="button"
                onClick={() => setDesktopView('split')}
                className={`px-3 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                  desktopView === 'split' ? 'bg-white text-brand-700 shadow-2xs font-semibold' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Two-column Split Layout"
              >
                <span className="flex items-center space-x-1">
                  <Columns className="w-3.5 h-3.5" />
                  <span>Split View</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setDesktopView('form')}
                className={`px-3 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                  desktopView === 'form' ? 'bg-white text-brand-700 shadow-2xs font-semibold' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Full width form editing"
              >
                <span className="flex items-center space-x-1">
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Form Only</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setDesktopView('preview')}
                className={`px-3 py-1 rounded-lg font-medium transition-all cursor-pointer ${
                  desktopView === 'preview' ? 'bg-white text-brand-700 shadow-2xs font-semibold' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Full width resume preview"
              >
                <span className="flex items-center space-x-1">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview Only</span>
                </span>
              </button>
            </div>

            {/* Auto-save status indicator */}
            <div className="flex items-center space-x-1.5 text-xs text-emerald-700 font-medium bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden sm:inline">{lastSavedTime}</span>
              <span className="sm:hidden">Saved</span>
            </div>

            {/* Quick Download PDF Button */}
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf}
              className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shadow-xs cursor-pointer ${
                isGeneratingPdf
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-brand-600 hover:bg-brand-700 text-white hover:shadow'
              }`}
              title="Download selected resume template as A4 PDF"
            >
              {isGeneratingPdf ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span className="hidden sm:inline">Generating PDF...</span>
                  <span className="sm:hidden">PDF...</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download PDF</span>
                  <span className="sm:hidden">PDF</span>
                </>
              )}
            </button>

            {/* Reset / Sample Actions (Desktop) */}
            <button
              type="button"
              onClick={openResetModal}
              className="text-xs text-slate-500 hover:text-brand-600 px-2.5 py-1 rounded-lg hover:bg-slate-100 transition-colors hidden md:inline-flex items-center space-x-1 cursor-pointer"
              title="Reset sample details"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Sample Data</span>
            </button>

            <button
              type="button"
              onClick={openClearModal}
              className="text-xs text-slate-500 hover:text-rose-600 px-2.5 py-1 rounded-lg hover:bg-slate-100 transition-colors hidden md:inline-flex items-center space-x-1 cursor-pointer"
              title="Clear all fields"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>
      </div>

      {/* ================= MOBILE VIEW TOGGLE TABS (< lg) ================= */}
      <div className="lg:hidden bg-white border-b border-slate-200 p-2.5 sticky top-30 z-30 shadow-2xs">
        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 mb-2">
          <button
            type="button"
            onClick={() => setMobileTab('form')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              mobileTab === 'form'
                ? 'bg-white text-brand-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Resume Form</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('preview')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              mobileTab === 'preview'
                ? 'bg-brand-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Live Preview</span>
          </button>
        </div>

        {/* Mobile Quick Utility Row */}
        <div className="flex items-center justify-between px-1 text-[11px] text-slate-500">
          <span>{progressPercentage}% Complete</span>
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={openResetModal}
              className="hover:text-brand-600 flex items-center space-x-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Sample Data</span>
            </button>
            <button
              type="button"
              onClick={openClearModal}
              className="hover:text-rose-600 flex items-center space-x-1"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear</span>
            </button>
          </div>
        </div>
      </div>

      {/* ================= SECTION SELECTOR TABS & PROGRESS BAR ================= */}
      {/* Visible on mobile (when in form tab) or on desktop when form is visible */}
      {(mobileTab === 'form' || desktopView !== 'preview') && (
        <div className="bg-white border-b border-slate-200/80 py-2 px-4 sm:px-6 lg:px-8 shadow-2xs">
          <div className="max-w-7xl mx-auto space-y-2">
            {/* Horizontal Section Selector Tabs */}
            <div className="overflow-x-auto no-scrollbar py-0.5">
              <div className="flex space-x-1.5 sm:space-x-2 min-w-max">
                {BUILDER_SECTIONS.map((sec, idx) => {
                  const isCurrent = idx === activeSectionIndex;
                  const isDone = completionStatus[idx];
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => {
                        setActiveSectionIndex(idx);
                        if (mobileTab === 'preview') setMobileTab('form');
                      }}
                      className={`flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-medium flex items-center space-x-1.5 transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-brand-600 text-white shadow-2xs font-semibold'
                          : isDone
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 hover:bg-emerald-100/60'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <span className="font-mono text-[11px] opacity-80">{idx + 1}.</span>
                      <span className="whitespace-nowrap">{sec.title}</span>
                      {isDone && !isCurrent && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Completeness Mini Progress Bar */}
            <div className="flex items-center space-x-3 pt-1 border-t border-slate-100">
              <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-brand-600 h-1.5 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <span className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                {progressPercentage}% Completed ({BUILDER_SECTIONS.filter((_, i) => completionStatus[i]).length}/{BUILDER_SECTIONS.length})
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ================= MAIN CONTENT LAYOUT ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ================= LEFT PANEL: FORM ================= */}
          <div
            className={`${
              // Mobile view condition
              mobileTab === 'form' ? 'block' : 'hidden lg:block'
            } ${
              // Desktop view layout
              desktopView === 'preview'
                ? 'hidden'
                : desktopView === 'form'
                ? 'lg:col-span-12 max-w-5xl mx-auto w-full'
                : 'lg:col-span-5 space-y-6'
            }`}
          >
            {/* If in Form Only mode, render BuilderSidebar next to form on desktop */}
            {desktopView === 'form' ? (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="hidden md:block md:col-span-4 sticky top-28">
                  <BuilderSidebar
                    activeSectionIndex={activeSectionIndex}
                    onSelectSection={setActiveSectionIndex}
                    completionStatus={completionStatus}
                    progressPercentage={progressPercentage}
                  />
                </div>
                <div className="md:col-span-8 space-y-6">
                  {/* Active Form Card */}
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                    {renderActiveSection()}
                  </div>

                  {/* Bottom Form Action Bar */}
                  <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handlePrev}
                      disabled={activeSectionIndex === 0}
                      className={`w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                        activeSectionIndex === 0
                          ? 'border-slate-200 text-slate-300 bg-slate-50 cursor-not-allowed'
                          : 'border-slate-300 text-slate-700 bg-white hover:bg-slate-50 cursor-pointer'
                      }`}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>

                    <div className="flex items-center space-x-3 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={handleManualSave}
                        className={`flex-1 sm:flex-initial inline-flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          isSaved
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-700 shadow-2xs'
                            : 'border-slate-300 text-slate-700 bg-white hover:bg-slate-50'
                        }`}
                      >
                        {isSaved ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>Saved</span>
                          </>
                        ) : (
                          <>
                            <Save className="w-4 h-4 text-slate-500" />
                            <span>Save</span>
                          </>
                        )}
                      </button>

                      {activeSectionIndex < BUILDER_SECTIONS.length - 1 ? (
                        <button
                          type="button"
                          onClick={handleNext}
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 px-6 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700 transition-all shadow-sm hover:shadow active:scale-[0.99] cursor-pointer"
                        >
                          <span>Continue: {nextSection?.title?.split(' ')[0]}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleDownloadPdf}
                          disabled={isGeneratingPdf}
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold transition-all shadow-sm active:scale-[0.99] cursor-pointer"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download PDF</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Active Form Card in Split Mode */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                  {renderActiveSection()}
                </div>

                {/* Bottom Form Action Bar */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={activeSectionIndex === 0}
                    className={`w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                      activeSectionIndex === 0
                        ? 'border-slate-200 text-slate-300 bg-slate-50 cursor-not-allowed'
                        : 'border-slate-300 text-slate-700 bg-white hover:bg-slate-50 cursor-pointer'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>

                  <div className="flex items-center space-x-3 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handleManualSave}
                      className={`flex-1 sm:flex-initial inline-flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                        isSaved
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 shadow-2xs'
                          : 'border-slate-300 text-slate-700 bg-white hover:bg-slate-50'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Saved!</span>
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4 text-slate-500" />
                          <span>Save</span>
                        </>
                      )}
                    </button>

                    {activeSectionIndex < BUILDER_SECTIONS.length - 1 ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 px-6 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700 transition-all shadow-sm hover:shadow active:scale-[0.99] cursor-pointer"
                      >
                        <span>Continue: {nextSection?.title?.split(' ')[0]}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <div className="flex items-center space-x-2 w-full sm:w-auto">
                        <button
                          type="button"
                          onClick={handleManualSave}
                          className="inline-flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-700 text-xs font-semibold hover:bg-emerald-100 transition-all cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>All Saved</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleDownloadPdf}
                          disabled={isGeneratingPdf}
                          className={`flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold transition-all shadow-sm active:scale-[0.99] cursor-pointer ${
                            isGeneratingPdf ? 'opacity-75 cursor-not-allowed' : ''
                          }`}
                        >
                          {isGeneratingPdf ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Generating...</span>
                            </>
                          ) : (
                            <>
                              <Download className="w-4 h-4" />
                              <span>Download PDF</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* ================= RIGHT PANEL: LIVE RESUME PREVIEW ================= */}
          <div
            className={`${
              // Mobile view condition
              mobileTab === 'preview' ? 'block' : 'hidden lg:block'
            } ${
              // Desktop view layout
              desktopView === 'form'
                ? 'hidden'
                : desktopView === 'preview'
                ? 'lg:col-span-12 max-w-4xl mx-auto w-full'
                : 'lg:col-span-7 sticky top-28'
            }`}
          >
            {/* Live Preview Container Card */}
            <div className="space-y-4">
              {/* Preview Header Toolbar Strip */}
              <div className="flex items-center justify-between px-3.5 py-2.5 bg-slate-900 text-white rounded-xl text-xs shadow-xs">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="font-semibold">Live Resume Preview</span>
                  <span className="text-slate-400">•</span>
                  <span className="text-brand-300 font-medium text-[11px]">Modern Layout</span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-300 font-mono text-[11px]">A4 Format</span>
                </div>

                <div className="flex items-center space-x-2">
                  {/* Zoom Controls */}
                  <div className="hidden sm:flex items-center space-x-1 bg-slate-800 px-2 py-0.5 rounded-lg text-slate-300 text-[11px]">
                    <button
                      type="button"
                      onClick={handleZoomOut}
                      className="p-1 hover:text-white transition-colors cursor-pointer"
                      title="Zoom Out"
                    >
                      <ZoomOut className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={handleZoomReset}
                      className="px-1.5 font-mono hover:text-white cursor-pointer"
                      title="Reset Zoom to 100%"
                    >
                      {previewZoom}%
                    </button>
                    <button
                      type="button"
                      onClick={handleZoomIn}
                      className="p-1 hover:text-white transition-colors cursor-pointer"
                      title="Zoom In"
                    >
                      <ZoomIn className="w-3 h-3" />
                    </button>
                  </div>

                  {mobileTab === 'preview' && (
                    <button
                      type="button"
                      onClick={() => setMobileTab('form')}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 hover:text-white text-xs font-medium hover:bg-slate-700 transition-colors cursor-pointer"
                    >
                      Edit Form
                    </button>
                  )}

                  {/* Primary Download Button directly on preview */}
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={isGeneratingPdf}
                    className={`inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer ${
                      isGeneratingPdf
                        ? 'bg-slate-700 text-slate-300 cursor-not-allowed'
                        : 'bg-brand-500 hover:bg-brand-400 text-white hover:shadow-md'
                    }`}
                    title="Download selected template as PDF"
                  >
                    {isGeneratingPdf ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                        <span>Generating PDF...</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5 text-white" />
                        <span>Download PDF</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Scrollable Preview Canvas Wrapper */}
              <div className="max-h-[calc(100vh-10rem)] overflow-y-auto [scrollbar-gutter:stable] pr-1 pb-4 rounded-2xl">
                <ResumePreview 
                  data={resumeData} 
                  zoom={previewZoom} 
                  onChangePageMode={(newMode) => {
                    onUpdateResumeData({
                      ...resumeData,
                      pageMode: newMode,
                    });
                    const modeLabels = {
                      auto: 'Auto Fit Mode',
                      one_page: 'Fit to 1 Page',
                      multi_page: 'Multiple Pages',
                    };
                    setToast({
                      type: 'info',
                      title: modeLabels[newMode] || 'Layout Updated',
                      description: `Resume layout set to ${modeLabels[newMode] || newMode}.`,
                    });
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={confirmModal.isOpen}
        title={confirmModal.title}
        message={confirmModal.message}
        confirmText={confirmModal.confirmText}
        confirmVariant={confirmModal.confirmVariant}
        onConfirm={confirmModal.onConfirm}
        onCancel={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
      />

      {/* Toast Notification */}
      <ToastNotification
        toast={toast}
        onDismiss={() => setToast(null)}
      />
    </div>
  );
}
