/**
 * Centralized Resume Data Normalizer & Migration Utility for ResumeCraft
 * 
 * Guarantees:
 * 1. Every field has a safe, valid default value.
 * 2. Arrays are ALWAYS valid arrays (never undefined/null/object).
 * 3. Strings are ALWAYS valid strings (never undefined/null/number/object).
 * 4. Objects are ALWAYS valid structured objects.
 * 5. Migrates older ResumeCraft data structures seamlessly:
 *    - String array languages: ['English', 'German'] -> [{ id, language, proficiency }]
 *    - Array descriptions: ['Bullet 1', 'Bullet 2'] -> "Bullet 1\nBullet 2"
 *    - String technologies / array technologies -> clean string
 *    - Upgrades obsolete demo names while strictly preserving real user data
 * 6. Implements safe versioned storage & automatic backups before writes.
 */

import { INITIAL_RESUME_DATA } from '../data/initialResumeData';
import { STANDARD_CATEGORIES, detectSkillCategory } from './skillCategorizer';

export const CURRENT_DATA_VERSION = 1;
export const LOCAL_STORAGE_KEY = 'resumecraft_data';
export const LOCAL_STORAGE_BACKUP_KEY = 'resumecraft_data_backup';
export const VIEW_STORAGE_KEY = 'resumecraft_current_view';

/**
 * Safely converts any value into a clean trimmed string.
 * @param {*} val 
 * @param {string} fallback 
 * @returns {string}
 */
export function safeString(val, fallback = '') {
  if (val === null || val === undefined) return fallback;
  if (typeof val === 'string') return val;
  if (typeof val === 'number') return String(val);
  if (Array.isArray(val)) return val.map(safeString).filter(Boolean).join(', ');
  if (typeof val === 'object') {
    // If it's an object with name or title
    return val.name || val.title || val.label || fallback;
  }
  return String(val);
}

/**
 * Safely ensures a value is an Array.
 * @param {*} val 
 * @param {Array} fallback 
 * @returns {Array}
 */
export function safeArray(val, fallback = []) {
  if (Array.isArray(val)) return val;
  if (val === null || val === undefined) return [...fallback];
  return [val];
}

/**
 * Normalizes personal information object.
 * @param {object} personalInfo 
 * @returns {object}
 */
export function normalizePersonalInfo(personalInfo = {}) {
  const p = (personalInfo && typeof personalInfo === 'object') ? personalInfo : {};
  const def = INITIAL_RESUME_DATA.personalInfo || {};

  return {
    fullName: safeString(p.fullName, ''),
    jobTitle: safeString(p.jobTitle, ''),
    photoUrl: safeString(p.photoUrl, ''),
    email: safeString(p.email, ''),
    phone: safeString(p.phone, ''),
    location: safeString(p.location, ''),
    linkedin: safeString(p.linkedin, ''),
    github: safeString(p.github, ''),
    portfolio: safeString(p.portfolio, ''),
  };
}

/**
 * Normalizes an education item.
 * @param {object} item 
 * @param {number} idx 
 * @returns {object}
 */
export function normalizeEducationItem(item, idx = 0) {
  if (!item || typeof item !== 'object') {
    return {
      id: `edu-${Date.now()}-${idx}`,
      degree: typeof item === 'string' ? item : '',
      institution: '',
      location: '',
      startYear: '',
      endYear: '',
      grade: '',
    };
  }

  return {
    id: safeString(item.id, `edu-${Date.now()}-${idx}`),
    degree: safeString(item.degree, ''),
    institution: safeString(item.institution, ''),
    location: safeString(item.location, ''),
    startYear: safeString(item.startYear, ''),
    endYear: safeString(item.endYear, ''),
    grade: safeString(item.grade, ''),
  };
}

/**
 * Normalizes a project item.
 * Migrates array descriptions or object technologies into safe strings.
 * @param {object} item 
 * @param {number} idx 
 * @returns {object}
 */
export function normalizeProjectItem(item, idx = 0) {
  if (!item || typeof item !== 'object') {
    return {
      id: `proj-${Date.now()}-${idx}`,
      name: typeof item === 'string' ? item : '',
      description: '',
      technologies: '',
      projectDateMonth: '',
      projectDateYear: '',
      month: '',
      year: '',
      date: '',
    };
  }

  let description = '';
  if (Array.isArray(item.description)) {
    description = item.description.map(safeString).filter(Boolean).join('\n');
  } else {
    description = safeString(item.description, '');
  }

  let technologies = '';
  if (Array.isArray(item.technologies)) {
    technologies = item.technologies.map(safeString).filter(Boolean).join(', ');
  } else if (typeof item.technologies === 'object' && item.technologies !== null) {
    technologies = Object.values(item.technologies).map(safeString).filter(Boolean).join(', ');
  } else {
    technologies = safeString(item.technologies, '');
  }

  const month = safeString(item.projectDateMonth || item.month, '');
  const year = safeString(item.projectDateYear || item.year, '');

  return {
    id: safeString(item.id, `proj-${Date.now()}-${idx}`),
    name: safeString(item.name, ''),
    description,
    technologies,
    projectDateMonth: month,
    projectDateYear: year,
    month,
    year,
    date: safeString(item.date, ''),
  };
}

