import React from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Globe 
} from 'lucide-react';
import { groupSkillsByCategory } from '../utils/skillCategorizer';

/**
 * Reusable LaTeX Section Heading
 * - Bold serif typography (~18-20px)
 * - Thin black horizontal rule underneath (\hrule)
 * - Zero colored backgrounds, zero pill badges, zero icons
 */
function SectionHeading({ title, isCompact, sectionKey }) {
  return (
    <div 
      data-section-header={sectionKey}
      className={`border-b border-black pb-0.5 ${isCompact ? 'mb-1 mt-1.5' : 'mb-1.5 mt-2'}`}
    >
      <h2 
        className={`font-serif font-bold text-black tracking-normal uppercase ${
          isCompact ? 'text-[14px] sm:text-[15px]' : 'text-[16px] sm:text-[17px]'
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

/**
 * Renders descriptions with clean, compact LaTeX-style bullet points
 */
function renderBulletList(text, isCompact) {
  if (!text) return null;

  let rawText = '';
  if (typeof text === 'string') {
    rawText = text;
  } else if (Array.isArray(text)) {
    rawText = text
      .map((t) => (typeof t === 'string' ? t : (t && typeof t === 'object' ? (t.text || t.content || t.name || '') : String(t || ''))))
      .filter(Boolean)
      .join('\n');
  } else if (typeof text === 'object') {
    rawText = Object.values(text)
      .map((t) => (typeof t === 'string' ? t : String(t || '')))
      .filter(Boolean)
      .join('\n');
  } else {
    rawText = String(text);
  }

  if (!rawText.trim()) return null;

  const lines = rawText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length === 0) return null;

  return (
    <ul className={`list-disc ml-5 ${isCompact ? 'space-y-0.5 mt-0.5' : 'space-y-1 mt-1'} text-neutral-800`}>
      {lines.map((line, idx) => {
        const cleanLine = line.replace(/^[•\-\*]\s*/, '');
        return (
          <li key={idx} className={`leading-snug ${isCompact ? 'text-[10.5px]' : 'text-[11.5px]'}`}>
            {cleanLine}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Academic / Engineering / LaTeX-style Resume Template for ResumeCraft.
 * Features:
 * - Single-column, black/dark-gray text on white background
 * - Pure serif typography (Georgia, "Times New Roman", serif)
 * - Centered header with subtle contact items
 * - Clean two-sided alignment for Education, Experience, and Projects
 * - Bullet-pointed descriptions and compact, categorized skills
 * - Supports density prop: 'normal' | 'compact'
 * - Fully compatible with ResumeCraft page partitioner & PDF exporter
 */
export default function ModernTemplate({ 
  data, 
  density = 'normal',
  blocks,
  pageIndex = 0,
  totalPages = 1,
  isMeasuring = false,
}) {
  if (!data) return null;

  const isCompact = density === 'compact';

  const safeStr = (val) => {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val;
    if (typeof val === 'number') return String(val);
    if (Array.isArray(val)) return val.map(safeStr).filter(Boolean).join(', ');
    if (typeof val === 'object') return val.name || val.title || val.skill || val.label || '';
    return String(val);
  };

  const personal = (data.personalInfo && typeof data.personalInfo === 'object') ? data.personalInfo : {};
  const summary = safeStr(data.professionalSummary).trim();

  const education = (Array.isArray(data.education) ? data.education : []).filter(
    (e) => e && (safeStr(e.degree).trim() || safeStr(e.institution).trim())
  );

  const technicalSkills = (Array.isArray(data.technicalSkills) ? data.technicalSkills : [])
    .map((s) => {
      if (typeof s === 'string') return s.trim();
      if (s && typeof s === 'object') {
        const name = safeStr(s.name || s.skill).trim();
        if (!name) return '';
        const cat = safeStr(s.category).trim();
        return cat ? `${cat}: ${name}` : name;
      }
      return safeStr(s).trim();
    })
    .filter(Boolean);

  const softSkills = (Array.isArray(data.softSkills) ? data.softSkills : [])
    .map((s) => safeStr(s).trim())
    .filter(Boolean);

  const projects = (Array.isArray(data.projects) ? data.projects : []).filter(
    (p) => p && (safeStr(p.name).trim() || safeStr(p.description).trim())
  );

  const experience = (Array.isArray(data.experience) ? data.experience : []).filter(
    (e) => e && (safeStr(e.company).trim() || safeStr(e.role).trim())
  );

  const certifications = (Array.isArray(data.certifications) ? data.certifications : []).filter(
    (c) => c && (safeStr(c.name).trim() || safeStr(c.issuer).trim())
  );

  const achievements = (Array.isArray(data.achievements) ? data.achievements : []).filter(
    (a) => a && (safeStr(a.title).trim() || safeStr(a.description).trim())
  );

  const languages = (Array.isArray(data.languages) ? data.languages : []).filter((l) => {
    if (!l) return false;
    if (typeof l === 'string') return Boolean(l.trim());
    return Boolean(safeStr(l.language).trim());
  });

  const hobbies = (Array.isArray(data.hobbies) ? data.hobbies : [])
    .map((h) => (typeof h === 'string' ? h.trim() : safeStr(h?.name || h?.title || h).trim()))
    .filter(Boolean);

  const cleanUrl = (url) => {
    if (!url || typeof url !== 'string') return '';
    return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  };

  // Determine which blocks to render on this page
  const hasBlocksProp = Boolean(blocks && Array.isArray(blocks));

  const shouldRenderHeader = hasBlocksProp 
    ? blocks.some(b => b.type === 'header')
    : Boolean(personal.fullName || personal.jobTitle || personal.email);

  const shouldRenderSummary = hasBlocksProp
    ? blocks.some(b => b.type === 'summary')
    : Boolean(summary);

  const activeEducationBlocks = hasBlocksProp
    ? blocks.filter(b => b.type === 'education-item')
    : education.map((edu, idx) => ({ id: `edu-${edu.id || idx}`, item: edu, itemIndex: idx, totalItems: education.length }));

  const activeProjectBlocks = hasBlocksProp
    ? blocks.filter(b => b.type === 'project-item')
    : projects.map((proj, idx) => ({ id: `proj-${proj.id || idx}`, item: proj, itemIndex: idx, totalItems: projects.length }));

  const activeExperienceBlocks = hasBlocksProp
    ? blocks.filter(b => b.type === 'experience-item')
    : experience.map((exp, idx) => ({ id: `exp-${exp.id || idx}`, item: exp, itemIndex: idx, totalItems: experience.length }));

  const shouldRenderSkills = hasBlocksProp
    ? blocks.some(b => b.type === 'skills')
    : (technicalSkills.length > 0 || softSkills.length > 0);

  const activeCertificationsBlock = hasBlocksProp
    ? blocks.find(b => b.type === 'certifications')
    : (certifications.length > 0 ? { id: 'certifications', items: certifications } : null);

  const activeAchievementsBlock = hasBlocksProp
    ? blocks.find(b => b.type === 'achievements')
    : (achievements.length > 0 ? { id: 'achievements', items: achievements } : null);

  const activeLanguagesBlock = hasBlocksProp
    ? blocks.find(b => b.type === 'languages')
    : (languages.length > 0 ? { id: 'languages', items: languages } : null);

  const activeHobbiesBlock = hasBlocksProp
    ? blocks.find(b => b.type === 'hobbies')
    : (hobbies.length > 0 ? { id: 'hobbies', items: hobbies } : null);

  // Collect active contact items for a compact centered row
  const contactItems = [];
  const safePhone = safeStr(personal.phone).trim();
  if (safePhone) {
    contactItems.push({
      id: 'phone',
      icon: <Phone className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-neutral-600 flex-shrink-0" />,
      label: safePhone,
      href: `tel:${safePhone}`,
    });
  }
  const safeEmail = safeStr(personal.email).trim();
  if (safeEmail) {
    contactItems.push({
      id: 'email',
      icon: <Mail className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-neutral-600 flex-shrink-0" />,
      label: safeEmail,
      href: `mailto:${safeEmail}`,
    });
  }
  const safeLinkedin = safeStr(personal.linkedin).trim();
  if (safeLinkedin) {
    contactItems.push({
      id: 'linkedin',
      icon: <Linkedin className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-neutral-600 flex-shrink-0" />,
      label: cleanUrl(safeLinkedin),
      href: safeLinkedin.startsWith('http') ? safeLinkedin : `https://${safeLinkedin}`,
    });
  }
  const safeGithub = safeStr(personal.github).trim();
  if (safeGithub) {
    contactItems.push({
      id: 'github',
      icon: <Github className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-neutral-600 flex-shrink-0" />,
      label: cleanUrl(safeGithub),
      href: safeGithub.startsWith('http') ? safeGithub : `https://${safeGithub}`,
    });
  }
  const safePortfolio = safeStr(personal.portfolio).trim();
  if (safePortfolio) {
    contactItems.push({
      id: 'portfolio',
      icon: <Globe className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-neutral-600 flex-shrink-0" />,
      label: cleanUrl(safePortfolio),
      href: safePortfolio.startsWith('http') ? safePortfolio : `https://${safePortfolio}`,
    });
  }
  const safeLoc = safeStr(personal.location).trim();
  if (safeLoc) {
    contactItems.push({
      id: 'location',
      icon: <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-neutral-600 flex-shrink-0" />,
      label: safeLoc,
    });
  }

  return (
    <div 
      className={`text-neutral-900 leading-normal selection:bg-neutral-200 ${
        isCompact ? 'text-[11px] space-y-2' : 'text-xs space-y-3'
      }`}
      style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif' }}
    >
      {/* ================= HEADER (Personal Info) ================= */}
      {shouldRenderHeader && (
        <header 
          data-block-id="header"
          className="text-center pb-0.5"
        >
          {/* Candidate Name */}
          <h1 
            className={`font-serif font-bold text-black tracking-wide leading-tight ${
              isCompact ? 'text-[24px] sm:text-[26px]' : 'text-[28px] sm:text-[32px]'
            }`}
          >
            {safeStr(personal.fullName) || 'Your Full Name'}
          </h1>

          {/* Professional Title */}
          {safeStr(personal.jobTitle) && (
            <p 
              className={`font-serif italic text-neutral-700 tracking-normal ${
                isCompact ? 'text-[11.5px] sm:text-[12.5px] mt-0.5' : 'text-[13px] sm:text-[14px] mt-1'
              }`}
            >
              {safeStr(personal.jobTitle)}
            </p>
          )}

          {/* Contact Details in a single compact row */}
          {contactItems.length > 0 && (
            <div 
              className={`flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3 gap-y-0.5 text-neutral-800 ${
                isCompact ? 'text-[10.5px] mt-1' : 'text-[11.5px] mt-1.5'
              }`}
            >
              {contactItems.map((item, idx) => (
                <React.Fragment key={item.id}>
                  {idx > 0 && <span className="text-neutral-400 select-none">|</span>}
                  {item.href ? (
                    <a 
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="inline-flex items-center space-x-1 text-neutral-800 hover:text-black hover:underline"
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center space-x-1 text-neutral-800">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </header>
      )}

      {/* ================= PROFESSIONAL SUMMARY ================= */}
      {shouldRenderSummary && (
        <section data-block-id="summary" className="avoid-break">
          <SectionHeading title="Summary" isCompact={isCompact} sectionKey="summary" />
          <p 
            className={`font-serif text-neutral-800 ${
              isCompact ? 'text-[10.5px] sm:text-[11px] leading-snug' : 'text-[11.5px] sm:text-xs leading-relaxed'
            } text-justify`}
          >
            {summary}
          </p>
        </section>
      )}

      {/* ================= EDUCATION ================= */}
      {activeEducationBlocks.length > 0 && (
        <section>
          <SectionHeading 
            title={activeEducationBlocks[0]?.itemIndex > 0 ? 'Education (Continued)' : 'Education'} 
            isCompact={isCompact} 
            sectionKey="education"
          />
          <div className={isCompact ? 'space-y-1.5' : 'space-y-2'}>
            {activeEducationBlocks.map((block) => {
              const edu = block.item || {};
              const institution = safeStr(edu.institution);
              const degree = safeStr(edu.degree);
              const startYear = safeStr(edu.startYear);
              const endYear = safeStr(edu.endYear);
              const grade = safeStr(edu.grade);
              const location = safeStr(edu.location);

              return (
                <div key={block.id} data-block-id={block.id} className="avoid-break space-y-0.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className={`font-serif font-bold text-black ${isCompact ? 'text-[11.5px]' : 'text-[12.5px]'}`}>
                      {institution || 'Institution Name'}
                    </div>
                    {(startYear || endYear) && (
                      <div className={`font-serif text-neutral-800 text-right flex-shrink-0 ${isCompact ? 'text-[10.5px]' : 'text-[11.5px]'}`}>
                        {startYear}{startYear && endYear ? ' – ' : ''}{endYear}
                      </div>
                    )}
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <div className={`font-serif italic text-neutral-800 ${isCompact ? 'text-[10.5px]' : 'text-[11.5px]'}`}>
                      {degree || 'Degree'}
                      {grade && (
                        <span className="not-italic text-neutral-700 ml-1.5 font-normal">
                          (Grade: {grade})
                        </span>
                      )}
                    </div>
                    {location && (
                      <div className={`font-serif italic text-neutral-700 text-right flex-shrink-0 ${isCompact ? 'text-[10.5px]' : 'text-[11.5px]'}`}>
                        {location}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ================= FEATURED PROJECTS ================= */}
      {activeProjectBlocks.length > 0 && (
        <section>
          <SectionHeading 
            title={activeProjectBlocks[0]?.itemIndex > 0 ? 'Projects (Continued)' : 'Projects'} 
            isCompact={isCompact} 
            sectionKey="projects"
          />
          <div className={isCompact ? 'space-y-1.5' : 'space-y-2.5'}>
            {activeProjectBlocks.map((block) => {
              const proj = block.item || {};
              const month = safeStr(proj.projectDateMonth || proj.month);
              const year = safeStr(proj.projectDateYear || proj.year);
              const projectDate = [month, year].filter(Boolean).join(' ') || safeStr(proj.date).trim();
              const technologies = safeStr(proj.technologies);

              return (
                <div key={block.id} data-block-id={block.id} className="avoid-break space-y-0.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className={`font-serif ${isCompact ? 'text-[11.5px]' : 'text-[12.5px]'}`}>
                      <span className="font-bold text-black">{safeStr(proj.name) || 'Project Name'}</span>
                      {technologies && (
                        <span className="italic text-neutral-700 ml-1">
                          | {technologies}
                        </span>
                      )}
                    </div>
                    {projectDate && (
                      <div className={`font-serif text-neutral-800 text-right flex-shrink-0 ${isCompact ? 'text-[10.5px]' : 'text-[11.5px]'}`}>
                        {projectDate}
                      </div>
                    )}
                  </div>
                  {renderBulletList(proj.description, isCompact)}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ================= EXPERIENCE ================= */}
      {activeExperienceBlocks.length > 0 && (
        <section>
          <SectionHeading 
            title={activeExperienceBlocks[0]?.itemIndex > 0 ? 'Experience (Continued)' : 'Experience'} 
            isCompact={isCompact} 
            sectionKey="experience"
          />
          <div className={isCompact ? 'space-y-1.5' : 'space-y-2.5'}>
            {activeExperienceBlocks.map((block) => {
              const exp = block.item || {};
              const company = safeStr(exp.company);
              const role = safeStr(exp.role);
              const startDate = safeStr(exp.startDate);
              const endDate = safeStr(exp.endDate);
              const location = safeStr(exp.location);

              return (
                <div key={block.id} data-block-id={block.id} className="avoid-break space-y-0.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <div className={`font-serif font-bold text-black ${isCompact ? 'text-[11.5px]' : 'text-[12.5px]'}`}>
                      {company || 'Company / Organization'}
                    </div>
                    {(startDate || endDate) && (
                      <div className={`font-serif text-neutral-800 text-right flex-shrink-0 ${isCompact ? 'text-[10.5px]' : 'text-[11.5px]'}`}>
                        {startDate}{startDate && endDate ? ' – ' : ''}{endDate}
                      </div>
                    )}
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <div className={`font-serif italic text-neutral-800 ${isCompact ? 'text-[10.5px]' : 'text-[11.5px]'}`}>
                      {role || 'Position / Role'}
                    </div>
                    {location && (
                      <div className={`font-serif italic text-neutral-700 text-right flex-shrink-0 ${isCompact ? 'text-[10.5px]' : 'text-[11.5px]'}`}>
                        {location}
                      </div>
                    )}
                  </div>
                  {renderBulletList(exp.description, isCompact)}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ================= TECHNICAL & SOFT SKILLS ================= */}
      {shouldRenderSkills && (
        <section data-block-id="skills" className="avoid-break">
          <SectionHeading title="Technical Skills" isCompact={isCompact} sectionKey="skills" />
          <div className={`space-y-1 font-serif ${isCompact ? 'text-[10.5px] sm:text-[11px]' : 'text-[11.5px] sm:text-xs'} text-neutral-900 leading-snug`}>
            {groupSkillsByCategory(technicalSkills).map(({ category, skills }) => (
              <div key={category} className="leading-snug">
                <span className="font-serif font-bold text-black">{`${category}:`} </span>
                <span className="font-serif text-neutral-800">{skills.map(s => safeStr(s)).filter(Boolean).join(', ')}</span>
              </div>
            ))}
            {softSkills.length > 0 && (
              <div className="leading-snug pt-0.5">
                <span className="font-serif font-bold text-black">Soft Skills: </span>
                <span className="font-serif text-neutral-800">{softSkills.map(s => safeStr(s)).filter(Boolean).join(', ')}</span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ================= CERTIFICATIONS ================= */}
      {activeCertificationsBlock && (
        <section data-block-id="certifications" className="avoid-break">
          <SectionHeading title="Certifications" isCompact={isCompact} sectionKey="certifications" />
          <div className={isCompact ? 'space-y-1' : 'space-y-1.5'}>
            {(Array.isArray(activeCertificationsBlock.items) ? activeCertificationsBlock.items : []).map((cert, idx) => {
              const name = safeStr(cert?.name);
              const issuer = safeStr(cert?.issuer);
              const date = safeStr(cert?.date);
              const link = safeStr(cert?.link).trim();

              return (
                <div key={cert?.id || idx} className="avoid-break flex items-baseline justify-between gap-4">
                  <div className={`font-serif text-neutral-900 ${isCompact ? 'text-[10.5px]' : 'text-[11.5px]'}`}>
                    <span className="font-bold text-black">{name || 'Certification'}</span>
                    {issuer && <span className="italic text-neutral-700"> — {issuer}</span>}
                    {link && (
                      <a 
                        href={link.startsWith('http') ? link : `https://${link}`} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-neutral-800 hover:text-black hover:underline ml-2 text-[10px]"
                      >
                        [Credential]
                      </a>
                    )}
                  </div>
                  {date && (
                    <span className={`font-serif text-neutral-800 text-right flex-shrink-0 ${isCompact ? 'text-[10px]' : 'text-[11px]'}`}>
                      {date}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ================= HONORS & ACHIEVEMENTS ================= */}
      {activeAchievementsBlock && (
        <section data-block-id="achievements" className="avoid-break">
          <SectionHeading title="Honors & Achievements" isCompact={isCompact} sectionKey="achievements" />
          <ul className={`list-disc ml-5 ${isCompact ? 'space-y-0.5' : 'space-y-1'} text-neutral-800 ${isCompact ? 'text-[10.5px]' : 'text-[11.5px]'}`}>
            {(Array.isArray(activeAchievementsBlock.items) ? activeAchievementsBlock.items : []).map((ach, idx) => {
              const title = safeStr(ach?.title);
              const description = safeStr(ach?.description);

              return (
                <li key={ach?.id || idx} className="avoid-break leading-snug">
                  <span className="font-bold text-black">{title || 'Achievement'}</span>
                  {description && <span className="text-neutral-800">: {description}</span>}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* ================= LANGUAGES ================= */}
      {activeLanguagesBlock && (
        <section data-block-id="languages" className="avoid-break">
          <SectionHeading title="Languages" isCompact={isCompact} sectionKey="languages" />
          <p className={`font-serif text-neutral-800 ${isCompact ? 'text-[10.5px]' : 'text-[11.5px]'} leading-snug`}>
            {(Array.isArray(activeLanguagesBlock.items) ? activeLanguagesBlock.items : [])
              .map((l) => {
                if (!l) return '';
                if (typeof l === 'string') return l.trim();
                const lang = safeStr(l.language).trim();
                const prof = safeStr(l.proficiency).trim();
                return lang ? `${lang}${prof ? ` (${prof})` : ''}` : '';
              })
              .filter(Boolean)
              .join(', ')}
          </p>
        </section>
      )}

      {/* ================= HOBBIES & INTERESTS ================= */}
      {activeHobbiesBlock && (
        <section data-block-id="hobbies" className="avoid-break">
          <SectionHeading title="Interests & Activities" isCompact={isCompact} sectionKey="hobbies" />
          <p className={`font-serif text-neutral-800 ${isCompact ? 'text-[10.5px]' : 'text-[11.5px]'} leading-snug`}>
            {(Array.isArray(activeHobbiesBlock.items) ? activeHobbiesBlock.items : [])
              .map((h) => safeStr(h).trim())
              .filter(Boolean)
              .join(' • ')}
          </p>
        </section>
      )}
    </div>
  );
}
