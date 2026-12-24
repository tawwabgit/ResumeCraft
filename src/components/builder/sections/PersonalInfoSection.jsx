import React from 'react';
import { User, Mail, Phone, MapPin, Linkedin, Github, Globe, Image, AlertCircle } from 'lucide-react';

export default function PersonalInfoSection({ data, onChange }) {
  const handleChange = (field, value) => {
    onChange({
      ...data,
      personalInfo: {
        ...data.personalInfo,
        [field]: value,
      },
    });
  };

  const personal = data.personalInfo || {};

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Personal Information</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Provide your primary contact details and online presence so employers can reach you.
        </p>
      </div>

      {/* Core Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Full Name <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              required
              placeholder="e.g. Jordan Sample"
              value={personal.fullName || ''}
              onChange={(e) => handleChange('fullName', e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 bg-white rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
            />
          </div>
          {!(typeof personal.fullName === 'string' && personal.fullName.trim()) && (
            <p className="mt-1 text-[11px] text-amber-600 flex items-center space-x-1">
              <AlertCircle className="w-3 h-3" />
              <span>Full name is recommended for your resume header</span>
            </p>
          )}
        </div>

        {/* Job Title / Target Role */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Professional Job Title / Target Role
          </label>
          <input
            type="text"
            placeholder="e.g. Software Developer / CS Student"
            value={personal.jobTitle || ''}
            onChange={(e) => handleChange('jobTitle', e.target.value)}
            className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
          />
        </div>

        {/* Email Address */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Email Address <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="email"
              placeholder="alex.morgan@example.com"
              value={personal.email || ''}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 bg-white rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
            />
          </div>
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Phone Number
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Phone className="w-4 h-4" />
            </div>
            <input
              type="tel"
              placeholder="+1 (555) 234-5678"
              value={personal.phone || ''}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 bg-white rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
            />
          </div>
        </div>

        {/* Location / City, Country */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Location
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <MapPin className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="e.g. San Francisco, CA or Remote"
              value={personal.location || ''}
              onChange={(e) => handleChange('location', e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 bg-white rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
            />
          </div>
        </div>

        {/* Profile Photo URL (optional) */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Profile Photo URL <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Image className="w-4 h-4" />
            </div>
            <input
              type="url"
              placeholder="https://example.com/avatar.jpg"
              value={personal.photoUrl || ''}
              onChange={(e) => handleChange('photoUrl', e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 bg-white rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Online Profiles & Links */}
      <div className="pt-6 border-t border-slate-200/80">
        <h3 className="text-sm font-bold text-slate-900 mb-1">Web & Social Profiles</h3>
        <p className="text-xs text-slate-500 mb-4">
          Add links to your professional profiles and personal portfolio.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* LinkedIn */}
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              LinkedIn URL
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Linkedin className="w-3.5 h-3.5 text-blue-600" />
              </div>
              <input
                type="url"
                placeholder="linkedin.com/in/username"
                value={personal.linkedin || ''}
                onChange={(e) => handleChange('linkedin', e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
              />
            </div>
          </div>

          {/* GitHub */}
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              GitHub URL
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Github className="w-3.5 h-3.5 text-slate-700" />
              </div>
              <input
                type="url"
                placeholder="github.com/username"
                value={personal.github || ''}
                onChange={(e) => handleChange('github', e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
              />
            </div>
          </div>

          {/* Portfolio */}
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Portfolio URL
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Globe className="w-3.5 h-3.5 text-brand-600" />
              </div>
              <input
                type="url"
                placeholder="https://yourportfolio.dev"
                value={personal.portfolio || ''}
                onChange={(e) => handleChange('portfolio', e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
