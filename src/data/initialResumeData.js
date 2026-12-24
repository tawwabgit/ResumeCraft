/**
 * Centralized Resume Data Model for ResumeCraft.
 * Adheres to AGENTS.md rules:
 * - Single centralized resume data object
 * - Covers all 14 sections (including social links)
 * - Persisted in localStorage
 * - Meaningful, realistic sample profile for Jordan Sample (CS Student / Software Developer)
 * - Uses clearly marked sample/demo values without fake personal claims
 */

export const INITIAL_RESUME_DATA = {
  selectedTemplate: 'modern',
  template: 'modern',
  pageMode: 'auto', // 'auto' | 'one_page' | 'multi_page'
  personalInfo: {
    fullName: 'Jordan Sample',
    jobTitle: 'Computer Science Student / Software Developer',
    photoUrl: '',
    email: 'jordan.sample@example.com',
    phone: '+91 XXXXX XXXXX',
    location: 'Maharashtra, India (Demo)',
    linkedin: 'https://linkedin.com/in/jordan-sample-demo',
    github: 'https://github.com/jordan-sample-demo',
    portfolio: 'https://jordansample.example',
  },
  professionalSummary:
    'Dedicated Computer Science student and aspiring software developer with solid foundations in Python, JavaScript, React, and SQL database systems. Experienced in building full-stack web applications, machine learning prediction models, and embedded IoT hardware prototypes through hands-on academic projects. Passionate about clean code, effective problem solving, and collaborating in team environments to develop reliable, user-focused software solutions.',
  education: [
    {
      id: 'edu-1',
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'Department of Computer Science & Engineering (Sample Technical University)',
      location: 'Maharashtra, India',
      startYear: '2021',
      endYear: '2025',
      grade: '8.6 CGPA',
    },
    {
      id: 'edu-2',
      degree: 'Higher Secondary Certificate (HSC) — Science & Mathematics',
      institution: 'State Board of Secondary & Higher Secondary Education (Demo College)',
      location: 'Maharashtra, India',
      startYear: '2019',
      endYear: '2021',
      grade: '88.4%',
    },
  ],
  technicalSkills: [
    'Languages: Python',
    'Languages: Java',
    'Languages: JavaScript',
    'Languages: TypeScript',
    'Languages: SQL',
    'Frontend: React',
    'Frontend: HTML',
    'Frontend: CSS',
    'Frontend: Tailwind CSS',
    'Backend: FastAPI',
    'Backend: Node.js',
    'Backend: REST APIs',
    'Databases: PostgreSQL',
    'Databases: MongoDB',
    'AI/ML: Machine Learning',
    'AI/ML: Computer Vision',
    'AI/ML: PyTorch',
    'Tools: Git',
    'Tools: GitHub',
  ],
  softSkills: [
    'Problem Solving',
    'Analytical Thinking',
    'Team Collaboration',
    'Effective Communication',
    'Time Management',
    'Adaptability',
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'ResumeCraft — Interactive Resume Builder',
      description:
        'Engineered a responsive single-page resume builder featuring live real-time preview, multi-template switching (Minimal, Modern, Professional, Creative), client-side PDF export, and persistent localStorage state management without external server dependencies.',
      technologies: 'React, JavaScript, Tailwind CSS, LocalStorage, HTML5/CSS3',
      projectDateMonth: 'September',
      projectDateYear: '2026',
      month: 'September',
      year: '2026',
    },
    {
      id: 'proj-2',
      name: 'Student Management System',
      description:
        'Architected a full-stack academic administration system enabling secure student registration, course enrollment tracking, attendance logging, and automated GPA calculation with parameterized SQL queries preventing injection vulnerabilities.',
      technologies: 'Python, SQL, PostgreSQL, HTML, CSS, REST APIs',
      projectDateMonth: 'May',
      projectDateYear: '2026',
      month: 'May',
      year: '2026',
    },
    {
      id: 'proj-3',
      name: 'Machine Learning Prediction System',
      description:
        'Developed an end-to-end supervised machine learning pipeline to preprocess raw multi-dimensional datasets, perform exploratory feature correlation analysis, train classification and regression models, and evaluate performance using cross-validation metrics.',
      technologies: 'Python, Scikit-learn, Pandas, NumPy, Matplotlib',
      projectDateMonth: 'January',
      projectDateYear: '2026',
      month: 'January',
      year: '2026',
    },
    {
      id: 'proj-4',
      name: 'Motion Sensing Solar LED System',
      description:
        'Designed and prototyped an energy-conscious smart lighting system combining PIR infrared motion sensors, solar photovoltaic charging circuits, and a microcontroller to automatically adjust LED illumination based on ambient daylight and human motion.',
      technologies: 'Embedded C, Microcontroller / Arduino, PIR Sensors, Solar Circuitry',
      projectDateMonth: 'November',
      projectDateYear: '2025',
      month: 'November',
      year: '2025',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'Software Innovation Labs (Sample Organization / Demo Internship)',
      role: 'Software Development Intern (Sample Internship)',
      location: 'Maharashtra, India (Remote)',
      startDate: 'Jun 2024',
      endDate: 'Aug 2024',
      description:
        'Assisted in front-end feature development and component optimization using React and JavaScript. Collaborated with senior engineers using Git version control, conducted code reviews, and created automated validation scripts for user input forms.',
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'Python for Data Science & Software Development (Sample Certification)',
      issuer: 'Online Technical Learning Platform (Demo)',
      date: '2023',
      link: 'https://example.com/certificates/sample-python-demo',
    },
    {
      id: 'cert-2',
      name: 'Foundations of Machine Learning & Data Analysis (Sample Certification)',
      issuer: 'Technical Education Academy (Demo)',
      date: '2024',
      link: 'https://example.com/certificates/sample-ml-demo',
    },
  ],
  achievements: [
    {
      id: 'ach-1',
      title: 'College Technical Hackathon Finalist (Sample Academic Event)',
      description:
        'Collaborated in a team of four to design and deliver a functional prototype for smart campus energy monitoring within a 24-hour sprint.',
    },
    {
      id: 'ach-2',
      title: 'Academic Merit List (Sample Semester Recognition)',
      description:
        'Recognized on the department academic merit list for maintaining consistent academic performance across engineering semesters.',
    },
  ],
  languages: [
    { id: 'lang-1', language: 'English', proficiency: 'Professional Working' },
    { id: 'lang-2', language: 'Hindi', proficiency: 'Native / Bilingual' },
    { id: 'lang-3', language: 'Marathi', proficiency: 'Conversational' },
  ],
  hobbies: [
    'Open Source Software',
    'Algorithmic Problem Solving',
    'Technical Article Reading',
    'Hardware Prototyping',
    'Chess',
  ],
};
