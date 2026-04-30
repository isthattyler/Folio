# Graph Report - .  (2026-04-30)

## Corpus Check
- Corpus is ~16,713 words - fits in a single context window. You may not need a graph.

## Summary
- 165 nodes · 152 edges · 13 communities detected
- Extraction: 89% EXTRACTED · 11% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_AI Features & UI Components|AI Features & UI Components]]
- [[_COMMUNITY_Groq AI Functions|Groq AI Functions]]
- [[_COMMUNITY_MonthYearPicker Component|MonthYearPicker Component]]
- [[_COMMUNITY_Data Import & Validation|Data Import & Validation]]
- [[_COMMUNITY_Editor Shell & Templates|Editor Shell & Templates]]
- [[_COMMUNITY_Dark Theme System|Dark Theme System]]
- [[_COMMUNITY_Skills Form Component|Skills Form Component]]
- [[_COMMUNITY_Data Export Utilities|Data Export Utilities]]
- [[_COMMUNITY_Cover Letter Generator|Cover Letter Generator]]
- [[_COMMUNITY_Format Utilities|Format Utilities]]
- [[_COMMUNITY_ATS Optimizer|ATS Optimizer]]
- [[_COMMUNITY_Resume Data Model|Resume Data Model]]
- [[_COMMUNITY_Export Strategy Config|Export Strategy Config]]

## God Nodes (most connected - your core abstractions)
1. `Folio` - 20 edges
2. `callGroq()` - 10 edges
3. `ResumePreview` - 7 edges
4. `TemplateSelector` - 5 edges
5. `AIDropdown` - 5 edges
6. `jsPDF` - 4 edges
7. `testApiKey()` - 3 edges
8. `enhanceBulletPoints()` - 3 edges
9. `generateSummary()` - 3 edges
10. `suggestSkills()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Folio` --references--> `MonthYearPicker`  [INFERRED]
  README.md → AGENTS.md
- `Folio` --references--> `Dark Theme System`  [EXTRACTED]
  README.md → AGENTS.md
- `ResumePreview` --references--> `ModernTemplate`  [INFERRED]
  AGENTS.md → README.md
- `ResumePreview` --references--> `ClassicTemplate`  [INFERRED]
  AGENTS.md → README.md
- `ResumePreview` --references--> `MinimalTemplate`  [INFERRED]
  AGENTS.md → README.md

## Hyperedges (group relationships)
- **Resume Template System** — readme_modern_template, readme_classic_template, readme_minimal_template, readme_creative_template, readme_technical_template, agents_resume_preview, agents_template_selector [EXTRACTED 1.00]
- **AI Feature Suite** — readme_at_optimizer, readme_cover_letter_gen, readme_job_matcher, readme_resume_health, readme_groq_api, agents_ai_dropdown, agents_ai_modal [EXTRACTED 1.00]
- **Document Export System** — agents_export_pdf_strategy, agents_export_docx_strategy, agents_export_json_yaml_strategy, agents_export_cover_letter_strategy, readme_jspdf, readme_html_to_image, readme_docx [EXTRACTED 1.00]
- **Data Flow Pipeline** — readme_zustand, readme_sessionstorage, agents_resume_data, agents_resume_preview [EXTRACTED 1.00]
- **Theme System** — agents_theme_provider, agents_theme_toggle, agents_dark_theme_system, agents_preview_theme_isolation [EXTRACTED 1.00]
- **Editor Layout Architecture** — agents_editor_shell, agents_resume_preview, agents_template_selector, agents_ai_dropdown, agents_ai_modal, agents_theme_toggle [EXTRACTED 1.00]

## Communities

### Community 0 - "AI Features & UI Components"
Cohesion: 0.11
Nodes (24): AIDropdown, AIModal, Dark Theme System, Cover Letter PDF Export Strategy, DOCX Export Strategy, PDF Export Strategy, MonthYearPicker, ThemeProvider (+16 more)

