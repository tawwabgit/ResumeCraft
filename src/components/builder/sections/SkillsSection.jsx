import React, { useState } from 'react';
import { Plus, X, Code2, Users, Sparkles } from 'lucide-react';
import { 
  STANDARD_CATEGORIES, 
  groupSkillsByCategory,
  addSkillToSkillsList,
  removeSkillFromSkillsList,
  normalizeSkills,
} from '../../../utils/skillCategorizer';

export default function SkillsSection({ data, onChange }) {
  const [techInput, setTechInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Languages');
  const [softInput, setSoftInput] = useState('');
  const [activeRecommendationTab, setActiveRecommendationTab] = useState('Languages');

  const technicalSkills = Array.isArray(data.technicalSkills) ? data.technicalSkills : [];
  const softSkills = Array.isArray(data.softSkills) ? data.softSkills : [];

  const handleAddTech = (skillToAdd, categoryOverride) => {
    const rawVal = typeof skillToAdd === 'string' ? skillToAdd.trim() : (techInput || '').trim();
    if (!rawVal) return;

    const cat = categoryOverride || selectedCategory || 'Languages';
    const updated = addSkillToSkillsList(technicalSkills, rawVal, cat);

    onChange({
      ...data,
      technicalSkills: updated,
    });
    if (!skillToAdd) {
      setTechInput('');
    }
  };

  const handleRemoveTech = (skillName, category) => {
    const updated = removeSkillFromSkillsList(technicalSkills, skillName, category);
    onChange({
      ...data,
      technicalSkills: updated,
    });
  };

  const handleAddSoft = (skillToAdd) => {
    const val = typeof skillToAdd === 'string' ? skillToAdd.trim() : (softInput || '').trim();
    if (val && !softSkills.includes(val)) {
      onChange({
        ...data,
        softSkills: [...softSkills, val],
      });
      setSoftInput('');
    }
  };

  const handleRemoveSoft = (skillToRemove) => {
    onChange({
      ...data,
      softSkills: softSkills.filter((s) => s !== skillToRemove),
    });
  };

  const categorizedSkills = groupSkillsByCategory(technicalSkills);
  const allCategoryDefinitions = groupSkillsByCategory(technicalSkills, { includeEmpty: true });
  const normalizedTechnicalSkills = normalizeSkills(technicalSkills);

  const categorizedRecommendations = {
    Languages: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Go', 'Rust', 'HTML', 'CSS', 'SQL'],
    Frontend: ['React.js', 'Next.js', 'Tailwind CSS', 'Vite', 'Redux', 'Responsive Design', 'State Management'],
    Backend: ['Node.js', 'Express.js', 'FastAPI', 'Flask', 'REST APIs', 'GraphQL', 'Webhooks', 'WebSockets'],
    Databases: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma ORM', 'Database Indexing', 'MySQL', 'Firebase'],
    'AI/ML': ['PyTorch', 'TensorFlow.js', 'Hugging Face Transformers', 'ONNX Runtime', 'Machine Learning', 'Computer Vision', 'NLP'],
    'Cloud & DevOps': ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Git', 'Linux', 'Vitest'],
    Tools: ['Git & GitHub', 'Postman', 'VS Code', 'Jira', 'Figma'],
  };

  const softSuggestions = [
    'Problem Solving',
    'Analytical Thinking',
    'Team Collaboration',
    'Effective Communication',
    'Time Management',
    'Adaptability',
    'Critical Thinking',
    'Leadership',
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Skills & Capabilities</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Organize your technical competencies into clean categories (Languages, Frontend, Backend, Databases, AI/ML, Cloud & DevOps, Tools) and highlight interpersonal strengths.
        </p>
      </div>

      {/* Category 1: Technical Skills */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-slate-900 font-bold text-sm">
            <div className="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
              <Code2 className="w-4 h-4" />
            </div>
            <span>Technical Skills</span>
            <span className="text-xs font-normal text-slate-400">({normalizedTechnicalSkills.length})</span>
          </div>

          {categorizedSkills.length > 0 && (
            <span className="text-xs text-brand-700 bg-brand-50 px-2 py-0.5 rounded-md font-medium border border-brand-100">
              {categorizedSkills.length} active {categorizedSkills.length === 1 ? 'category' : 'categories'}
            </span>
          )}
        </div>

        {/* Input Bar with Category Selector Dropdown */}
        <div className="flex flex-col sm:flex-row gap-2">
          <select
            value={selectedCategory}
            onChange={(e) => {
              const newCat = e.target.value;
              setSelectedCategory(newCat);
              if (categorizedRecommendations[newCat]) {
                setActiveRecommendationTab(newCat);
              }
            }}
            className="px-3 py-2 bg-slate-50 rounded-xl border border-slate-300 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer"
            aria-label="Skill Category"
          >
            {STANDARD_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Type a skill and press Enter (e.g. Python, React, PostgreSQL)..."
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddTech();
              }
            }}
            className="flex-1 px-3.5 py-2.5 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
          />

          <button
            type="button"
            onClick={() => handleAddTech()}
            className="px-4 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700 transition-colors inline-flex items-center justify-center space-x-1 cursor-pointer flex-shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Skill</span>
          </button>
        </div>

        {/* Category Quick Select Pills */}
        <div className="pt-1 flex flex-wrap gap-1.5">
          {allCategoryDefinitions.map(({ category, skills }) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  if (categorizedRecommendations[category]) {
                    setActiveRecommendationTab(category);
                  }
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer flex items-center space-x-1.5 ${
                  isSelected 
                    ? 'bg-brand-600 text-white shadow-2xs font-semibold' 
                    : skills.length > 0 
                      ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' 
                      : 'bg-white border border-slate-200 text-slate-400 hover:text-slate-600 hover:border-slate-300'
                }`}
              >
                <span>{category}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                  isSelected ? 'bg-brand-700 text-white' : 'bg-slate-200/70 text-slate-600'
                }`}>
                  {skills.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grouped Categorized Chips Display */}
        <div className="pt-2 min-h-[50px]">
          {categorizedSkills.length === 0 ? (
            <div className="py-6 text-center border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50 space-y-2">
              <p className="text-xs text-slate-500 font-medium">No skills in {selectedCategory} yet.</p>
              <p className="text-xs text-slate-400">Type a skill above and press Enter, or select from quick recommendations below.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {categorizedSkills.map(({ category, skills }) => (
                <div key={category} className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 uppercase tracking-wide">
                    <span>{category}</span>
                    <span className="text-slate-400 font-normal">({skills.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map((skillName) => (
                      <span
                        key={skillName}
                        className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-white border border-slate-200 text-slate-800 shadow-2xs"
                      >
                        <span>{skillName}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveTech(skillName, category)}
                          className="p-0.5 rounded-md hover:bg-slate-100 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                          aria-label={`Remove ${skillName} from ${category}`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              {/* If selected category is currently empty, show a dedicated active card so the category definition is always visible and re-populatable */}
              {selectedCategory && !categorizedSkills.some(c => c.category.toLowerCase() === selectedCategory.toLowerCase()) && (
                <div className="p-3 bg-brand-50/40 rounded-xl border border-dashed border-brand-200 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-brand-700 uppercase tracking-wide">
                    <span>{selectedCategory} (Selected)</span>
                    <span className="text-brand-500 font-normal text-[10px]">Ready to add skills</span>
                  </div>
                  <p className="text-xs text-slate-500 italic">
                    Category is currently empty. Type a skill in the box above or click recommendations below to add to {selectedCategory}.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Categorized Quick Suggestions */}
        <div className="pt-3 border-t border-slate-100 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-brand-500" />
              <span>Quick add recommendations:</span>
            </span>
          </div>

          {/* Recommendation Category Tabs */}
          <div className="flex flex-wrap gap-1">
            {Object.keys(categorizedRecommendations).map((catName) => (
              <button
                key={catName}
                type="button"
                onClick={() => {
                  setActiveRecommendationTab(catName);
                  setSelectedCategory(catName);
                }}
                className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                  activeRecommendationTab === catName
                    ? 'bg-brand-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {catName}
              </button>
            ))}
          </div>

          {/* Recommendations for active tab */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {categorizedRecommendations[activeRecommendationTab]
              ?.filter((s) => {
                return !normalizedTechnicalSkills.some(
                  (item) => item.category.toLowerCase() === activeRecommendationTab.toLowerCase() && item.name.toLowerCase() === s.toLowerCase()
                );
              })
              .map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleAddTech(s, activeRecommendationTab)}
                  className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-white text-slate-700 hover:bg-brand-50 hover:text-brand-700 border border-slate-200 hover:border-brand-200 transition-colors cursor-pointer inline-flex items-center space-x-1"
                >
                  <Plus className="w-3 h-3" />
                  <span>{s}</span>
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Category 2: Soft Skills */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
        <div className="flex items-center space-x-2 text-slate-900 font-bold text-sm">
          <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Users className="w-4 h-4" />
          </div>
          <span>Soft Skills & Competencies</span>
          <span className="text-xs font-normal text-slate-400">({softSkills.length})</span>
        </div>

        {/* Input Bar */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Type a soft skill and press Enter (e.g. Leadership, Teamwork)..."
            value={softInput}
            onChange={(e) => setSoftInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddSoft();
              }
            }}
            className="flex-1 px-3.5 py-2.5 bg-white rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
          />
          <button
            type="button"
            onClick={() => handleAddSoft()}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors inline-flex items-center space-x-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>

        {/* Chips Display */}
        <div className="flex flex-wrap gap-2 pt-1 min-h-[42px] items-center">
          {softSkills.length === 0 ? (
            <p className="text-xs text-slate-400 italic">No soft skills added yet.</p>
          ) : (
            softSkills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-50 border border-emerald-200 text-emerald-800 shadow-2xs"
              >
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveSoft(skill)}
                  className="p-0.5 rounded-md hover:bg-emerald-200/80 text-emerald-600 transition-colors cursor-pointer"
                  aria-label={`Remove ${skill}`}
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
            <Sparkles className="w-3 h-3 text-emerald-500" />
            <span>Quick add recommendations:</span>
          </span>
          <div className="flex flex-wrap gap-1.5">
            {softSuggestions
              .filter((s) => !softSkills.includes(s))
              .map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleAddSoft(s)}
                  className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 border border-slate-200/80 transition-colors cursor-pointer"
                >
                  + {s}
                </button>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
