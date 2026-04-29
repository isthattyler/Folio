"use client";

import { useResumeStore } from "@/lib/store/resumeStore";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import type { TemplateId } from "@/types/resume";

const templates: { id: TemplateId; label: string; desc: string }[] = [
  { id: "modern", label: "Modern", desc: "Two-column, clean sidebar" },
  { id: "classic", label: "Classic", desc: "Single-column, traditional" },
  { id: "minimal", label: "Minimal", desc: "Whitespace-focused, elegant" },
  { id: "creative", label: "Creative", desc: "Bold accent blocks, asymmetric" },
  { id: "technical", label: "Technical", desc: "Monospace, skill-focused" },
];

export function TemplateSelector() {
  const template = useResumeStore((s) => s.data.settings.template);
  const updateSettings = useResumeStore((s) => s.updateSettings);

  return (
    <Card>
      <CardTitle>Template</CardTitle>
      <div className="grid grid-cols-5 gap-2 mt-3">
        {templates.map((t) => (
          <button
            key={t.id}
            onClick={() => updateSettings({ template: t.id })}
            className={`rounded-md border p-2 text-center text-xs transition-colors hover:border-[--primary-color] ${
              template === t.id
                ? "border-[--primary-color] bg-[--primary-color] text-white"
                : "border-[--border]"
            }`}
          >
            <div className="font-medium">{t.label}</div>
            <div className="opacity-70 mt-0.5">{t.desc}</div>
          </button>
        ))}
      </div>
    </Card>
  );
}
