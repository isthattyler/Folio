"use client";

import { useResumeStore } from "@/lib/store/resumeStore";
import { ModernTemplate } from "@/components/templates/ModernTemplate";
import { ClassicTemplate } from "@/components/templates/ClassicTemplate";
import { MinimalTemplate } from "@/components/templates/MinimalTemplate";
import { CreativeTemplate } from "@/components/templates/CreativeTemplate";
import { TechnicalTemplate } from "@/components/templates/TechnicalTemplate";

export function ResumePreview() {
  const data = useResumeStore((s) => s.data);

  const templates: Record<string, React.FC<{ data: typeof data }>> = {
    modern: ModernTemplate,
    classic: ClassicTemplate,
    minimal: MinimalTemplate,
    creative: CreativeTemplate,
    technical: TechnicalTemplate,
  };

  const Template = templates[data.settings.template] || ModernTemplate;

  return <Template data={data} />;
}
