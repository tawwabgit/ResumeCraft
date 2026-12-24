/**
 * Technical Skills Categorizer for ResumeCraft
 * Standard categories:
 * - Languages
 * - Frontend
 * - Backend
 * - Databases
 * - AI/ML
 * - Cloud & DevOps
 * - Tools
 * - Other
 */

export const STANDARD_CATEGORIES = [
  'Languages',
  'Frontend',
  'Backend',
  'Databases',
  'AI/ML',
  'Cloud & DevOps',
  'Tools',
  'Other',
];

/**
 * Detects the most appropriate category for a given skill name
 * @param {string} skill 
 * @returns {string} Category name
 */
export function detectSkillCategory(skill) {
  if (!skill || typeof skill !== 'string') return 'Other';
  const s = skill.trim().toLowerCase();

  // 1. Languages
  const languageKeywords = [
    'javascript', 'typescript', 'python', 'java', 'c++', 'cpp', 'c#', 'csharp',
    'golang', 'rust', 'php', 'ruby', 'swift', 'kotlin', 'dart', 'scala', 'perl',
    'r', 'matlab', 'bash', 'shell', 'powershell', 'assembly', 'lua', 'solidity'
  ];
  if (
    s === 'c' || 
    s === 'sql' || 
    s === 'html' || 
    s === 'css' || 
    s === 'html5' || 
    s === 'css3' || 
    s === 'html & css' ||
    s === 'html5 & css3' ||
    languageKeywords.some(k => s === k || s.startsWith(`${k} `) || s.endsWith(` ${k}`) || s.includes(` ${k} `))
  ) {
    if (!s.includes('postgresql') && !s.includes('mysql') && !s.includes('sqlite') && !s.includes('nosql')) {
      return 'Languages';
    }
  }

  // 2. AI / ML
  const aiKeywords = [
    'machine learning', 'deep learning', 'pytorch', 'tensorflow', 'keras',
    'hugging face', 'transformers', 'onnx', 'computer vision', 'opencv',
    'nlp', 'natural language processing', 'scikit-learn', 'pandas', 'numpy',
    'matplotlib', 'seaborn', 'llm', 'langchain', 'data science', 'ai/ml',
    'genai', 'generative ai', 'scikit'
  ];
  if (aiKeywords.some(k => s.includes(k)) || s === 'ai' || s === 'ml') {
    return 'AI/ML';
  }

  // 3. Databases
  const dbKeywords = [
    'postgresql', 'postgres', 'mysql', 'mongodb', 'sqlite', 'redis', 'prisma',
    'database indexing', 'dynamodb', 'cassandra', 'mariadb', 'neo4j', 'elasticsearch',
    'sequelize', 'typeorm', 'database', 'databases', 'nosql', 'supabase', 'firebase'
  ];
  if (dbKeywords.some(k => s.includes(k)) || s.includes('sql (')) {
    return 'Databases';
  }

  // 4. Backend
  const backendKeywords = [
    'node.js', 'nodejs', 'express', 'fastapi', 'flask', 'django', 'spring',
    'asp.net', '.net', 'rest api', 'rest apis', 'restful', 'graphql', 'grpc',
    'websocket', 'webhook', 'microservice', 'backend', 'back-end'
  ];
  if (backendKeywords.some(k => s.includes(k)) || s === 'node') {
    return 'Backend';
  }

  // 5. Cloud & DevOps
  const cloudKeywords = [
    'aws', 'azure', 'gcp', 'google cloud', 'docker', 'kubernetes', 'k8s',
    'ci/cd', 'github actions', 'jenkins', 'terraform', 'ansible', 'linux',
    'nginx', 'vitest', 'jest', 'cypress', 'prometheus', 'grafana', 'devops', 'cloud'
  ];
  if (cloudKeywords.some(k => s === k || s.includes(k))) {
    return 'Cloud & DevOps';
  }

  // 6. Tools
  const toolKeywords = [
    'git & github', 'git', 'github', 'gitlab', 'bitbucket', 'vs code',
    'visual studio', 'postman', 'jira', 'figma', 'npm', 'yarn', 'pnpm',
    'agile', 'scrum', 'trello', 'slack'
  ];
  if (toolKeywords.some(k => s === k || s.includes(k))) {
    return 'Tools';
  }

  // 7. Frontend
  const frontendKeywords = [
    'react', 'next.js', 'nextjs', 'vue', 'angular', 'svelte', 'tailwind',
    'bootstrap', 'redux', 'zustand', 'vite', 'webpack', 'responsive design',
    'state management', 'sass', 'scss', 'ui/ux', 'material ui', 'mui', 'chakra', 'jquery', 'frontend', 'front-end'
  ];
  if (frontendKeywords.some(k => s.includes(k))) {
    return 'Frontend';
  }

  return 'Other';
}

/**
 * Normalizes any array of skills (plain strings, "Category: Skill" strings, or objects)
 * into a clean array of { category: string, name: string }.
 * 
 * @param {Array} skills 
 * @returns {Array<{ category: string, name: string }>}
 */