### Community 1 - "Groq AI Functions"
Cohesion: 0.13
Nodes (15): callGroq(), checkResumeHealth(), enhanceBulletPoints(), generateCoverLetter(), generateSummary(), matchJobDescription(), optimizeForATS(), structureResumeText() (+7 more)

### Community 2 - "MonthYearPicker Component"
Cohesion: 0.2
Nodes (2): handleYearKeyDown(), handleYearSubmit()

### Community 3 - "Data Import & Validation"
Cohesion: 0.29
Nodes (5): importJSON(), importYAML(), parseYamlValue(), validateResumeData(), yamlToJson()

### Community 4 - "Editor Shell & Templates"
Cohesion: 0.33
Nodes (9): EditorShell, Preview Theme Isolation, ResumePreview, TemplateSelector, ClassicTemplate, CreativeTemplate, MinimalTemplate, ModernTemplate (+1 more)

### Community 6 - "Dark Theme System"
Cohesion: 0.33
Nodes (2): useTheme(), ThemeToggle()

### Community 7 - "Skills Form Component"
Cohesion: 0.4
Nodes (1): handleSuggest()

### Community 8 - "Data Export Utilities"
Cohesion: 0.7
Nodes (4): downloadBlob(), exportJSON(), exportYAML(), jsonToYaml()

### Community 9 - "Cover Letter Generator"
Cohesion: 0.5
Nodes (1): handleGenerate()

### Community 10 - "Format Utilities"
Cohesion: 0.67
Nodes (2): formatDate(), formatDateRange()

### Community 12 - "ATS Optimizer"
Cohesion: 0.67
Nodes (1): handleAnalyze()

### Community 47 - "Resume Data Model"
Cohesion: 1.0
Nodes (1): ResumeData

### Community 48 - "Export Strategy Config"
Cohesion: 1.0
Nodes (1): JSON/YAML Export Strategy

## Knowledge Gaps
- **13 isolated node(s):** `Next.js 14`, `Tailwind CSS`, `sessionStorage`, `pdfjs-dist`, `lucide-react` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `MonthYearPicker Component`** (11 nodes): `MonthYearPicker.tsx`, `formatDisplay()`, `handleClear()`, `handleClick()`, `handleEscape()`, `handleMonth()`, `handleYearClick()`, `handleYearKeyDown()`, `handleYearNext()`, `handleYearPrev()`, `handleYearSubmit()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Dark Theme System`** (6 nodes): `ThemeToggle.tsx`, `ThemeProvider.tsx`, `getInitialTheme()`, `ThemeProvider()`, `useTheme()`, `ThemeToggle()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Skills Form Component`** (5 nodes): `addAll()`, `addSkill()`, `dismissSuggestion()`, `handleSuggest()`, `SkillsForm.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Cover Letter Generator`** (4 nodes): `handleCopy()`, `handleDownloadPDF()`, `handleGenerate()`, `CoverLetterGenerator.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Format Utilities`** (4 nodes): `cn()`, `formatDate()`, `formatDateRange()`, `utils.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `ATS Optimizer`** (3 nodes): `handleAddMissingKeyword()`, `handleAnalyze()`, `ATSOptimizer.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Resume Data Model`** (1 nodes): `ResumeData`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Export Strategy Config`** (1 nodes): `JSON/YAML Export Strategy`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Folio` connect `AI Features & UI Components` to `Editor Shell & Templates`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Why does `suggestSkills()` connect `Groq AI Functions` to `Skills Form Component`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `ResumePreview` (e.g. with `EditorShell` and `ModernTemplate`) actually correct?**
  _`ResumePreview` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Next.js 14`, `Tailwind CSS`, `sessionStorage` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AI Features & UI Components` be split into smaller, more focused modules?**
  _Cohesion score 0.11 - nodes in this community are weakly interconnected._
- **Should `Groq AI Functions` be split into smaller, more focused modules?**
  _Cohesion score 0.13 - nodes in this community are weakly interconnected._