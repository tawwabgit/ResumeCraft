# AGENTS.md

PROJECT:
ResumeCraft — a simple, modern, creative Resume Builder.

MAIN PURPOSE:
The user enters their resume information, sees a live preview, and downloads the completed resume as a PDF.

CORE FLOW:
User Information → Live Preview → Download PDF

RESUME SECTIONS:

* Personal Information
* Professional Summary
* Education
* Technical Skills
* Soft Skills
* Projects
* Experience / Internship
* Certifications
* Achievements
* Languages
* Hobbies
* LinkedIn
* GitHub
* Portfolio

TEMPLATE:
The application uses a single, carefully crafted final template: Modern.
* Clean, professional, recruiter-approved layout
* Modern typography and clear section hierarchy
* A4 print-ready standards
* Excellent handling of short and long content
* No template switching step or selector required

IMPORTANT:
This project does NOT need:

* Resume scoring
* ATS scoring
* Job matching
* Job recommendations
* AI job recommendations
* Unnecessary AI features

The focus is on creating a simple and polished Resume Builder.

TECHNOLOGY:
Use:

* React
* Vite
* JavaScript
* Tailwind CSS

Use a component-based architecture.

DATA:
Use one centralized resume data object.
Do not scatter resume information across unrelated states.

Persist resume information using localStorage.

DESIGN:
The application should feel:

* Modern
* Clean
* Professional
* Creative
* Easy to use
* Responsive

Avoid excessive animations, excessive gradients, and unnecessary visual effects.

DEVELOPMENT RULES:

1. Read AGENTS.md before every task.
2. Do not rebuild working features unnecessarily.
3. Do not change the architecture without a good reason.
4. Do not add features that were not requested.
5. Reuse components whenever possible.
6. Keep the code clean and understandable.
7. Keep the application responsive.
8. Preserve existing functionality when adding new features.
9. Test changes before declaring a task complete.
10. Fix console errors and build errors.
11. Do not repeatedly re-plan the entire project.
12. Only update AGENTS.md when an important project-level decision changes.

PROJECT DEVELOPMENT ORDER:

1. Project foundation
2. Landing page
3. Resume builder form
4. Live resume preview
5. Resume templates
6. PDF export
7. Final UI/UX polish
