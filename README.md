# ResumeForge

A static Next.js web application for building professional resumes with multiple templates, AI-powered content enhancement, and multi-format export.

## Features

- **5 Distinct Templates:** Modern, Classic, Minimal, Creative, Technical
- **Visual Editor:** Real-time preview with live form updates
- **Export:** PDF, DOCX, JSON, YAML
- **Import:** JSON, YAML, PDF text extraction
- **AI Features:** Bullet point enhancement, summary generation, skill suggestions, resume parsing (OpenAI API required)
- **Style Customization:** Accent color, font family (sans/serif/mono)
- **Data Persistence:** localStorage (no backend required)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Outputs to `out/` directory for static hosting (Netlify, Vercel, GitHub Pages).

## Usage

1. Open the **Editor** page
2. Select a template and customize colors/fonts
3. Fill in your personal info, experience, education, skills, projects, and certifications
4. Use **Export PDF/DOCX/JSON/YAML** to download your resume
5. Use **Import JSON/YAML** to load previously saved data
6. Use **Import PDF** to extract text from an existing resume

### AI Features

To use AI features, provide your OpenAI API key in the editor panel (stored in sessionStorage only — never persisted to disk):

- **Enhance Bullet Points:** Improve job description wording
- **Generate Summary:** Auto-write a professional summary from your experience
- **Suggest Skills:** Get relevant skills for a job title
- **Parse Resume:** Extract structured data from raw PDF text

## Tech Stack

- **Framework:** Next.js 14 (App Router, TypeScript)
- **Styling:** Tailwind CSS
- **State:** Zustand + localStorage
- **PDF Export:** html-to-image + jsPDF
- **PDF Import:** pdfjs-dist
- **DOCX Export:** docx
- **AI:** OpenAI API (gpt-4o-mini)

## License

MIT