export function normalizeSkills(skills = []) {
  if (!skills || !Array.isArray(skills)) return [];

  const list = [];

  skills.forEach((item) => {
    if (!item) return;

    // Case 1: Structured object { category, name }
    if (typeof item === 'object') {
      const rawName = item.name || item.skill || item.title || item.label || '';
      const name = typeof rawName === 'string' ? rawName.trim() : String(rawName).trim();
      if (!name) return;
      const rawCat = item.category || detectSkillCategory(name);
      const cat = typeof rawCat === 'string' ? rawCat.trim() : String(rawCat).trim();
      list.push({
        category: cat || 'Other',
        name,
      });
      return;
    }

    if (typeof item !== 'string') {
      const str = String(item).trim();
      if (!str) return;
      list.push({
        category: detectSkillCategory(str),
        name: str,
      });
      return;
    }

    const str = item.trim();
    if (!str) return;

    // Case 2: String with category prefix, e.g. "Languages: Python, Java"
    const colonIdx = str.indexOf(':');
    if (colonIdx > 0) {
      const explicitCat = str.slice(0, colonIdx).trim() || 'Other';
      const content = str.slice(colonIdx + 1).trim();

      const subItems = content
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      if (subItems.length > 0) {
        subItems.forEach((name) => {
          list.push({
            category: explicitCat,
            name,
          });
        });
      }
      return;
    }

    // Case 3: Simple string skill, e.g. "Python"
    const detected = detectSkillCategory(str);
    list.push({
      category: detected,
      name: str,
    });
  });

  return list;
}

/**
 * Groups skills into categorized rows for display in Resume Preview and Editor.
 * 
 * @param {Array} skills 
 * @param {object|boolean} [options] - Options object { includeEmpty: boolean }
 * @returns {Array<{ category: string, skills: string[] }>}
 */
export function groupSkillsByCategory(skills = [], options = {}) {
  const includeEmpty = typeof options === 'boolean' ? options : Boolean(options?.includeEmpty);
  const normalized = normalizeSkills(skills);

  const categoryMap = new Map();

  if (includeEmpty) {
    STANDARD_CATEGORIES.forEach((catName) => {
      categoryMap.set(catName, []);
    });
  }

  normalized.forEach(({ category, name }) => {
    if (!categoryMap.has(category)) {
      categoryMap.set(category, []);
    }
    const list = categoryMap.get(category);
    if (!list.includes(name)) {
      list.push(name);
    }
  });

  const orderedResult = [];

  // Add standard categories in fixed canonical order
  STANDARD_CATEGORIES.forEach((catName) => {
    if (categoryMap.has(catName)) {
      const items = categoryMap.get(catName);
      if (includeEmpty || items.length > 0) {
        orderedResult.push({
          category: catName,
          skills: items,
        });
      }
      categoryMap.delete(catName);
    }
  });

  // Add any custom categories
  for (const [catName, items] of categoryMap.entries()) {
    if (includeEmpty || items.length > 0) {
      orderedResult.push({
        category: catName,
        skills: items,
      });
    }
  }

  return orderedResult;
}

/**
 * Adds one or more skills to a technical skills list under an explicit category.
 * Returns an updated array of categorized strings (`"Category: Skill"`).
 * 
 * @param {Array} currentSkills 
 * @param {string} skillInput 
 * @param {string} selectedCategory 
 * @returns {Array<string>}
 */
export function addSkillToSkillsList(currentSkills = [], skillInput = '', selectedCategory = 'Languages') {
  if (!skillInput) return currentSkills;
  const raw = typeof skillInput === 'string' ? skillInput.trim() : String(skillInput).trim();
  if (!raw) return currentSkills;

  const normalized = normalizeSkills(currentSkills);

  // Check if raw input itself has a category prefix, e.g. "Backend: FastAPI"
  const colonIdx = raw.indexOf(':');
  let targetCat = selectedCategory && selectedCategory !== 'auto' ? String(selectedCategory).trim() : null;
  let skillNames = [raw];

  if (colonIdx > 0) {
    targetCat = raw.slice(0, colonIdx).trim();
    skillNames = raw.slice(colonIdx + 1).split(',').map(s => s.trim()).filter(Boolean);
  } else if (raw.includes(',')) {
    skillNames = raw.split(',').map(s => s.trim()).filter(Boolean);
  }

  skillNames.forEach((sNameRaw) => {
    const sName = sNameRaw.trim();
    if (!sName) return;
    const finalCat = targetCat || detectSkillCategory(sName);
    const alreadyExists = normalized.some(
      (item) => item.category.toLowerCase() === finalCat.toLowerCase() && item.name.toLowerCase() === sName.toLowerCase()
    );
    if (!alreadyExists) {
      normalized.push({
        category: finalCat,
        name: sName,
      });
    }
  });

  return normalized.map((item) => `${item.category}: ${item.name}`);
}

/**
 * Removes a specific skill from a category in a technical skills list.
 * Exact category and name matching prevents unintended side-effects.
 * 
 * @param {Array} currentSkills 
 * @param {string} skillNameToRemove 
 * @param {string} category 
 * @returns {Array<string>}
 */
export function removeSkillFromSkillsList(currentSkills = [], skillNameToRemove = '', category = '') {
  if (!skillNameToRemove) return currentSkills;
  const normalized = normalizeSkills(currentSkills);
  const targetName = (typeof skillNameToRemove === 'string' ? skillNameToRemove : String(skillNameToRemove)).trim().toLowerCase();
  const targetCat = category ? (typeof category === 'string' ? category : String(category)).trim().toLowerCase() : null;

  const filtered = normalized.filter((item) => {
    if (targetCat) {
      return !(item.category.toLowerCase() === targetCat && item.name.toLowerCase() === targetName);
    }
    return item.name.toLowerCase() !== targetName;
  });

  return filtered.map((item) => `${item.category}: ${item.name}`);
}
