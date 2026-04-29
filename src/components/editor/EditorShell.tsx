"use client";

import { useRef, useEffect, useState } from "react";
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
import { ResumePreview } from "@/components/preview/ResumePreview";
import { useResumeStore } from "@/lib/store/resumeStore";

export function EditorShell() {
  const previewRef = useRef<HTMLDivElement>(null);
  const settings = useResumeStore((s) => s.data.settings);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden">
      <div className="w-[420px] min-w-[420px] border-r border-[--border] overflow-y-auto p-4 space-y-4 no-print">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-lg font-bold">ResumeForge</h1>
          <span className="text-xs text-[--muted-foreground] capitalize">{settings.template}</span>
        </div>
        <TemplateSelector />
        <StyleCustomizer />
        <ExportActions previewRef={previewRef as React.RefObject<HTMLDivElement | null>} />
        <PersonalInfoForm />
        <SummaryForm />
        <ExperienceForm />
        <EducationForm />
        <SkillsForm />
        <ProjectsForm />
        <CertificationsForm />
      </div>

      <div className="flex-1 overflow-y-auto bg-[--muted] p-8">
        <div
          ref={previewRef}
          className="mx-auto"
          style={{
            width: 210,
            fontFamily: `var(--font-${settings.font})`,
            "--primary-color": settings.primaryColor,
            "--primary-foreground": "#ffffff",
            "--border": "#e5e5e5",
          } as React.CSSProperties}
        >
          {mounted && <ResumePreview />}
        </div>
      </div>
    </div>
  );
}
