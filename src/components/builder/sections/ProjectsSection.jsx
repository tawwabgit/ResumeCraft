import React from 'react';
import { Plus, Trash2, FolderGit2, Calendar, Cpu } from 'lucide-react';

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

// Easily extendable year range covering at least 2020-2027
export const PROJECT_YEARS = [
  '2030',
  '2029',
  '2028',
  '2027',
  '2026',
  '2025',
  '2024',
  '2023',
  '2022',
  '2021',
  '2020',
  '2019',
  '2018',
  '2017',
  '2016',
  '2015',
];

export default function ProjectsSection({ data, onChange }) {
  const projectsList = data.projects || [];

  const handleAdd = () => {
    const newEntry = {
      id: `proj-${Date.now()}`,
      name: '',
      description: '',
      technologies: '',
      projectDateMonth: '',
      projectDateYear: '',
      month: '',
      year: '',
    };
    onChange({
      ...data,
      projects: [...projectsList, newEntry],
    });
  };

  const handleRemove = (id) => {
    onChange({
      ...data,
      projects: projectsList.filter((item) => item.id !== id),
    });
  };

  const handleItemChange = (id, field, value) => {
    onChange({
      ...data,
      projects: projectsList.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const handleDateChange = (id, field, value) => {
    onChange({
      ...data,
      projects: projectsList.map((item) => {
        if (item.id === id) {
          const updated = { ...item };
          if (field === 'month') {
            updated.month = value;
            updated.projectDateMonth = value;
          } else if (field === 'year') {
            updated.year = value;
            updated.projectDateYear = value;
          }
          return updated;
        }
        return item;
      }),
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Featured Projects</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Showcase technical applications, open-source work, or side projects that demonstrate your ability.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-brand-50 text-brand-700 border border-brand-200 text-xs font-semibold hover:bg-brand-100 transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      {/* Projects List */}
      {projectsList.length === 0 ? (
        <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-2xl p-6 bg-slate-50/50">
          <FolderGit2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">No projects added yet</p>
          <p className="text-xs text-slate-400 mt-1">Projects provide concrete proof of your problem-solving capability.</p>
          <button
            type="button"
            onClick={handleAdd}
            className="mt-4 inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add First Project</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {projectsList.map((proj, index) => (
            <div
              key={proj.id || index}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center text-xs font-bold font-mono">
                    {index + 1}
                  </div>
                  <span className="text-xs font-semibold text-slate-800">
                    {proj.name || 'New Project'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemove(proj.id)}
                  className="inline-flex items-center space-x-1 text-xs text-rose-600 hover:text-rose-700 p-1.5 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                  title="Remove this project"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Remove</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Project Name */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Project Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. ResumeCraft — Interactive Resume Builder"
                    value={proj.name || ''}
                    onChange={(e) => handleItemChange(proj.id, 'name', e.target.value)}
                    className="w-full px-3.5 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                  />
                </div>

                {/* Project Description & Impact */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Description & Impact
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe what problem the project solved, key features built, and measurable results or users served..."
                    value={proj.description || ''}
                    onChange={(e) => handleItemChange(proj.id, 'description', e.target.value)}
                    className="w-full p-3 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all leading-relaxed"
                  />
                </div>

                {/* Technologies Used */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Technologies Used
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. React, JavaScript, Tailwind CSS, LocalStorage"
                      value={proj.technologies || ''}
                      onChange={(e) => handleItemChange(proj.id, 'technologies', e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>

                {/* Project Date (Month and Year) */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 text-brand-600" />
                    <span>Project Date <span className="text-slate-400 font-normal text-[11px]">(Optional)</span></span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">
                        Month
                      </label>
                      <select
                        value={proj.projectDateMonth || proj.month || ''}
                        onChange={(e) => handleDateChange(proj.id, 'month', e.target.value)}
                        className="w-full px-3.5 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all cursor-pointer"
                        aria-label="Project Month"
                      >
                        <option value="">Select Month</option>
                        {MONTHS.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">
                        Year
                      </label>
                      <select
                        value={proj.projectDateYear || proj.year || ''}
                        onChange={(e) => handleDateChange(proj.id, 'year', e.target.value)}
                        className="w-full px-3.5 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all cursor-pointer"
                        aria-label="Project Year"
                      >
                        <option value="">Select Year</option>
                        {PROJECT_YEARS.map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </div>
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
