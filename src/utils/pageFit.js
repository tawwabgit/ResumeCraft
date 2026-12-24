/**
 * Resume Page Fit & Layout Density Calculator
 * Standards:
 * - A4 dimensions at 96 DPI: 210mm x 297mm ≈ 794px x 1122.5px
 */

import { groupSkillsByCategory } from './skillCategorizer';

export const A4_PAGE_HEIGHT_PX = 1122.5;
export const A4_PAGE_WIDTH_PX = 794;

// Threshold above which content cannot reasonably fit on 1 page without severe cramping
export const MAX_REASONABLE_ONE_PAGE_HEIGHT = 1380;

// "Fit to 1 Page" shrinks long resumes, but not below this scale. Compact body text is 10.5px, so it
// stays at 7pt or larger on paper, which is about the smallest size that is comfortable to read.
export const MIN_ONE_PAGE_SCALE = 0.89;

// Usable heights inside an A4 page container (after accounting for padding and footer)
// Normal: 40px top + 36px bottom + 28px footer ≈ 104px overhead -> 1018.5px usable
// Compact: 28px top + 24px bottom + 24px footer ≈ 76px overhead -> 1046.5px usable
export const USABLE_PAGE_HEIGHT_NORMAL = 1018;
export const USABLE_PAGE_HEIGHT_COMPACT = 1046;

const safeStr = (val) => {
  if (val === null || val === undefined) return '';
  if (typeof val === 'string') return val.trim();
  if (typeof val === 'number') return String(val).trim();
  if (Array.isArray(val)) return val.map(safeStr).filter(Boolean).join('\n');
  if (typeof val === 'object') return (val.name || val.title || val.skill || val.hobby || val.label || '').trim();
  return String(val).trim();
};

/**
 * Extracts atomic resume blocks from resume data.
 * @param {object} data
 * @returns {Array<object>}
 */
export function extractResumeBlocks(data) {
  if (!data) return [];
  const blocks = [];

  const personal = (data.personalInfo && typeof data.personalInfo === 'object') ? data.personalInfo : {};

  // 1. Header (Personal Info + Contact + Social Links)
  if (safeStr(personal.fullName) || safeStr(personal.jobTitle) || safeStr(personal.email)) {
    blocks.push({
      id: 'header',
      type: 'header',
      section: 'header',
    });
  }

  // 2. Professional Summary
  if (safeStr(data.professionalSummary)) {
    blocks.push({
      id: 'summary',
      type: 'summary',
      section: 'summary',
    });
  }

  // 3. Education
  const education = (Array.isArray(data.education) ? data.education : []).filter(
    (e) => e && (safeStr(e.degree) || safeStr(e.institution))
  );
  if (education.length > 0) {
    education.forEach((edu, idx) => {
      blocks.push({
        id: `edu-${edu?.id || idx}`,
        type: 'education-item',
        section: 'education',
        itemIndex: idx,
        totalItems: education.length,
        item: edu,
      });
    });
  }

  // 4. Featured Projects
  const projects = (Array.isArray(data.projects) ? data.projects : []).filter(
    (p) => p && (safeStr(p.name) || safeStr(p.description))
  );
  if (projects.length > 0) {
    projects.forEach((proj, idx) => {
      blocks.push({
        id: `proj-${proj?.id || idx}`,
        type: 'project-item',
        section: 'projects',
        itemIndex: idx,
        totalItems: projects.length,
        item: proj,
      });
    });
  }

  // 5. Experience Items
  const experiences = (Array.isArray(data.experience) ? data.experience : []).filter(
    (e) => e && (safeStr(e.company) || safeStr(e.role))
  );
  if (experiences.length > 0) {
    experiences.forEach((exp, idx) => {
      blocks.push({
        id: `exp-${exp?.id || idx}`,
        type: 'experience-item',
        section: 'experience',
        itemIndex: idx,
        totalItems: experiences.length,
        item: exp,
      });
    });
  }

  // 6. Skills & Expertise
  const technicalSkills = (Array.isArray(data.technicalSkills) ? data.technicalSkills : [])
    .map(safeStr)
    .filter(Boolean);
  const softSkills = (Array.isArray(data.softSkills) ? data.softSkills : [])
    .map(safeStr)
    .filter(Boolean);
  if (technicalSkills.length > 0 || softSkills.length > 0) {
    blocks.push({
      id: 'skills',
      type: 'skills',
      section: 'skills',
      technicalSkills,
      softSkills,
    });
  }

  // 7. Certifications
  const certifications = (Array.isArray(data.certifications) ? data.certifications : []).filter(
    (c) => c && (safeStr(c.name) || safeStr(c.issuer))
  );
  if (certifications.length > 0) {
    blocks.push({
      id: 'certifications',
      type: 'certifications',
      section: 'certifications',
      items: certifications,
    });
  }

  // 8. Achievements
  const achievements = (Array.isArray(data.achievements) ? data.achievements : []).filter(
    (a) => a && (safeStr(a.title) || safeStr(a.description))
  );
  if (achievements.length > 0) {
    blocks.push({
      id: 'achievements',
      type: 'achievements',
      section: 'achievements',
      items: achievements,
    });
  }

  // 9. Languages
  const languages = (Array.isArray(data.languages) ? data.languages : []).filter((l) => {
    if (!l) return false;
    if (typeof l === 'string') return Boolean(l.trim());
    return Boolean(safeStr(l.language));
  });
  if (languages.length > 0) {
    blocks.push({
      id: 'languages',
      type: 'languages',
      section: 'languages',
      items: languages,
    });
  }

  // 10. Hobbies
  const hobbies = (Array.isArray(data.hobbies) ? data.hobbies : [])
    .map(safeStr)
    .filter(Boolean);
  if (hobbies.length > 0) {
    blocks.push({
      id: 'hobbies',
      type: 'hobbies',
      section: 'hobbies',
      items: hobbies,
    });
  }

  return blocks;
}

