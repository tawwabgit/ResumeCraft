import React from 'react';
import { 
  User, 
  FileText, 
  GraduationCap, 
  Code2, 
  FolderGit2, 
  Briefcase, 
  Award, 
  Trophy, 
  Languages, 
  Heart, 
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

export const BUILDER_SECTIONS = [
  { id: 'personal', title: 'Personal Information', icon: User, optional: false },
  { id: 'summary', title: 'Professional Summary', icon: FileText, optional: false },
  { id: 'education', title: 'Education', icon: GraduationCap, optional: false },
  { id: 'skills', title: 'Skills (Tech & Soft)', icon: Code2, optional: false },
  { id: 'projects', title: 'Projects', icon: FolderGit2, optional: false },
  { id: 'experience', title: 'Experience / Internship', icon: Briefcase, optional: true },
  { id: 'certifications', title: 'Certifications', icon: Award, optional: true },
  { id: 'achievements', title: 'Achievements', icon: Trophy, optional: true },
  { id: 'languages', title: 'Languages', icon: Languages, optional: false },
  { id: 'hobbies', title: 'Hobbies & Interests', icon: Heart, optional: true },
];

export default function BuilderSidebar({ 
  activeSectionIndex, 
  onSelectSection, 
  completionStatus,
  progressPercentage 
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 flex flex-col h-full">
      {/* Progress Header */}
      <div className="mb-5 pb-4 border-b border-slate-100">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-2">
          <span>Resume Completeness</span>
          <span className="text-brand-600 font-mono">{progressPercentage}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-brand-600 h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <p className="text-[11px] text-slate-400 mt-2">
          {BUILDER_SECTIONS.filter((_, i) => completionStatus[i]).length} of {BUILDER_SECTIONS.length} sections completed
        </p>
      </div>

      {/* Section Links List */}
      <nav className="space-y-1.5 flex-1" aria-label="Resume Sections">
        {BUILDER_SECTIONS.map((section, idx) => {
          const Icon = section.icon;
          const isActive = idx === activeSectionIndex;
          const isCompleted = completionStatus[idx];

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onSelectSection(idx)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all text-left group cursor-pointer ${
                isActive
                  ? 'bg-brand-50/80 text-brand-700 border border-brand-200/80 shadow-2xs font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center space-x-2.5 truncate">
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-2xs'
                      : isCompleted
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                      : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="truncate">{section.title}</span>
              </div>

              <div className="flex items-center space-x-1.5 ml-2 flex-shrink-0">
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : section.optional ? (
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider">Opt</span>
                ) : null}
                <ChevronRight className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isActive ? 'translate-x-0.5 text-brand-600' : 'opacity-0 group-hover:opacity-100'}`} />
              </div>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
