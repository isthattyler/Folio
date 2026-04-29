# Folio

A static Next.js web application for building professional resumes with multiple templates, AI-powered content enhancement, and multi-format export.

## Features

- **5 Distinct Templates:** Modern, Classic, Minimal, Creative, Technical
- **Visual Editor:** Real-time preview with live form updates
- **Export:** PDF, DOCX, JSON, YAML
- **Import:** JSON, YAML, PDF text extraction
- **AI Features:** Bullet point enhancement, summary generation, skill suggestions, ATS optimization, cover letter generation, job description matching, resume health check (Groq free API)
- **Style Customization:** Accent color, font family (sans/serif/mono)
- **Dark Theme:** Sun/Moon toggle, persisted preference
- **Data Persistence:** sessionStorage (fresh data each session)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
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

To use AI features, provide your free Groq API key ([get one here](https://console.groq.com/keys)) via the sparkles icon in the editor header (stored in React state only — never persisted):

- **Enhance Bullet Points:** Improve job description wording per entry
- **Generate Summary:** Auto-write a professional summary from your experience
- **Suggest Skills:** Get relevant skills for a job title
- **ATS Optimizer:** Analyze keyword gaps and improve resume compatibility
- **Cover Letter Generator:** Generate tailored cover letters from job descriptions
- **Job Description Matcher:** Compare your resume against a job description
- **Resume Health Check:** Get a score and improvement suggestions for your resume

## Tech Stack

- **Framework:** Next.js 14 (App Router, TypeScript, static export)
- **Styling:** Tailwind CSS
- **State:** Zustand + sessionStorage
- **PDF Export:** html-to-image + jsPDF
- **PDF Import:** pdfjs-dist (dynamic import)
- **DOCX Export:** docx
- **Cover Letter PDF:** jsPDF text rendering
- **AI:** Groq API (llama-3.3-70b-versatile / llama-3.1-8b-instant)
- **Icons:** lucide-react
- **Theme:** CSS custom properties + data-theme attribute

## License

MIT