/**
 * Fallback block height estimation when DOM measurement is not yet available.
 */
function getEstimatedBlockHeight(block, density = 'normal') {
  const isCompact = density === 'compact';
  switch (block.type) {
    case 'header':
      return isCompact ? 95 : 120;
    case 'summary':
      return isCompact ? 55 : 70;
    case 'education-item':
      return isCompact ? 36 : 46;
    case 'project-item': {
      const descLen = block.item?.description?.length || 0;
      return (isCompact ? 40 : 50) + Math.ceil(descLen / 90) * (isCompact ? 14 : 16);
    }
    case 'experience-item': {
      const descLen = block.item?.description?.length || 0;
      return (isCompact ? 40 : 50) + Math.ceil(descLen / 90) * (isCompact ? 14 : 16);
    }
    case 'skills': {
      const categoriesCount = groupSkillsByCategory(block.technicalSkills).length || 1;
      return 22 + categoriesCount * (isCompact ? 15 : 18) + (block.softSkills?.length ? (isCompact ? 14 : 17) : 0);
    }
    case 'certifications':
      return 26 + (block.items?.length || 0) * (isCompact ? 18 : 22);
    case 'achievements':
      return 26 + (block.items?.length || 0) * (isCompact ? 20 : 24);
    case 'languages':
      return isCompact ? 24 : 30;
    case 'hobbies':
      return isCompact ? 24 : 30;
    default:
      return 45;
  }
}

/**
 * Partitions resume blocks into independent pages based on measured heights.
 * Guarantees:
 * - Content fits cleanly within usable page height.
 * - Section headers are never orphaned alone at the bottom of a page.
 * - Items flow naturally across pages.
 * 
 * @param {object} params
 * @param {Array<object>} params.blocks
 * @param {object} params.measuredHeights - Map of blockId -> measured height in px
 * @param {'normal' | 'compact'} params.density
 * @param {'auto' | 'one_page' | 'multi_page'} params.pageMode
 * @returns {Array<Array<object>>} Array of pages, where each page is an array of blocks
 */
