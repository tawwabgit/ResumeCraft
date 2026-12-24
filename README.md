# ResumeCraft

A simple, modern resume builder. Fill in your details, watch the resume update as you type, and
download it as an A4 PDF.

It runs entirely in the browser. There is no account or backend, and your resume is saved on your own
device.

## Features

- **Live preview** that updates as you type, with zoom and a choice of split, form-only or preview-only view
- **PDF download** in A4 size with selectable text and clickable links, named after you (for example
  `Your_Name_Resume.pdf`)
- **Page fitting**: choose Auto Fit, Multiple Pages, or Fit to 1 Page, which shrinks the text down to a
  readable minimum and warns you if the resume is still too long
- **Skill grouping** into categories such as Languages, Frontend, Backend, Databases and Tools
- **Automatic saving** to the browser's local storage, with a backup copy
- **Sample data** to see a finished resume straight away, and a clear button to start from blank

### Resume sections

Personal information and links, professional summary, education, technical and soft skills, projects,
experience, certifications, achievements, languages and hobbies.

## Tech stack

- [React 18](https://react.dev/) and [Vite 5](https://vite.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [jsPDF](https://github.com/parallax/jsPDF) for PDF export, with the
  [Gelasio](https://fonts.google.com/specimen/Gelasio) font
- [Lucide](https://lucide.dev/) icons

## Getting started

You need [Node.js](https://nodejs.org/) 18 or 20+.

```bash
git clone https://github.com/tawwabgit/ResumeCraft.git
cd ResumeCraft
npm install
npm run dev
```

Then open <http://localhost:5173>.

| Command | What it does |
| :-- | :-- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```
src/
├── components/
│   ├── builder/     # Resume form and its sections
│   ├── common/      # Navbar, footer, modal and notifications
│   ├── landing/     # Landing page sections
│   └── preview/     # Live preview and page-fit controls
├── data/            # Sample resume data
├── templates/       # Resume template
├── utils/           # PDF export, page fitting, skills and saved data
├── App.jsx
└── main.jsx
```

## Your data

Your resume is stored only in this browser's local storage. Clearing your browser data removes it, and
it does not sync to other devices, so download a PDF of anything you want to keep.

## Author

**Tawwab Naitey** ([@tawwabgit](https://github.com/tawwabgit))
