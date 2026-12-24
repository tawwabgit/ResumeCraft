import React from 'react';
import { Plus, Trash2, Trophy } from 'lucide-react';

export default function AchievementsSection({ data, onChange }) {
  const rawList = Array.isArray(data.achievements) ? data.achievements : [];
  const achievementsList = rawList.map((item, idx) => {
    if (typeof item === 'string') {
      return { id: `ach-${idx}`, title: item, description: '' };
    }
    if (!item || typeof item !== 'object') {
      return { id: `ach-${idx}`, title: '', description: '' };
    }
    return {
      id: item.id || `ach-${idx}`,
      title: item.title || '',
      description: item.description || '',
    };
  });

  const handleAdd = () => {
    const newEntry = {
      id: `ach-${Date.now()}`,
      title: '',
      description: '',
    };
    onChange({
      ...data,
      achievements: [...achievementsList, newEntry],
    });
  };

  const handleRemove = (id) => {
    onChange({
      ...data,
      achievements: achievementsList.filter((item) => item.id !== id),
    });
  };

  const handleItemChange = (id, field, value) => {
    onChange({
      ...data,
      achievements: achievementsList.map((item) =>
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
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Honors & Achievements</h2>
            <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
              Optional
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Awards, competitive hackathon wins, scholarships, publications, or career milestones.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-brand-50 text-brand-700 border border-brand-200 text-xs font-semibold hover:bg-brand-100 transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Achievement</span>
        </button>
      </div>

      {/* Achievements List */}
      {achievementsList.length === 0 ? (
        <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-2xl p-6 bg-slate-50/50">
          <Trophy className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">No achievements added yet</p>
          <p className="text-xs text-slate-400 mt-1">Stand out by sharing hackathons, scholarships, or notable honors.</p>
          <button
            type="button"
            onClick={handleAdd}
            className="mt-4 inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Achievement</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {achievementsList.map((ach, index) => (
            <div
              key={ach.id || index}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center text-xs font-bold font-mono">
                    <Trophy className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-slate-800">
                    {ach.title || `Achievement #${index + 1}`}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemove(ach.id)}
                  className="inline-flex items-center space-x-1 text-xs text-rose-600 hover:text-rose-700 p-1.5 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                  title="Remove this achievement"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Remove</span>
                </button>
              </div>

              <div className="space-y-3">
                {/* Title */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Achievement Title <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 1st Place — National Collegiate Hackathon 2022"
                    value={ach.title || ''}
                    onChange={(e) => handleItemChange(ach.id, 'title', e.target.value)}
                    className="w-full px-3.5 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Description & Context
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Briefly describe the competition scale, what you built or accomplished, and the distinction received..."
                    value={ach.description || ''}
                    onChange={(e) => handleItemChange(ach.id, 'description', e.target.value)}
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
