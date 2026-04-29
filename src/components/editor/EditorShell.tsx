"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Sparkles, RotateCcw, Target, User, FileText, Briefcase, GraduationCap, Wrench, Folder, Award, ZoomIn, ZoomOut, FileText as FileTextIcon, Briefcase as BriefcaseIcon, Heart } from "lucide-react";
import { PersonalInfoForm } from "./PersonalInfoForm";
import { SummaryForm } from "./SummaryForm";
import { ExperienceForm } from "./ExperienceForm";
import { EducationForm } from "./EducationForm";
import { SkillsForm } from "./SkillsForm";
import { ProjectsForm } from "./ProjectsForm";
import { CertificationsForm } from "./CertificationsForm";
import { TemplateSelector } from "./TemplateSelector";
import { StyleCustomizer } from "./StyleCustomizer";
import { ExportActions } from "./ExportActions";
import { AIModal } from "./AIModal";
import { ATSOptimizer } from "./ATSOptimizer";
import { CoverLetterGenerator } from "./CoverLetterGenerator";
import { JobDescriptionMatcher } from "./JobDescriptionMatcher";
import { ResumeHealthCheck } from "./ResumeHealthCheck";
import { AIDropdown } from "./AIDropdown";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/Accordion";
import { ResumePreview } from "@/components/preview/ResumePreview";
import { useResumeStore } from "@/lib/store/resumeStore";

const ZOOM_LEVELS = [0.5, 0.75, 1, 1.25, 1.5];
const A4_WIDTH = 794;

type AIFeature = "ai" | "ats" | "cover-letter" | "matcher" | "health";

