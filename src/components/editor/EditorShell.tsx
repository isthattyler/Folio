"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { Sparkles, RotateCcw, Target, User, FileText, Briefcase, GraduationCap, Wrench, Folder, Award, ZoomIn, ZoomOut } from "lucide-react";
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
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { ResumePreview } from "@/components/preview/ResumePreview";
import { useResumeStore } from "@/lib/store/resumeStore";

const ZOOM_LEVELS = [0.5, 0.75, 1, 1.25, 1.5];
const A4_WIDTH = 794;

export function EditorShell() {
  const previewRef = useRef<HTMLDivElement>(null);
  const settings = useResumeStore((s) => s.data.settings);
  const data = useResumeStore((s) => s.data);
  const resetData = useResumeStore((s) => s.resetData);
  const [mounted, setMounted] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [showAIModal, setShowAIModal] = useState(false);
  const [showATSOptimizer, setShowATSOptimizer] = useState(false);
  const [aiConfig, setAIConfig] = useState<{ apiKey: string; model: "mixtral" | "llama" } | null>(null);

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

  const accordionSections = [
    { value: "personal", icon: <User size={15} />, title: "Personal Info", count: undefined, content: <PersonalInfoForm /> },
    { value: "summary", icon: <FileText size={15} />, title: "Summary", count: undefined, content: <SummaryForm /> },
    { value: "experience", icon: <Briefcase size={15} />, title: "Experience", count: data.experience.length, content: <ExperienceForm /> },
    { value: "education", icon: <GraduationCap size={15} />, title: "Education", count: data.education.length, content: <EducationForm /> },
    { value: "skills", icon: <Wrench size={15} />, title: "Skills", count: data.skills.categories.reduce((s, c) => s + c.items.length, 0), content: <SkillsForm /> },
    { value: "projects", icon: <Folder size={15} />, title: "Projects", count: data.projects.length, content: <ProjectsForm /> },
    { value: "certifications", icon: <Award size={15} />, title: "Certifications", count: data.certifications.length, content: <CertificationsForm /> },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Left Sidebar */}
      <div className="w-[420px] min-w-[420px] border-r border-[--border] flex flex-col bg-white no-print">
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-[--border] px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-base font-bold">ResumeForge</h1>
            <span className="text-[10px] uppercase tracking-wider text-[--muted-foreground] bg-[--muted] px-1.5 py-0.5 rounded capitalize">
              {settings.template}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setShowATSOptimizer(true)}
              disabled={!aiConfig}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium text-[--muted-foreground] hover:text-[--foreground] hover:bg-[--muted] disabled:opacity-30 transition-colors"
              title={!aiConfig ? "Set up AI key first" : "ATS Optimizer"}
            >
              <Target size={13} />
              ATS
            </button>
            <button
              onClick={() => setShowAIModal(true)}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${
                aiConfig
                  ? "bg-[--primary-color]/10 text-[--primary-color] hover:bg-[--primary-color]/20"
                  : "text-[--muted-foreground] hover:text-[--foreground] hover:bg-[--muted]"
              }`}
            >
              <Sparkles size={13} />
              AI
            </button>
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
        <div className="flex items-center justify-center gap-3 px-4 py-2 border-b border-[--border] bg-white no-print">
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
            className="mx-auto shadow-2xl bg-white"
          >
            <div
              ref={previewRef}
              style={{
                fontFamily: `var(--font-${settings.font})`,
                "--primary-color": settings.primaryColor,
                "--primary-foreground": "#ffffff",
                "--border": "#e5e5e5",
                "--muted": "#f5f5f5",
                "--muted-foreground": "#737373",
                "--foreground": "#0a0a0a",
                "--background": "#ffffff",
              } as React.CSSProperties}
            >
              {mounted && <ResumePreview />}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showAIModal && (
        <AIModal
          config={aiConfig}
          onSave={(config) => {
            setAIConfig(config);
            setShowAIModal(false);
          }}
          onRemove={() => {
            setAIConfig(null);
            setShowAIModal(false);
          }}
          onClose={() => setShowAIModal(false)}
        />
      )}

      {showATSOptimizer && aiConfig && (
        <ATSOptimizer
          config={aiConfig}
          onClose={() => setShowATSOptimizer(false)}
        />
      )}
    </div>
  );
}
