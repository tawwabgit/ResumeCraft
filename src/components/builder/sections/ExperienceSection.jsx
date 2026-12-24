import React from 'react';
import { Plus, Trash2, Briefcase, Building, MapPin, Calendar, Info } from 'lucide-react';

export default function ExperienceSection({ data, onChange }) {
  const experienceList = data.experience || [];

  const handleAdd = () => {
    const newEntry = {
      id: `exp-${Date.now()}`,
      company: '',
      role: '',
      location: '',
      startDate: '',
      endDate: '',
      description: '',
    };
    onChange({
      ...data,
      experience: [...experienceList, newEntry],
    });
  };

  const handleRemove = (id) => {
    onChange({
      ...data,
      experience: experienceList.filter((item) => item.id !== id),
    });
  };

  const handleItemChange = (id, field, value) => {
    onChange({
      ...data,
      experience: experienceList.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Work Experience / Internships</h2>
            <span className="text-[11px] font-semibold text-brand-700 bg-brand-50 border border-brand-200 px-2.5 py-0.5 rounded-full">
              Optional
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            List professional roles, internships, freelance gigs, or research positions.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-brand-50 text-brand-700 border border-brand-200 text-xs font-semibold hover:bg-brand-100 transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Experience</span>
        </button>
      </div>

      {/* Student / Fresh Graduate Note */}
      <div className="p-3.5 rounded-xl bg-slate-100/80 border border-slate-200 text-slate-600 text-xs flex items-start space-x-2.5">
        <Info className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
        <p>
          <strong>Student or recent graduate?</strong> If you do not have formal workplace experience, feel free to skip this section or include academic research, freelance projects, or volunteer work.
        </p>
      </div>

      {/* Experience List */}
      {experienceList.length === 0 ? (
        <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-2xl p-6 bg-slate-50/50">
          <Briefcase className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">No work experience added</p>
          <p className="text-xs text-slate-400 mt-1">This section is optional. You can leave it empty or add internships.</p>
          <button
            type="button"
            onClick={handleAdd}
            className="mt-4 inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Experience Entry</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {experienceList.map((exp, index) => (
            <div
              key={exp.id || index}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center text-xs font-bold font-mono">
                    {index + 1}
                  </div>
                  <span className="text-xs font-semibold text-slate-800">
                    {exp.role ? `${exp.role} at ${exp.company || 'Company'}` : 'New Experience Entry'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemove(exp.id)}
                  className="inline-flex items-center space-x-1 text-xs text-rose-600 hover:text-rose-700 p-1.5 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                  title="Remove this experience"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Remove</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Job Role */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Job Role / Title <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. Frontend Developer or Software Engineering Intern"
                      value={exp.role || ''}
                      onChange={(e) => handleItemChange(exp.id, 'role', e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>

                {/* Company Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Company / Organization <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Building className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. Software Innovation Labs (Demo)"
                      value={exp.company || ''}
                      onChange={(e) => handleItemChange(exp.id, 'company', e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Location
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. New York, NY or Remote"
                      value={exp.location || ''}
                      onChange={(e) => handleItemChange(exp.id, 'location', e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>

                {/* Dates (Start & End) */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Start Date
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-400">
                        <Calendar className="w-3.5 h-3.5" />
                      </div>
                      <input
                        type="text"
                        placeholder="e.g. Jun 2021"
                        value={exp.startDate || ''}
                        onChange={(e) => handleItemChange(exp.id, 'startDate', e.target.value)}
                        className="w-full pl-8 pr-2.5 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      End Date
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-400">
                        <Calendar className="w-3.5 h-3.5" />
                      </div>
                      <input
                        type="text"
                        placeholder="e.g. Present"
                        value={exp.endDate || ''}
                        onChange={(e) => handleItemChange(exp.id, 'endDate', e.target.value)}
                        className="w-full pl-8 pr-2.5 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Key Responsibilities & Achievements
                  </label>
                  <textarea
                    rows={3}
                    placeholder="• Engineered customer-facing React components improving page speed by 25%&#10;• Collaborated with product designers to ship responsive design systems..."
                    value={exp.description || ''}
                    onChange={(e) => handleItemChange(exp.id, 'description', e.target.value)}
                    className="w-full p-3 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all leading-relaxed"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