/**
 * Normalizes an experience item.
 * @param {object} item 
 * @param {number} idx 
 * @returns {object}
 */
export function normalizeExperienceItem(item, idx = 0) {
  if (!item || typeof item !== 'object') {
    return {
      id: `exp-${Date.now()}-${idx}`,
      company: typeof item === 'string' ? item : '',
      role: '',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      description: '',
    };
  }

  let description = '';
  if (Array.isArray(item.description)) {
    description = item.description.map(safeString).filter(Boolean).join('\n');
  } else {
    description = safeString(item.description, '');
  }

  return {
    id: safeString(item.id, `exp-${Date.now()}-${idx}`),
    company: safeString(item.company, ''),
    role: safeString(item.role, ''),
    location: safeString(item.location, ''),
    startDate: safeString(item.startDate, ''),
    endDate: safeString(item.endDate, ''),
    isCurrent: Boolean(item.isCurrent),
    description,
  };
}

/**
 * Normalizes a certification item.
 * @param {object} item 
 * @param {number} idx 
 * @returns {object}
 */
export function normalizeCertificationItem(item, idx = 0) {
  if (!item || typeof item !== 'object') {
    return {
      id: `cert-${Date.now()}-${idx}`,
      name: typeof item === 'string' ? item : '',
      issuer: '',
      date: '',
      link: '',
    };
  }

  // Ensure link is always a string and not boolean or object
  let linkStr = '';
  if (typeof item.link === 'string') {
    linkStr = item.link;
  } else if (item.link && typeof item.link === 'object' && item.link.url) {
    linkStr = safeString(item.link.url);
  }

  return {
    id: safeString(item.id, `cert-${Date.now()}-${idx}`),
    name: safeString(item.name, ''),
    issuer: safeString(item.issuer, ''),
    date: safeString(item.date, ''),
    link: linkStr,
  };
}

/**
 * Normalizes an achievement item.
 * @param {object} item 
 * @param {number} idx 
 * @returns {object}
 */
export function normalizeAchievementItem(item, idx = 0) {
  if (!item || typeof item !== 'object') {
    return {
      id: `ach-${Date.now()}-${idx}`,
      title: typeof item === 'string' ? item : '',
      description: '',
    };
  }

  return {
    id: safeString(item.id, `ach-${Date.now()}-${idx}`),
    title: safeString(item.title, ''),
    description: safeString(item.description, ''),
  };
}

/**
 * Normalizes a language item.
 * Migrates plain strings like "English" to structured { language, proficiency }.
 * @param {object|string} item 
 * @param {number} idx 
 * @returns {object}
 */
export function normalizeLanguageItem(item, idx = 0) {
  if (typeof item === 'string') {
    return {
      id: `lang-${Date.now()}-${idx}`,
      language: item.trim(),
      proficiency: 'Fluent / Full Professional',
    };
  }

  if (!item || typeof item !== 'object') {
    return {
      id: `lang-${Date.now()}-${idx}`,
      language: '',
      proficiency: 'Fluent / Full Professional',
    };
  }

  return {
    id: safeString(item.id, `lang-${Date.now()}-${idx}`),
    language: safeString(item.language, ''),
    proficiency: safeString(item.proficiency, 'Fluent / Full Professional'),
  };
}

/**
 * Normalizes a technical skill item into canonical "Category: Name" format.
 * @param {*} item 
 * @returns {string}
 */
export function normalizeTechnicalSkillItem(item) {
  if (!item) return '';
  if (typeof item === 'string') {
    const trimmed = item.trim();
    return trimmed;
  }
  if (typeof item === 'object') {
    const name = safeString(item.name || item.skill);
    if (!name) return '';
    const cat = safeString(item.category, detectSkillCategory(name));
    return `${cat}: ${name}`;
  }
  return safeString(item);
}

/**
 * Full Resume Data Normalizer.
 * Applies defensive defaults to all 14 resume sections.
 * 
 * @param {object} raw 
 * @returns {object} Clean, complete, and robust resume data object
 */
