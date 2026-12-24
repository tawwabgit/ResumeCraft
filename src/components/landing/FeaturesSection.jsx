import React from 'react';
import { Sliders, Eye, Download } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      title: 'Easy to Build',
      description: 'Enter your information through a simple and organized builder.',
      icon: Sliders,
      badge: 'Intuitive Form',
      color: 'text-brand-600 bg-brand-50 border-brand-200/60',
    },
    {
      title: 'Live Preview',
      description: 'See your resume update as you enter your information in real-time.',
      icon: Eye,
      badge: 'Real-time Sync',
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200/60',
    },
    {
      title: 'Download as PDF',
      description: 'Export your finished resume as a professional, print-ready PDF.',
      icon: Download,
      badge: 'Print-Ready',
      color: 'text-amber-600 bg-amber-50 border-amber-200/60',
    },
  ];

  return (
    <section id="features" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-2">Features</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Everything you need for a standout resume
          </p>
          <p className="mt-3 text-slate-600 text-base">
            No complicated workflows or unnecessary steps. Just pure, focused resume crafting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 sm:p-7 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-brand-300 hover:bg-white hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${item.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500 bg-white px-2.5 py-1 rounded-full border border-slate-200 shadow-2xs">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

