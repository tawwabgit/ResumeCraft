import React from 'react';
import { Plus, Trash2, GraduationCap, Building2, MapPin, Calendar, Award } from 'lucide-react';

export default function EducationSection({ data, onChange }) {
  const educationList = data.education || [];

  const handleAdd = () => {
    const newEntry = {
      id: `edu-${Date.now()}`,
      degree: '',
      institution: '',
      location: '',
      startYear: '',
      endYear: '',
      grade: '',
    };
    onChange({
      ...data,
      education: [...educationList, newEntry],
    });
  };

  const handleRemove = (id) => {
    onChange({
      ...data,
      education: educationList.filter((item) => item.id !== id),
    });
  };

  const handleItemChange = (id, field, value) => {
    onChange({
      ...data,
      education: educationList.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Education</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Add your degrees, diplomas, colleges, and academic accomplishments.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-brand-50 text-brand-700 border border-brand-200 text-xs font-semibold hover:bg-brand-100 transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Education</span>
        </button>
      </div>

      {/* Education Items List */}
      {educationList.length === 0 ? (
        <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-2xl p-6 bg-slate-50/50">
          <GraduationCap className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">No education entries added</p>
          <p className="text-xs text-slate-400 mt-1">Click below to add your academic degrees or courses.</p>
          <button
            type="button"
            onClick={handleAdd}
            className="mt-4 inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Education Entry</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {educationList.map((edu, index) => (
            <div
              key={edu.id || index}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center text-xs font-bold font-mono">
                    {index + 1}
                  </div>
                  <span className="text-xs font-semibold text-slate-800">
                    {edu.degree || 'New Education Entry'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemove(edu.id)}
                  className="inline-flex items-center space-x-1 text-xs text-rose-600 hover:text-rose-700 p-1.5 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                  title="Remove this entry"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Remove</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Degree / Course */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Degree / Course <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. B.S. in Computer Science"
                      value={edu.degree || ''}
                      onChange={(e) => handleItemChange(edu.id, 'degree', e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>

                {/* College / University */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    College / University <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. UC Berkeley"
                      value={edu.institution || ''}
                      onChange={(e) => handleItemChange(edu.id, 'institution', e.target.value)}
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
                      placeholder="e.g. Berkeley, CA"
                      value={edu.location || ''}
                      onChange={(e) => handleItemChange(edu.id, 'location', e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>

                {/* CGPA / Percentage */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    CGPA / Percentage / Grade
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Award className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. 3.8 GPA or 85%"
                      value={edu.grade || ''}
                      onChange={(e) => handleItemChange(edu.id, 'grade', e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>

                {/* Start Year */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Start Year
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. 2018"
                      value={edu.startYear || ''}
                      onChange={(e) => handleItemChange(edu.id, 'startYear', e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>

                {/* End Year */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    End Year (or Expected)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. 2022 or Present"
                      value={edu.endYear || ''}
                      onChange={(e) => handleItemChange(edu.id, 'endYear', e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