export function EditorShell() {
  const previewRef = useRef<HTMLDivElement>(null);
  const settings = useResumeStore((s) => s.data.settings);
  const data = useResumeStore((s) => s.data);
  const resetData = useResumeStore((s) => s.resetData);
  const [mounted, setMounted] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [activeFeature, setActiveFeature] = useState<AIFeature | null>(null);
  const [aiConfig, setAIConfig] = useState<{ apiKey: string; model: "smart" | "fast" } | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const zoomIn = useCallback(() => {
    setZoom((z) => {
      const idx = ZOOM_LEVELS.indexOf(z);
      return idx < ZOOM_LEVELS.length - 1 ? ZOOM_LEVELS[idx + 1] : z;
    });
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((z) => {
      const idx = ZOOM_LEVELS.indexOf(z);
      return idx > 0 ? ZOOM_LEVELS[idx - 1] : z;
    });
  }, []);

  const handleReset = () => {
    if (confirm("Reset all resume data? This cannot be undone.")) {
      resetData();
    }
  };

  const closeFeature = () => setActiveFeature(null);

  const accordionSections = [
    { value: "personal", icon: <User size={15} />, title: "Personal Info", count: undefined, content: <PersonalInfoForm /> },
    { value: "summary", icon: <FileText size={15} />, title: "Summary", count: undefined, content: <SummaryForm aiConfig={aiConfig ?? undefined} /> },
    { value: "experience", icon: <Briefcase size={15} />, title: "Experience", count: data.experience.length, content: <ExperienceForm aiConfig={aiConfig ?? undefined} /> },
    { value: "education", icon: <GraduationCap size={15} />, title: "Education", count: data.education.length, content: <EducationForm /> },
    { value: "skills", icon: <Wrench size={15} />, title: "Skills", count: data.skills.categories.reduce((s, c) => s + c.items.length, 0), content: <SkillsForm aiConfig={aiConfig ?? undefined} /> },
    { value: "projects", icon: <Folder size={15} />, title: "Projects", count: data.projects.length, content: <ProjectsForm /> },
    { value: "certifications", icon: <Award size={15} />, title: "Certifications", count: data.certifications.length, content: <CertificationsForm /> },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Left Sidebar */}
      <div className="w-[420px] min-w-[420px] border-r border-[--border] flex flex-col bg-[--background] no-print">

        <div className="sticky top-0 z-10 bg-[--background] border-b border-[--border] px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="text-base font-bold">Fol<span className="text-[--primary-color]">io</span></Link>
            <span className="text-[10px] uppercase tracking-wider text-[--muted-foreground] bg-[--muted] px-1.5 py-0.5 rounded capitalize">
              {settings.template}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <AIDropdown
              aiConfig={aiConfig}
              onOpenKeyModal={() => setActiveFeature("ai")}
              onOpenFeature={(f) => setActiveFeature(f)}
              onRemoveKey={() => setAIConfig(null)}
            />
            <ThemeToggle />
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium text-[--muted-foreground] hover:text-red-600 hover:bg-red-50 transition-colors"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <TemplateSelector />
          <StyleCustomizer />
          <ExportActions previewRef={previewRef as React.RefObject<HTMLDivElement | null>} />

          <Accordion defaultOpen={["personal"]}>
            {accordionSections.map((sec) => (
              <AccordionItem key={sec.value} value={sec.value}>
                <AccordionTrigger
                  value={sec.value}
                  icon={sec.icon}
                  title={sec.title}
                  count={sec.count}
                />
                <AccordionContent value={sec.value}>
                  {sec.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>

      {/* Preview Pane */}
      <div className="flex-1 bg-[--muted] flex flex-col overflow-hidden">
        <div className="flex items-center justify-center gap-3 px-4 py-2 border-b border-[--border] bg-[--background] no-print">
          <button
            onClick={zoomOut}
            disabled={zoom <= ZOOM_LEVELS[0]}
            className="p-1 rounded hover:bg-[--muted] disabled:opacity-30 text-[--muted-foreground]"
          >
            <ZoomOut size={16} />
          </button>
          <div className="flex gap-1">
            {ZOOM_LEVELS.map((level) => (
              <button
                key={level}
                onClick={() => setZoom(level)}
                className={`px-2 py-0.5 rounded text-xs font-medium transition-colors ${
                  zoom === level
                    ? "bg-[--primary-color] text-white"
                    : "text-[--muted-foreground] hover:text-[--foreground] hover:bg-[--muted]"
                }`}
              >
                {Math.round(level * 100)}%
              </button>
            ))}
          </div>
          <button
            onClick={zoomIn}
            disabled={zoom >= ZOOM_LEVELS[ZOOM_LEVELS.length - 1]}
            className="p-1 rounded hover:bg-[--muted] disabled:opacity-30 text-[--muted-foreground]"
          >
            <ZoomIn size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-8">
          <div
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "top center",
              width: A4_WIDTH,
            }}
            className="mx-auto shadow-2xl bg-white border border-gray-200"
          >
            <div
              ref={previewRef}
              data-theme="light"
              className="text-[--foreground]"
              style={{
                fontFamily: `var(--font-${settings.font})`,
                "--primary-color": settings.primaryColor,
              } as React.CSSProperties}
            >
              {mounted && <ResumePreview />}
            </div>
          </div>
        </div>
      </div>

      {/* AI Modal */}
      {activeFeature === "ai" && (
        <AIModal
          config={aiConfig}
          onSave={(config) => {
            setAIConfig(config);
            setActiveFeature(null);
          }}
          onRemove={() => {
            setAIConfig(null);
            setActiveFeature(null);
          }}
          onClose={closeFeature}
        />
      )}

      {/* Feature Modals */}
      {activeFeature === "ats" && aiConfig && (
        <ATSOptimizer config={aiConfig} onClose={closeFeature} />
      )}

      {activeFeature === "cover-letter" && aiConfig && (
        <CoverLetterGenerator config={aiConfig} onClose={closeFeature} />
      )}

      {activeFeature === "matcher" && aiConfig && (
        <JobDescriptionMatcher config={aiConfig} onClose={closeFeature} />
      )}

      {activeFeature === "health" && aiConfig && (
        <ResumeHealthCheck config={aiConfig} onClose={closeFeature} />
      )}
    </div>
  );
}