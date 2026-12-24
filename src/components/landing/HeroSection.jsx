import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  MapPin, 
  Mail, 
  Phone, 
  Globe, 
  CheckCircle, 
  Briefcase, 
  GraduationCap, 
  Code, 
  Eye
} from 'lucide-react';

export default function HeroSection({ onCreateResume, onExploreTemplates }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-200/80 bg-gradient-to-b from-white via-slate-50/50 to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-200/70 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-brand-600" />
              <span>Simple, Modern & Creative Resume Builder</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Build a Resume That <span className="text-brand-600 underline decoration-brand-200 underline-offset-4">Represents You</span>.
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Create a professional resume in minutes. Enter your details, preview your resume in real time, and download your print-ready PDF.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={onCreateResume}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-7 py-3.5 rounded-xl bg-brand-600 text-white font-semibold text-base hover:bg-brand-700 transition-all shadow-md shadow-brand-500/20 hover:shadow-lg hover:shadow-brand-500/30 active:scale-[0.99] cursor-pointer"
              >
                <span>Create My Resume</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreTemplates}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-3.5 rounded-xl bg-white text-slate-700 font-semibold text-base border border-slate-300 hover:bg-slate-50 hover:text-slate-900 transition-all shadow-xs cursor-pointer"
              >
                <span>Explore Resume Design</span>
              </button>
            </div>

            {/* Highlights List */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-slate-500 font-medium">
              <div className="flex items-center space-x-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>No sign-up required</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Instant live preview</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Clean PDF export</span>
              </div>
            </div>
          </div>

          {/* Right Column: Realistic Resume Mockup */}
          <div className="lg:col-span-6 relative flex justify-center">
            {/* Subtle decorative glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-brand-100 to-indigo-100 rounded-3xl blur-2xl opacity-60 pointer-events-none -z-10" />

            {/* Live Preview Floating Badge */}
            <div className="absolute -top-3 right-4 sm:right-8 z-20 flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-900 text-white text-xs font-semibold shadow-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <Eye className="w-3.5 h-3.5 text-brand-300" />
              <span>Live Preview Mockup</span>
            </div>

            {/* Resume Document Frame */}
            <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl shadow-slate-300/40 border border-slate-200 overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
              {/* Document Header Accent Bar */}
              <div className="h-2 bg-gradient-to-r from-brand-600 via-brand-500 to-indigo-600" />

              <div className="p-6 sm:p-8 space-y-5 text-left text-xs leading-normal">
                {/* Personal Information Header */}
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Jordan Sample</h2>
                  <p className="text-xs sm:text-sm font-semibold text-brand-600 mt-0.5">Computer Science Student / Software Developer</p>
                  
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-slate-500 text-[11px]">
                    <span className="flex items-center space-x-1">
                      <Mail className="w-3 h-3 text-slate-400" />
                      <span>jordan.sample@example.com</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Phone className="w-3 h-3 text-slate-400" />
                      <span>+91 XXXXX XXXXX</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>Maharashtra, India</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Globe className="w-3 h-3 text-slate-400" />
                      <span>jordansample.example</span>
                    </span>
                  </div>
                </div>

                {/* Professional Summary */}
                <div>
                  <h3 className="text-[11px] uppercase tracking-wider font-bold text-slate-900 mb-1.5 flex items-center space-x-1.5">
                    <span>Professional Summary</span>
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-[11px]">
                    Dedicated Computer Science student and aspiring software developer with solid foundations in Python, JavaScript, React, and SQL. Experienced in full-stack web apps, machine learning models, and IoT prototypes with a passion for clean code and problem solving.
                  </p>
                </div>

                {/* Projects Section */}
                <div>
                  <h3 className="text-[11px] uppercase tracking-wider font-bold text-slate-900 mb-2 flex items-center space-x-1.5">
                    <Briefcase className="w-3 h-3 text-brand-600" />
                    <span>Featured Projects</span>
                  </h3>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-semibold text-slate-800 text-xs">ResumeCraft — Interactive Resume Builder</div>
                          <div className="text-slate-500 text-[11px]">React, JavaScript, Tailwind CSS, LocalStorage</div>
                        </div>
                        <span className="text-[10px] font-medium text-brand-600 bg-brand-50 border border-brand-200 px-2 py-0.5 rounded">Featured</span>
                      </div>
                      <ul className="mt-1.5 space-y-1 text-slate-600 list-disc list-inside text-[11px]">
                        <li>Developed single-page application with live preview and A4 page layout.</li>
                        <li>Implemented client-side PDF export and persistent local state management.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Education & Skills Dual Column */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                  {/* Education */}
                  <div>
                    <h3 className="text-[11px] uppercase tracking-wider font-bold text-slate-900 mb-1.5 flex items-center space-x-1.5">
                      <GraduationCap className="w-3 h-3 text-brand-600" />
                      <span>Education</span>
                    </h3>
                    <div className="font-semibold text-slate-800 text-xs">B.Tech in Computer Science</div>
                    <div className="text-slate-500 text-[11px]">Technical University (Demo) • 8.6 CGPA</div>
                  </div>

                  {/* Technical Skills */}
                  <div>
                    <h3 className="text-[11px] uppercase tracking-wider font-bold text-slate-900 mb-1.5 flex items-center space-x-1.5">
                      <Code className="w-3 h-3 text-brand-600" />
                      <span>Technical Skills</span>
                    </h3>
                    <div className="flex flex-wrap gap-1">
                      {['Python', 'JavaScript', 'React', 'SQL', 'Git', 'Machine Learning'].map((skill) => (
                        <span key={skill} className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Subtle Bar */}
              <div className="bg-slate-50 px-6 py-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="font-medium">Layout: Modern A4 Design</span>
                <span className="text-emerald-600 font-semibold">Ready to Customize</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
