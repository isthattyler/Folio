# Graph Report - .  (2026-04-30)

## Corpus Check
- Corpus is ~17,097 words - fits in a single context window. You may not need a graph.

## Summary
- 231 nodes · 225 edges · 25 communities detected
- Extraction: 79% EXTRACTED · 21% INFERRED · 0% AMBIGUOUS · INFERRED: 47 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Core Platform & Tech Stack|Core Platform & Tech Stack]]
- [[_COMMUNITY_Groq AI Backend Functions|Groq AI Backend Functions]]
- [[_COMMUNITY_AI Feature UI Components|AI Feature UI Components]]
- [[_COMMUNITY_Editor & Templates|Editor & Templates]]
- [[_COMMUNITY_MonthYearPicker Component|MonthYearPicker Component]]
- [[_COMMUNITY_Data Import & Validation|Data Import & Validation]]
- [[_COMMUNITY_Dark Theme System|Dark Theme System]]
- [[_COMMUNITY_Skills Form Component|Skills Form Component]]
- [[_COMMUNITY_Data Export Utilities|Data Export Utilities]]
- [[_COMMUNITY_Format Utilities|Format Utilities]]
- [[_COMMUNITY_Community 28|Community 28]]
- [[_COMMUNITY_Community 29|Community 29]]
- [[_COMMUNITY_Community 30|Community 30]]
- [[_COMMUNITY_Community 51|Community 51]]
- [[_COMMUNITY_Community 52|Community 52]]
- [[_COMMUNITY_Community 53|Community 53]]
- [[_COMMUNITY_Community 54|Community 54]]
- [[_COMMUNITY_Community 55|Community 55]]
- [[_COMMUNITY_Community 56|Community 56]]
- [[_COMMUNITY_Community 57|Community 57]]
- [[_COMMUNITY_Community 58|Community 58]]
- [[_COMMUNITY_Community 59|Community 59]]
- [[_COMMUNITY_Community 60|Community 60]]
- [[_COMMUNITY_Community 61|Community 61]]
- [[_COMMUNITY_Community 62|Community 62]]