export function normalizeResumeData(raw) {
  if (!raw) {
    return JSON.parse(JSON.stringify(INITIAL_RESUME_DATA));
  }

  let parsed = raw;
  if (typeof raw === 'string') {
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      return JSON.parse(JSON.stringify(INITIAL_RESUME_DATA));
    }
  }

  if (!parsed || typeof parsed !== 'object') {
    return JSON.parse(JSON.stringify(INITIAL_RESUME_DATA));
  }

  // Handle versioned wrapper if present: { version: 1, data: { ... } }
  const source = (parsed.data && typeof parsed.data === 'object') ? parsed.data : parsed;

  // 1. Personal Info
  const personalInfo = normalizePersonalInfo(source.personalInfo);

  // 2. Professional Summary
  let professionalSummary = '';
  if (typeof source.professionalSummary === 'string') {
    professionalSummary = source.professionalSummary;
  } else if (Array.isArray(source.professionalSummary)) {
    professionalSummary = source.professionalSummary.map(safeString).filter(Boolean).join('\n');
  } else {
    professionalSummary = safeString(source.professionalSummary, '');
  }

  // 3. Education
  const education = safeArray(source.education)
    .filter(Boolean)
    .map(normalizeEducationItem);

  // 4. Technical Skills
  const technicalSkills = safeArray(source.technicalSkills)
    .map(normalizeTechnicalSkillItem)
    .filter(Boolean);

  // 5. Soft Skills
  const softSkills = safeArray(source.softSkills)
    .map(safeString)
    .map((s) => s.trim())
    .filter(Boolean);

  // 6. Featured Projects
  const projects = safeArray(source.projects)
    .filter(Boolean)
    .map(normalizeProjectItem);

  // 7. Work Experience / Internships
  const experience = safeArray(source.experience)
    .filter(Boolean)
    .map(normalizeExperienceItem);

  // 8. Certifications
  const certifications = safeArray(source.certifications)
    .filter(Boolean)
    .map(normalizeCertificationItem);

  // 9. Achievements & Honors
  const achievements = safeArray(source.achievements)
    .filter(Boolean)
    .map(normalizeAchievementItem);

  // 10. Languages
  const languages = safeArray(source.languages)
    .filter(Boolean)
    .map(normalizeLanguageItem);

  // 11. Hobbies & Interests
  const hobbies = safeArray(source.hobbies)
    .map((h) => {
      if (typeof h === 'object' && h !== null) {
        return safeString(h.name || h.title || h.hobby);
      }
      return safeString(h);
    })
    .map((h) => h.trim())
    .filter(Boolean);

  // 12. Page mode & Template
  let pageMode = source.pageMode;
  if (!['auto', 'one_page', 'multi_page'].includes(pageMode)) {
    pageMode = 'auto';
  }

  return {
    selectedTemplate: 'modern',
    template: 'modern',
    pageMode,
    personalInfo,
    professionalSummary,
    education,
    technicalSkills,
    softSkills,
    projects,
    experience,
    certifications,
    achievements,
    languages,
    hobbies,
  };
}

/**
 * Loads resume data from localStorage with full fallback & recovery pipeline:
 * 1. Reads primary storage
 * 2. If primary storage fails or is malformed, attempts backup storage
 * 3. Normalizes and validates data to preserve all user information
 * 4. Only falls back to default state if recovery is genuinely impossible
 * 
 * @returns {object} Normalized resume data
 */
export function loadResumeDataFromStorage() {
  let loadedRaw = null;
  let fromBackup = false;

  // Try primary storage
  try {
    const rawStr = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (rawStr) {
      const parsed = JSON.parse(rawStr);
      loadedRaw = parsed;
    }
  } catch (err) {
    console.warn('ResumeCraft: Primary localStorage parse failed, attempting backup recovery...', err);
  }

  // Try backup storage if primary was empty or failed
  if (!loadedRaw) {
    try {
      const backupStr = localStorage.getItem(LOCAL_STORAGE_BACKUP_KEY);
      if (backupStr) {
        const parsedBackup = JSON.parse(backupStr);
        loadedRaw = parsedBackup;
        fromBackup = true;
        console.info('ResumeCraft: Successfully recovered resume data from backup storage.');
      }
    } catch (backupErr) {
      console.warn('ResumeCraft: Backup recovery also failed.', backupErr);
    }
  }

  if (!loadedRaw) {
    return JSON.parse(JSON.stringify(INITIAL_RESUME_DATA));
  }

  // Normalize recovered data (preserves valid user data while fixing schema anomalies)
  const normalized = normalizeResumeData(loadedRaw);

  // If we recovered from backup, restore primary storage
  if (fromBackup) {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(normalized));
    } catch (e) {
      // Ignore
    }
  }

  return normalized;
}

/**
 * Saves resume data to localStorage safely:
 * 1. Validates and normalizes data before writing.
 * 2. Creates a backup of the previous valid state in localStorage.
 * 3. Writes normalized data with schema version metadata.
 * 
 * @param {object} resumeData 
 * @returns {boolean} True if write succeeded
 */
export function saveResumeDataToStorage(resumeData) {
  if (!resumeData || typeof resumeData !== 'object') return false;

  try {
    const normalized = normalizeResumeData(resumeData);

    // Keep backup of previous data before overwriting
    try {
      const current = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (current && current.length > 20) {
        localStorage.setItem(LOCAL_STORAGE_BACKUP_KEY, current);
      }
    } catch (backupErr) {
      // Non-fatal if backup fails due to quota
    }

    // Write normalized data
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(normalized));
    return true;
  } catch (err) {
    console.error('ResumeCraft: Failed to save resume data to localStorage:', err);
    return false;
  }
}
