import React, { useState } from 'react';
import { Plus, X, Heart, Sparkles } from 'lucide-react';

export default function HobbiesSection({ data, onChange }) {
  const [hobbyInput, setHobbyInput] = useState('');
  const hobbiesList = (Array.isArray(data.hobbies) ? data.hobbies : [])
    .map((h) => (typeof h === 'string' ? h.trim() : (h?.name || String(h || '')).trim()))
    .filter(Boolean);

  const handleAddHobby = (hobbyToAdd) => {
    const raw = typeof hobbyToAdd === 'string' ? hobbyToAdd : hobbyInput;
    const val = (raw || '').trim();
    if (val && !hobbiesList.includes(val)) {
      onChange({
        ...data,
        hobbies: [...hobbiesList, val],
      });
      setHobbyInput('');
    }
  };

  const handleRemoveHobby = (hobbyToRemove) => {
    onChange({
      ...data,
      hobbies: hobbiesList.filter((h) => h !== hobbyToRemove),
    });
  };

  const suggestions = [
    'Photography',
    'Reading',
    'Cricket',
    'Music Production',
    'Cycling',
    'Chess',
    'Hiking',
    'Open-source Contributing',
    'Podcasting',
    'Creative Writing',
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center space-x-2">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Hobbies & Personal Interests</h2>
          <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
            Optional
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Add personal pursuits or team sports that reveal your well-rounded personality and passions.
        </p>
      </div>

      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
        {/* Input Bar */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Heart className="w-4 h-4 text-rose-400" />
            </div>
            <input
              type="text"
              placeholder="Type a hobby or interest and press Enter (e.g. Photography, Cricket)..."
              value={hobbyInput}
              onChange={(e) => setHobbyInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddHobby();
                }
              }}
              className="w-full pl-10 pr-3.5 py-2.5 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
            />
          </div>
          <button
            type="button"
            onClick={() => handleAddHobby()}
            className="px-4 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700 transition-colors inline-flex items-center space-x-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>

        {/* Chips Display */}
        <div className="flex flex-wrap gap-2 pt-1 min-h-[44px] items-center">
          {hobbiesList.length === 0 ? (
            <p className="text-xs text-slate-400 italic">No hobbies or interests added yet.</p>
          ) : (
            hobbiesList.map((hobby) => (
              <span
                key={hobby}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-rose-50 border border-rose-200 text-rose-800 shadow-2xs"
              >
                <span>{hobby}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveHobby(hobby)}
                  className="p-0.5 rounded-md hover:bg-rose-200/80 text-rose-600 transition-colors cursor-pointer"
                  aria-label={`Remove ${hobby}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))
          )}
        </div>

        {/* Quick Suggestions */}
        <div className="pt-3 border-t border-slate-100">
          <span className="text-[11px] font-semibold text-slate-400 flex items-center space-x-1 mb-2">
            <Sparkles className="w-3 h-3 text-rose-400" />
            <span>Popular interests:</span>
          </span>
          <div className="flex flex-wrap gap-1.5">
            {suggestions
              .filter((h) => !hobbiesList.includes(h))
              .map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => handleAddHobby(h)}
                  className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-rose-700 border border-slate-200/80 transition-colors cursor-pointer"
                >
                  + {h}
                </button>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
