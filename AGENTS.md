# AGENTS.md

## Project Overview
ResumeForge is a statically-exported Next.js 14 resume builder with visual editor, 5 templates, AI features, and PDF/DOCX/JSON/YAML export. All logic runs client-side with localStorage persistence.

## Commands

```bash
npm run dev      # Start dev server
npm run build    # Static export to out/
npm run start    # Serve static export via npx serve
npm run lint     # Lint check
```

## Tech Stack
- Next.js 14 (App Router, TypeScript, static export)
- Tailwind CSS + lucide-react icons
- Zustand (state management + localStorage persist)
- jsPDF + html-to-image (PDF export)
- docx (DOCX export)
- pdfjs-dist (PDF text import)
- Groq API (AI features, user-provided free key)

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
│   │   ├── Accordion.tsx         # Collapsible sections
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Checkbox.tsx
│   │   ├── Input.tsx
│   │   ├── Label.tsx
│   │   ├── MonthYearPicker.tsx   # Month/year date selector
│   │   ├── Select.tsx
│   │   ├── TagInput.tsx          # Tag/chip input for skills
│   │   └── Textarea.tsx
│   ├── editor/                   # Editor form sections
│   │   ├── EditorShell.tsx       # Split-pane layout with accordion
│   │   ├── AIModal.tsx           # Groq API key modal
│   │   ├── ATSOptimizer.tsx      # ATS keyword analyzer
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
│   ├── ai/groq.ts               # Groq API wrapper (free tier)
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

### Editor Layout
- Left sidebar: sticky header (logo + template badge + ATS/AI/Reset buttons), pinned cards (TemplateSelector, StyleCustomizer, ExportActions), then accordion sections
- Accordion: Personal Info open by default, rest collapsed. Shows item count badges on array sections.
- Right pane: zoom toolbar + scaled A4 preview with paper shadow

### Adding a New Template
1. Create src/components/templates/NewTemplate.tsx
2. Accept `{ data: ResumeData }` prop
3. Add it to the template registry in ResumePreview.tsx
4. Add its ID to the TemplateId type in types/resume.ts
5. Add it to the templates array in TemplateSelector.tsx (with a mini SVG thumbnail)

### Export Strategy
- PDF: DOM node (native 794px A4 width) -> html-to-image to PNG (user-selectable pixel ratio 2x/3x/4x) -> jsPDF embeds as 210x297mm
- DOCX: Programmatic via docx library
- JSON/YAML: Serialize state object -> download as blob

### AI (Groq Free API)
- User provides their own free Groq API key via the AI modal (sparkles icon in header)
- API key stored in React state only — never in localStorage, sessionStorage, or committed
- Default model: Mixtral 8x7B (smarter, 32K context), fallback: Llama 3 8B (faster)
- User can remove the key at any time via the modal
- AI features: enhance bullet points, generate summary, suggest skills, parse resume text, ATS keyword optimization
- ATS Optimizer (target icon): analyzes resume for keyword gaps, provides 0-100 compatibility score, suggestions, and formatting tips. Supports optional job description comparison.

### Static Export Config
next.config.mjs uses output: 'export' with images.unoptimized: true
