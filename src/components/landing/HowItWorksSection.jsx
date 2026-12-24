import React from 'react';
import { UserCheck, FileCheck2, DownloadCloud } from 'lucide-react';

export default function HowItWorksSection() {
  const steps = [
    {
      step: '01',
      title: 'Enter Resume Details',
      description: 'Fill in your education, technical skills, projects, and experiences with structured, guided inputs.',
      icon: UserCheck,
    },
    {
      step: '02',
      title: 'Instant Live Preview',
      description: 'Review your resume formatted in real-time using our recruiter-approved Modern A4 layout.',
      icon: FileCheck2,
    },
    {
      step: '03',
      title: 'Download Print-Ready PDF',
      description: 'Export a sharp, standardized PDF document directly from your browser, ready for job applications.',
      icon: DownloadCloud,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-2">How It Works</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Three simple steps to your new resume
          </p>
          <p className="mt-3 text-slate-600 text-base">
            A fast, direct process from entering your details to a downloadable, professional document.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-extrabold font-mono text-brand-600">
                      {item.step}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center text-brand-700">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center text-xs font-medium text-slate-400">
                  <span>Step {index + 1} of 3</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
