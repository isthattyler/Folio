# AGENTS.md

## Project Overview
ResumeForge is a statically-exported Next.js 14 resume builder with visual editor, 5 templates, AI features, and PDF/DOCX/JSON/YAML export. All logic runs client-side with localStorage persistence.

## Commands

```bash
npm run dev      # Start dev server
npm run build    # Static export to out/
npm run start    # Serve built output
npm run lint     # Lint check
```

## Tech Stack
- Next.js 14 (App Router, TypeScript, static export)
- Tailwind CSS
- Zustand (state management + localStorage persist)
- jsPDF + html-to-image (PDF export)
- docx (DOCX export)
- pdfjs-dist (PDF text import)
- OpenAI API (AI features, user-provided key)

## Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Root layout (fonts, globals)
│   ├── editor/page.tsx           # Editor (split-pane)
│   └── preview/page.tsx          # Full-screen preview
├── components/
│   ├── ui/                       # Reusable UI primitives
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Textarea.tsx
│   │   ├── Select.tsx
│   │   ├── Label.tsx
│   │   ├── Card.tsx
│   │   └── Checkbox.tsx
│   ├── editor/                   # Editor form sections
│   │   ├── EditorShell.tsx       # Split-pane layout wrapper
│   │   ├── PersonalInfoForm.tsx
│   │   ├── SummaryForm.tsx
│   │   ├── ExperienceForm.tsx
│   │   ├── EducationForm.tsx
│   │   ├── SkillsForm.tsx
│   │   ├── ProjectsForm.tsx
│   │   ├── CertificationsForm.tsx
│   │   ├── TemplateSelector.tsx
│   │   ├── StyleCustomizer.tsx
│   │   └── ExportActions.tsx
│   ├── templates/                # 5 resume templates
│   │   ├── ModernTemplate.tsx
│   │   ├── ClassicTemplate.tsx
│   │   ├── MinimalTemplate.tsx
│   │   ├── CreativeTemplate.tsx
│   │   └── TechnicalTemplate.tsx
│   ├── preview/
│   │   └── ResumePreview.tsx     # Template router
│   └── layout/
│       └── Navbar.tsx
├── lib/
│   ├── store/resumeStore.ts      # Zustand store
│   ├── export/dataExport.ts      # JSON/YAML export
│   ├── import/dataImport.ts      # JSON/YAML import + validation
│   ├── import/pdfImport.ts       # PDF text extraction
│   ├── ai/openai.ts             # OpenAI API wrapper
│   └── utils.ts                  # Formatting utilities
└── types/
    └── resume.ts                 # TypeScript data model
```

## Key Patterns

### Data Flow
1. User edits form -> Zustand store updates via actions
2. Store is persisted to localStorage automatically via Zustand middleware
3. ResumePreview reads from store and renders selected template
4. Export functions read current store state and generate files

### Adding a New Template
1. Create src/components/templates/NewTemplate.tsx
2. Accept `{ data: ResumeData }` prop
3. Add it to the template registry in ResumePreview.tsx
4. Add its ID to the TemplateId type in types/resume.ts
5. Add it to the templates array in TemplateSelector.tsx

### Export Strategy
- PDF: DOM node -> html-to-image to PNG (3x pixel ratio) -> jsPDF embeds as A4 image
- DOCX: Programmatic via docx library
- JSON/YAML: Serialize state object -> download as blob

### AI Security
- OpenAI API key stored in sessionStorage only (cleared on tab close)
- Never stored in localStorage or committed to code
- All AI calls via fetch directly from browser to OpenAI
- User must provide their own API key

### Static Export Config
next.config.mjs uses output: 'export' with images.unoptimized: true