## God Nodes (most connected - your core abstractions)
1. `Folio` - 19 edges
2. `Folio` - 14 edges
3. `ResumeData` - 13 edges
4. `Groq API` - 11 edges
5. `Groq API` - 11 edges
6. `callGroq()` - 10 edges
7. `Accordion` - 7 edges
8. `ResumePreview` - 6 edges
9. `TemplateSelector` - 6 edges
10. `Next.js 14` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Next.js 14` --conceptually_related_to--> `Next.js 14`  [EXTRACTED]
  README.md → AGENTS.md
- `handleSuggest()` --calls--> `suggestSkills()`  [INFERRED]
  src/components/editor/SkillsForm.tsx → src/lib/ai/groq.ts
- `Folio` --conceptually_related_to--> `Folio`  [EXTRACTED]
  README.md → AGENTS.md
- `Tailwind CSS` --conceptually_related_to--> `Tailwind CSS`  [EXTRACTED]
  README.md → AGENTS.md
- `Zustand` --conceptually_related_to--> `Zustand`  [EXTRACTED]
  README.md → AGENTS.md

## Hyperedges (group relationships)
- **Resume Templates** — readme_modern_template, readme_classic_template, readme_minimal_template, readme_creative_template, readme_technical_template [EXTRACTED 1.00]
- **AI Features** — readme_bullet_enhancement, readme_summary_generation, readme_skill_suggestions, readme_ats_optimizer, readme_cover_letter, readme_jd_matcher, readme_health_check [EXTRACTED 1.00]
- **Export Formats** — readme_pdf_export, readme_docx_export, readme_json_export, readme_yaml_export [EXTRACTED 1.00]
- **Import Formats** — readme_pdf_import, readme_json_import, readme_yaml_import [EXTRACTED 1.00]
- **Tech Stack** — readme_nextjs14, readme_tailwind, readme_zustand, readme_groq_api, readme_jspdf, readme_html_to_image, readme_docx, readme_pdfjs_dist, readme_lucide_react [EXTRACTED 1.00]
- **Groq AI Models** — readme_llama_3_3, readme_llama_3_1 [EXTRACTED 1.00]
- **Resume Template Components** — agents_modern_template, agents_classic_template, agents_minimal_template, agents_creative_template, agents_technical_template [EXTRACTED 1.00]
- **AI Feature Components** — agents_ats_optimizer, agents_cover_letter_gen, agents_jd_matcher, agents_health_check [EXTRACTED 1.00]
- **Editor Form Components** — agents_personal_info, agents_summary_form, agents_experience_form, agents_education_form, agents_skills_form, agents_projects_form, agents_certifications_form [EXTRACTED 1.00]
- **UI Primitive Components** — agents_accordion, agents_button, agents_card, agents_checkbox, agents_input, agents_label, agents_month_year_picker, agents_select, agents_tag_input, agents_textarea, agents_theme_toggle [EXTRACTED 1.00]
- **Export/Import Modules** — agents_data_export, agents_data_import, agents_pdf_import [EXTRACTED 1.00]
- **Core Libraries** — agents_resume_store, agents_groq_wrapper, agents_themeprovider [EXTRACTED 1.00]

## Communities

### Community 0 - "Core Platform & Tech Stack"
Cohesion: 0.07
Nodes (40): App Router, createJSONStorage, data-theme attribute, docx, Folio, html-to-image, jsPDF, localStorage (+32 more)

### Community 1 - "Groq AI Backend Functions"
Cohesion: 0.1
Nodes (16): callGroq(), checkResumeHealth(), enhanceBulletPoints(), generateCoverLetter(), generateSummary(), matchJobDescription(), optimizeForATS(), structureResumeText() (+8 more)

### Community 2 - "AI Feature UI Components"
Cohesion: 0.13
Nodes (20): AIDropdown, AIModal, ATSOptimizer, CoverLetterGenerator, Groq API, ResumeHealthCheck, JobDescriptionMatcher, llama-3.1-8b-instant (+12 more)

### Community 3 - "Editor & Templates"
Cohesion: 0.17
Nodes (20): Accordion, CertificationsForm, ClassicTemplate, CreativeTemplate, EditorShell, EducationForm, ExperienceForm, MinimalTemplate (+12 more)

### Community 4 - "MonthYearPicker Component"
Cohesion: 0.2
Nodes (2): handleYearKeyDown(), handleYearSubmit()

### Community 5 - "Data Import & Validation"
Cohesion: 0.29
Nodes (5): importJSON(), importYAML(), parseYamlValue(), validateResumeData(), yamlToJson()

### Community 7 - "Dark Theme System"
Cohesion: 0.33
Nodes (2): useTheme(), ThemeToggle()

### Community 8 - "Skills Form Component"
Cohesion: 0.4
Nodes (1): handleSuggest()

### Community 9 - "Data Export Utilities"
Cohesion: 0.7
Nodes (4): downloadBlob(), exportJSON(), exportYAML(), jsonToYaml()

### Community 10 - "Format Utilities"
Cohesion: 0.67
Nodes (2): formatDate(), formatDateRange()

### Community 28 - "Community 28"
Cohesion: 1.0
Nodes (2): YAML Export, YAML Import

### Community 29 - "Community 29"
Cohesion: 1.0
Nodes (2): JSON Export, JSON Import

### Community 30 - "Community 30"
Cohesion: 1.0
Nodes (2): CSS Custom Properties, StyleCustomizer

### Community 51 - "Community 51"
Cohesion: 1.0
Nodes (1): ExportActions

### Community 52 - "Community 52"
Cohesion: 1.0
Nodes (1): dataExport

### Community 53 - "Community 53"
Cohesion: 1.0
Nodes (1): dataImport

### Community 54 - "Community 54"
Cohesion: 1.0
Nodes (1): groq.ts

### Community 55 - "Community 55"
Cohesion: 1.0
Nodes (1): Button

### Community 56 - "Community 56"
Cohesion: 1.0
Nodes (1): Card

### Community 57 - "Community 57"
Cohesion: 1.0
Nodes (1): Checkbox

### Community 58 - "Community 58"
Cohesion: 1.0
Nodes (1): Input

### Community 59 - "Community 59"
Cohesion: 1.0
Nodes (1): Label

### Community 60 - "Community 60"
Cohesion: 1.0
Nodes (1): Select

### Community 61 - "Community 61"
Cohesion: 1.0
Nodes (1): TagInput

### Community 62 - "Community 62"
Cohesion: 1.0
Nodes (1): Textarea

## Ambiguous Edges - Review These
- `PersonalInfoForm` → `MonthYearPicker`  [AMBIGUOUS]
  AGENTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **45 isolated node(s):** `sessionStorage`, `Modern Template`, `Classic Template`, `Minimal Template`, `Creative Template` (+40 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `MonthYearPicker Component`** (11 nodes): `MonthYearPicker.tsx`, `formatDisplay()`, `handleClear()`, `handleClick()`, `handleEscape()`, `handleMonth()`, `handleYearClick()`, `handleYearKeyDown()`, `handleYearNext()`, `handleYearPrev()`, `handleYearSubmit()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Dark Theme System`** (6 nodes): `ThemeToggle.tsx`, `ThemeProvider.tsx`, `getInitialTheme()`, `ThemeProvider()`, `useTheme()`, `ThemeToggle()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Skills Form Component`** (5 nodes): `addAll()`, `addSkill()`, `dismissSuggestion()`, `handleSuggest()`, `SkillsForm.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Format Utilities`** (4 nodes): `cn()`, `formatDate()`, `formatDateRange()`, `utils.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 28`** (2 nodes): `YAML Export`, `YAML Import`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 29`** (2 nodes): `JSON Export`, `JSON Import`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 30`** (2 nodes): `CSS Custom Properties`, `StyleCustomizer`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 51`** (1 nodes): `ExportActions`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 52`** (1 nodes): `dataExport`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 53`** (1 nodes): `dataImport`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 54`** (1 nodes): `groq.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 55`** (1 nodes): `Button`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 56`** (1 nodes): `Card`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 57`** (1 nodes): `Checkbox`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 58`** (1 nodes): `Input`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 59`** (1 nodes): `Label`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 60`** (1 nodes): `Select`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 61`** (1 nodes): `TagInput`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 62`** (1 nodes): `Textarea`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `PersonalInfoForm` and `MonthYearPicker`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `Folio` connect `Core Platform & Tech Stack` to `AI Feature UI Components`, `Editor & Templates`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Why does `Groq API` connect `AI Feature UI Components` to `Core Platform & Tech Stack`, `Editor & Templates`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Why does `Folio` connect `Core Platform & Tech Stack` to `AI Feature UI Components`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Are the 12 inferred relationships involving `ResumeData` (e.g. with `ClassicTemplate` and `MinimalTemplate`) actually correct?**
  _`ResumeData` has 12 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `Groq API` (e.g. with `SummaryForm` and `ExperienceForm`) actually correct?**
  _`Groq API` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `sessionStorage`, `Modern Template`, `Classic Template` to the rest of the system?**
  _45 weakly-connected nodes found - possible documentation gaps or missing edges._