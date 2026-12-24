import React from 'react';
import { Plus, Trash2, Languages, Globe2 } from 'lucide-react';

const PROFICIENCY_OPTIONS = [
  'Native / Bilingual',
  'Fluent / Full Professional',
  'Professional Working',
  'Intermediate / Conversational',
  'Elementary / Basic',
];

export default function LanguagesSection({ data, onChange }) {
  const rawList = Array.isArray(data.languages) ? data.languages : [];
  const languagesList = rawList.map((item, idx) => {
    if (typeof item === 'string') {
      return { id: `lang-${idx}`, language: item, proficiency: 'Fluent / Full Professional' };
    }
    if (!item || typeof item !== 'object') {
      return { id: `lang-${idx}`, language: '', proficiency: 'Fluent / Full Professional' };
    }
    return {
      id: item.id || `lang-${idx}`,
      language: item.language || '',
      proficiency: item.proficiency || 'Fluent / Full Professional',
    };
  });

  const handleAdd = () => {
    const newEntry = {
      id: `lang-${Date.now()}`,
      language: '',
      proficiency: 'Fluent / Full Professional',
    };
    onChange({
      ...data,
      languages: [...languagesList, newEntry],
    });
  };

  const handleRemove = (id) => {
    onChange({
      ...data,
      languages: languagesList.filter((item) => item.id !== id),
    });
  };

  const handleItemChange = (id, field, value) => {
    onChange({
      ...data,
      languages: languagesList.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Languages</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Specify languages you speak and your conversational or professional proficiency level.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-brand-50 text-brand-700 border border-brand-200 text-xs font-semibold hover:bg-brand-100 transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Language</span>
        </button>
      </div>

      {/* Languages List */}
      {languagesList.length === 0 ? (
        <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-2xl p-6 bg-slate-50/50">
          <Languages className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">No languages listed</p>
          <p className="text-xs text-slate-400 mt-1">Multilingual communication is valuable for global teams.</p>
          <button
            type="button"
            onClick={handleAdd}
            className="mt-4 inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Language</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {languagesList.map((lang, index) => (
            <div
              key={lang.id || index}
              className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-300 transition-colors"
            >
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Language Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Language
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Globe2 className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. English, Spanish, German, French"
                      value={lang.language || ''}
                      onChange={(e) => handleItemChange(lang.id, 'language', e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>

                {/* Proficiency */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Proficiency Level
                  </label>
                  <select
                    value={lang.proficiency || 'Fluent / Full Professional'}
                    onChange={(e) => handleItemChange(lang.id, 'proficiency', e.target.value)}
                    className="w-full px-3 py-2 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                  >
                    {PROFICIENCY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Remove Button */}
              <div className="self-end sm:self-center pt-2 sm:pt-0 sm:pl-2">
                <button
                  type="button"
                  onClick={() => handleRemove(lang.id)}
                  className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                  title="Remove this language"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