export function partitionBlocksIntoPages({
  blocks = [],
  measuredHeights = {},
  density = 'normal',
  pageMode = 'auto',
}) {
  if (!blocks || blocks.length === 0) return [[]];

  // In one_page mode, everything is forced to Page 1
  if (pageMode === 'one_page') {
    return [blocks];
  }

  const usableHeight = density === 'compact' ? USABLE_PAGE_HEIGHT_COMPACT : USABLE_PAGE_HEIGHT_NORMAL;
  const sectionGap = density === 'compact' ? 14 : 20;
  const itemGap = density === 'compact' ? 8 : 12;
  const sectionHeaderHeight = density === 'compact' ? 26 : 32;

  const pages = [];
  let currentPageBlocks = [];
  let currentHeight = 0;

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    const prevBlock = currentPageBlocks[currentPageBlocks.length - 1];

    // Determine if this block introduces a new section on this page
    const isNewSectionOnPage = !prevBlock || prevBlock.section !== block.section;

    // Multi-item sections have a section heading
    const isMultiItemSection = ['experience', 'projects', 'education'].includes(block.section);
    const headingHeight = (isNewSectionOnPage && isMultiItemSection) ? sectionHeaderHeight : 0;

    // Spacing before this block
    const spacing = currentPageBlocks.length === 0 
      ? 0 
      : isNewSectionOnPage 
        ? sectionGap 
        : itemGap;

    const blockH = measuredHeights[block.id] || getEstimatedBlockHeight(block, density);
    const totalBlockNeeded = spacing + headingHeight + blockH;

    // Orphan heading prevention:
    // If this is the start of a multi-item section, ensure heading + first item fits
    let fitsOnCurrentPage = (currentHeight + totalBlockNeeded) <= usableHeight;

    // If it doesn't fit on the current page, and current page is not empty:
    if (!fitsOnCurrentPage && currentPageBlocks.length > 0) {
      // Start a new page
      pages.push(currentPageBlocks);
      currentPageBlocks = [block];
      // On the new page, heading height applies if it's a multi-item section
      const newPageHeadingH = isMultiItemSection ? sectionHeaderHeight : 0;
      currentHeight = newPageHeadingH + blockH;
    } else {
      // Fits on current page
      currentPageBlocks.push(block);
      currentHeight += totalBlockNeeded;
    }
  }

  if (currentPageBlocks.length > 0) {
    pages.push(currentPageBlocks);
  }

  // If multi_page was explicitly requested and content only filled 1 page:
  if (pageMode === 'multi_page' && pages.length === 1 && blocks.length > 3) {
    // Split approximately at midpoint to honor user's explicit multi-page request
    const mid = Math.ceil(blocks.length / 2);
    return [blocks.slice(0, mid), blocks.slice(mid)];
  }

  return pages.length > 0 ? pages : [[]];
}

/**
 * Finds the largest scale at which content fits on one page, down to MIN_ONE_PAGE_SCALE.
 * Scaled-down content gets a wider layout so it still fills the page, which also changes where lines
 * wrap. That is why each scale is measured instead of calculated.
 *
 * @param {HTMLElement} contentEl - Off-screen copy of the content; its width is changed while measuring
 * @param {{ width: number, height: number }} available - Size of the content area of a page in px
 * @returns {{ scale: number, fits: boolean }}
 */
export function findOnePageScale(contentEl, available) {
  let scale = 1;
  let fits = false;

  for (let percent = 100; percent >= Math.round(MIN_ONE_PAGE_SCALE * 100) && !fits; percent -= 1) {
    scale = percent / 100;
    contentEl.style.width = `${available.width / scale}px`;
    fits = contentEl.getBoundingClientRect().height * scale <= available.height;
  }

  contentEl.style.width = '';
  return { scale, fits };
}

/**
 * Calculates page layout parameters based on user mode and the content height measured in each density.
 */
