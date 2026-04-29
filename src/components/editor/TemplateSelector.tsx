"use client";

import { useResumeStore } from "@/lib/store/resumeStore";
import { Card, CardTitle } from "@/components/ui/Card";
import type { TemplateId } from "@/types/resume";

interface TemplateMeta {
  id: TemplateId;
  label: string;
  thumbnail: (color: string) => React.ReactNode;
}

function MiniThumbnail({ render }: { render: (color: string) => React.ReactNode }) {
  const color = useResumeStore((s) => s.data.settings.primaryColor);
  return <div className="w-full h-14 rounded bg-[--muted] overflow-hidden">{render(color)}</div>;
}

const templates: TemplateMeta[] = [
  {
    id: "modern",
    label: "Modern",
    thumbnail: (color: string) => (
      <svg viewBox="0 0 120 56" className="w-full h-full">
        <rect width="36" height="56" fill={color} opacity="0.15" rx="2" />
        <rect x="40" y="8" width="76" height="4" fill={color} opacity="0.4" rx="1" />
        <rect x="40" y="16" width="50" height="2" fill="#bbb" rx="1" />
        <rect x="40" y="22" width="60" height="2" fill="#ddd" rx="1" />
        <rect x="40" y="28" width="55" height="2" fill="#ddd" rx="1" />
        <rect x="40" y="34" width="65" height="2" fill="#ddd" rx="1" />
      </svg>
    ),
  },
  {
    id: "classic",
    label: "Classic",
    thumbnail: (color: string) => (
      <svg viewBox="0 0 120 56" className="w-full h-full">
        <rect x="40" y="6" width="40" height="4" fill={color} opacity="0.4" rx="1" />
        <rect x="36" y="13" width="48" height="1" fill={color} opacity="0.2" />
        <rect x="20" y="20" width="80" height="2" fill="#bbb" rx="1" />
        <rect x="20" y="26" width="60" height="2" fill="#ddd" rx="1" />
        <rect x="20" y="32" width="70" height="2" fill="#ddd" rx="1" />
        <rect x="20" y="38" width="55" height="2" fill="#ddd" rx="1" />
      </svg>
    ),
  },
  {
    id: "minimal",
    label: "Minimal",
    thumbnail: () => (
      <svg viewBox="0 0 120 56" className="w-full h-full">
        <rect x="30" y="10" width="20" height="3" fill="#999" rx="1" />
        <rect x="30" y="18" width="60" height="1" fill="#ddd" />
        <rect x="30" y="26" width="50" height="1.5" fill="#ddd" />
        <rect x="30" y="32" width="40" height="1.5" fill="#eee" />
        <rect x="30" y="38" width="55" height="1.5" fill="#eee" />
      </svg>
    ),
  },
  {
    id: "creative",
    label: "Creative",
    thumbnail: (color: string) => (
      <svg viewBox="0 0 120 56" className="w-full h-full">
        <rect width="42" height="56" fill={color} opacity="0.9" rx="2" />
        <rect x="46" y="8" width="60" height="4" fill={color} opacity="0.5" rx="1" />
        <rect x="46" y="16" width="45" height="2" fill="#bbb" rx="1" />
        <rect x="46" y="22" width="55" height="2" fill="#ddd" rx="1" />
        <rect x="46" y="28" width="50" height="2" fill="#ddd" rx="1" />
        <rect x="46" y="34" width="60" height="2" fill="#ddd" rx="1" />
      </svg>
    ),
  },
  {
    id: "technical",
    label: "Technical",
    thumbnail: (color: string) => (
      <svg viewBox="0 0 120 56" className="w-full h-full">
        <rect width="36" height="56" fill={color} opacity="0.12" rx="2" />
        <rect x="40" y="8" width="76" height="3" fill={color} opacity="0.3" rx="1" />
        <rect x="40" y="15" width="70" height="1" fill="#ccc" />
        <rect x="40" y="20" width="18" height="10" fill={color} opacity="0.15" rx="1" />
        <rect x="62" y="20" width="18" height="10" fill={color} opacity="0.15" rx="1" />
        <rect x="84" y="20" width="18" height="10" fill={color} opacity="0.15" rx="1" />
        <rect x="40" y="34" width="76" height="1" fill="#ddd" />
        <rect x="40" y="39" width="50" height="1" fill="#eee" />
        <rect x="40" y="44" width="60" height="1" fill="#eee" />
      </svg>
    ),
  },
];

export function TemplateSelector() {
  const template = useResumeStore((s) => s.data.settings.template);
  const updateSettings = useResumeStore((s) => s.updateSettings);

  return (
    <Card>
      <CardTitle>Template</CardTitle>
      <div className="grid grid-cols-3 gap-2 mt-3">
        {templates.map((t) => (
          <button
            key={t.id}
            onClick={() => updateSettings({ template: t.id })}
            className={`rounded-lg border-2 p-2 text-center transition-all hover:shadow-md hover:-translate-y-0.5 ${
              template === t.id
                ? "border-[--primary-color] ring-1 ring-[--primary-color]"
                : "border-[--border]"
            }`}
          >
            <MiniThumbnail render={t.thumbnail} />
            <div className="text-[11px] font-medium mt-1">{t.label}</div>
          </button>
        ))}
      </div>
    </Card>
  );
}
