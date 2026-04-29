# AGENTS.md

## Project Overview
Folio is a statically-exported Next.js 14 resume builder with visual editor, 5 templates, AI features, and PDF/DOCX/JSON/YAML export. All logic runs client-side with sessionStorage persistence (fresh data each session).

## Commands

```bash
npm run dev      # Start dev server
npm run build    # Static export to out/
npm run start    # Serve static export via npx serve out/ -s
npm run lint     # Lint check
```

## Tech Stack
- Next.js 14 (App Router, TypeScript, static export)
- Tailwind CSS + lucide-react icons
- Zustand (state management + sessionStorage persist via createJSONStorage)
- jsPDF + html-to-image (PDF export)
- docx (DOCX export)
- pdfjs-dist (PDF text import, dynamically imported to avoid SSR issues)
- Groq API (AI features, user-provided free key)
- Dark theme via ThemeProvider + data-theme attribute (default dark, persisted in localStorage)

## Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Root layout (fonts, globals, ThemeProvider)
│   └── globals.css               # CSS variables for light/dark themes
├── components/
│   ├── ui/                       # Reusable UI primitives
│   │   ├── Accordion.tsx         # Collapsible sections
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Checkbox.tsx
│   │   ├── Input.tsx
│   │   ├── Label.tsx
│   │   ├── MonthYearPicker.tsx   # Compact trigger + popover with typeable year
│   │   ├── Select.tsx
│   │   ├── TagInput.tsx          # Tag/chip input for skills
│   │   ├── Textarea.tsx
│   │   └── ThemeToggle.tsx       # Sun/Moon toggle button
│   ├── editor/                   # Editor form sections
│   │   ├── EditorShell.tsx       # Split-pane layout with accordion
│   │   ├── AIModal.tsx           # Groq API key modal
│   │   ├── AIDropdown.tsx        # Dropdown for all AI features (2x2 grid)
│   │   ├── ATSOptimizer.tsx      # ATS keyword analyzer
│   │   ├── CoverLetterGenerator.tsx  # Cover letter AI generator
│   │   ├── JobDescriptionMatcher.tsx # JD vs resume match analysis
│   │   ├── ResumeHealthCheck.tsx # General resume health score
│   │   ├── PersonalInfoForm.tsx
│   │   ├── SummaryForm.tsx       # Inline AI generate/regenerate button
│   │   ├── ExperienceForm.tsx    # Inline AI enhance button per entry
│   │   ├── EducationForm.tsx
│   │   ├── SkillsForm.tsx        # AI skill suggester block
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
│       └── Navbar.tsx            # Nav with ThemeToggle
├── lib/
│   ├── store/resumeStore.ts      # Zustand store (sessionStorage persist)
│   ├── export/dataExport.ts      # JSON/YAML export
│   ├── import/dataImport.ts      # JSON/YAML import + validation
│   ├── import/pdfImport.ts       # PDF text extraction (dynamic import)
│   ├── ai/groq.ts               # Groq API wrapper (free tier)
│   ├── theme/ThemeProvider.tsx   # Dark/light theme context + with localStorage
│   └── utils.ts                  # Formatting utilities
└── types/
    └── resume.ts                 # TypeScript data model
```

## Key Patterns

### Data Flow
1. User edits form -> Zustand store updates via actions
2. Store is persisted to sessionStorage via Zustand middleware (cleared per session)
3. ResumePreview reads from store and renders selected template
4. Export functions read current store state and generate files

### Editor Layout
- Left sidebar: sticky header (logo + template badge + AI dropdown + ThemeToggle + Reset), pinned cards (TemplateSelector, StyleCustomizer, ExportActions), then accordion sections
- Accordion: Personal Info open by default, rest collapsed. Shows item count badges on array sections.
- Right pane: zoom toolbar + scaled A4 preview with paper shadow
- Preview wrapper uses data-theme="light" + text-[--foreground] to force light colors regardless of global theme (white paper stays printable)

### Preview Theme Isolation
The resume preview must always render in light/printable colors. This is enforced by:
- `data-theme="light"` attribute on the preview container, activating light CSS variables for descendants
- `text-[--foreground]` class on the preview wrapper so inherited text color is black
- A subtle `border-gray-200` on the paper wrapper so white-on-white edges are visible in dark UI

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
- Cover Letter PDF: jsPDF text rendering (Helvetica, 25mm margins) — no rasterization

### AI (Groq Free API)
- User provides their own free Groq API key via the AI modal (sparkles icon in AI dropdown header)
- API key stored in React state only — never in localStorage, sessionStorage, or committed
- Default model: llama-3.3-70b-versatile (smarter, 70B), fallback: llama-3.1-8b-instant (faster)
- User can remove the key at any time via the AI modal
- AI features: enhance bullet points (inline per entry), generate summary (inline), suggest skills, ATS optimization, cover letter generation, job description matching, resume health check
- All AI features are accessed via the AI dropdown (2x2 grid) in the editor header
- ATS Optimizer: analyzes resume for keyword gaps, provides 0-100 compatibility score, suggestions, and formatting tips. Supports optional job description comparison.
- CoverLetterGenerator: generates cover letters from job description and resume data, supports formal/enthusiastic/concise tones, copy to clipboard or download as PDF
- JobDescriptionMatcher: compares resume against a job description with match score, matching/missing skills, and suggestions
- ResumeHealthCheck: analyzes resume structure and content quality with score, strengths, and improvement areas
- Inline AI (SummaryForm, ExperienceForm, SkillsForm): AI buttons inside form sections that modify specific fields without opening a modal

### Dark Theme
- Defaults to dark mode on first visit
- Theme is persisted in localStorage under `resumeforge-theme` key
- ThemeProvider React context reads/writes the theme; ThemeToggle button shows Sun (light) or Moon (dark)
- Anti-flash inline script in layout.tsx sets data-theme on <html> before hydration to prevent white flash
- Switching themes updates `data-theme` attribute on `<html>`, which triggers CSS variable swap

### MonthYearPicker
- Compact trigger button showing formatted date (e.g., "Mar 2024") or "Select"
- Click opens a popover drop-down
- Year row: ◀ ▶ nudge buttons; click the year number to switch to editable text input — type any valid year and press Enter
- Month grid: 3x4 buttons (Jan–Dec), click to select and close
- Clear button appears when a value is set
- Click outside or press Escape to close
- Stored format: YYYY-MM

### Static Export Config
next.config.mjs uses output: 'export' with images.unoptimized: true. The `npm run start` command uses `npx serve out/ -s` for SPA-compatible static serving.