export function computePageFit({
  normalHeight = 900,
  compactHeight = normalHeight,
  onePageFits = true,
  pageMode = 'auto',
}) {
  const contentExceedsOnePage = normalHeight > USABLE_PAGE_HEIGHT_NORMAL;

  let effectivePages = 1;
  let density = 'normal';
  let isCompressed = false;
  let showWarning = false;

  switch (pageMode) {
    case 'one_page': {
      effectivePages = 1;
      density = 'compact';
      isCompressed = true;
      showWarning = !onePageFits;
      break;
    }

    case 'multi_page': {
      effectivePages = Math.max(2, Math.ceil(normalHeight / USABLE_PAGE_HEIGHT_NORMAL));
      density = 'normal';
      isCompressed = false;
      showWarning = false;
      break;
    }

    case 'auto':
    default: {
      if (!contentExceedsOnePage) {
        effectivePages = 1;
        density = 'normal';
        isCompressed = false;
        showWarning = false;
      } else if (compactHeight <= MAX_REASONABLE_ONE_PAGE_HEIGHT) {
        // Mild overflow: smartly adjust spacing to fit on 1 page cleanly
        effectivePages = 1;
        density = 'compact';
        isCompressed = true;
        showWarning = false;
      } else {
        effectivePages = Math.max(2, Math.ceil(normalHeight / USABLE_PAGE_HEIGHT_NORMAL));
        density = 'normal';
        isCompressed = false;
        showWarning = false;
      }
      break;
    }
  }

  return {
    pageMode,
    effectivePages,
    density,
    contentExceedsOnePage,
    isCompressed,
    showWarning,
  };
}

/**
 * Estimates natural height based on raw resume data (fallback when DOM measurement is not yet ready)
 * @param {object} data 
 * @returns {number} estimated height in pixels
 */
export function estimateResumeHeight(data) {
  if (!data) return 700;

  let height = 140; // Header + margins baseline

  const summary = safeStr(data.professionalSummary);
  if (summary) {
    const chars = summary.length;
    height += 40 + Math.ceil(chars / 100) * 16;
  }

  const eduCount = (Array.isArray(data.education) ? data.education : []).filter(
    e => e && (safeStr(e.degree) || safeStr(e.institution))
  ).length;
  height += eduCount * 45;

  const projCount = (Array.isArray(data.projects) ? data.projects : []).filter(
    p => p && (safeStr(p.name) || safeStr(p.description))
  ).length;
  height += projCount * 80;

  const expCount = (Array.isArray(data.experience) ? data.experience : []).filter(
    e => e && (safeStr(e.company) || safeStr(e.role))
  ).length;
  height += expCount * 85;

  const techSkills = (Array.isArray(data.technicalSkills) ? data.technicalSkills : []).map(safeStr).filter(Boolean);
  const softCount = (Array.isArray(data.softSkills) ? data.softSkills : []).map(safeStr).filter(Boolean).length;
  if (techSkills.length > 0 || softCount > 0) {
    const catCount = groupSkillsByCategory(techSkills).length || 1;
    height += 24 + catCount * 18 + (softCount > 0 ? 18 : 0);
  }

  const certCount = (Array.isArray(data.certifications) ? data.certifications : []).filter(
    c => c && (safeStr(c.name) || safeStr(c.issuer))
  ).length;
  const achCount = (Array.isArray(data.achievements) ? data.achievements : []).filter(
    a => a && (safeStr(a.title) || safeStr(a.description))
  ).length;
  if (certCount > 0 || achCount > 0) {
    height += (certCount * 24) + (achCount * 26) + 35;
  }

  const langCount = (Array.isArray(data.languages) ? data.languages : []).filter(
    l => l && (typeof l === 'string' ? Boolean(l.trim()) : Boolean(safeStr(l.language)))
  ).length;
  const hobCount = (Array.isArray(data.hobbies) ? data.hobbies : []).map(safeStr).filter(Boolean).length;
  if (langCount > 0 || hobCount > 0) {
    height += 40;
  }

  return height;
}

