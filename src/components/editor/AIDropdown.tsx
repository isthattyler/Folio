"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles, Target, Heart, Briefcase, FileText, Key, Trash2, ChevronDown } from "lucide-react";

interface AIDropdownProps {
  aiConfig: { apiKey: string; model: "smart" | "fast" } | null;
  onOpenKeyModal: () => void;
  onOpenFeature: (feature: "ats" | "health" | "matcher" | "cover-letter") => void;
  onRemoveKey: () => void;
}

const features = [
  { id: "ats" as const, icon: Target, label: "ATS Optimizer", desc: "Keyword & score" },
  { id: "health" as const, icon: Heart, label: "Health Check", desc: "Resume score" },
  { id: "matcher" as const, icon: Briefcase, label: "Job Matcher", desc: "JD comparison" },
  { id: "cover-letter" as const, icon: FileText, label: "Cover Letter", desc: "AI generator" },
];

export function AIDropdown({ aiConfig, onOpenKeyModal, onOpenFeature, onRemoveKey }: AIDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const handleTrigger = () => {
    if (!aiConfig) {
      onOpenKeyModal();
    } else {
      setOpen((p) => !p);
    }
  };

  const handleFeature = (id: "ats" | "health" | "matcher" | "cover-letter") => {
    setOpen(false);
    onOpenFeature(id);
  };

  const handleChangeKey = () => {
    setOpen(false);
    onOpenKeyModal();
  };

  const handleRemoveKey = () => {
    setOpen(false);
    onRemoveKey();
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={handleTrigger}
        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
          aiConfig
            ? "bg-[--primary-color]/10 text-[--primary-color] hover:bg-[--primary-color]/20"
            : "text-[--muted-foreground] hover:text-[--foreground] hover:bg-[--muted]"
        }`}
      >
        <Sparkles size={14} />
        AI
        <ChevronDown size={12} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 z-50 min-w-[240px] bg-[--background] rounded-xl shadow-2xl border border-[--border] overflow-hidden">
          <div className="p-2.5 grid grid-cols-2 gap-1.5">
            {features.map((f) => (
              <button
                key={f.id}
                onClick={() => handleFeature(f.id)}
                className="flex flex-col items-center gap-1 rounded-lg p-3 hover:bg-[--muted] transition-colors text-center"
              >
                <f.icon size={20} className="text-[--primary-color]" />
                <span className="text-xs font-medium text-[--foreground]">{f.label}</span>
                <span className="text-[10px] text-[--muted-foreground] leading-tight">{f.desc}</span>
              </button>
            ))}
          </div>

          <div className="border-t border-[--border] px-2.5 py-2 space-y-1">
            <button
              onClick={handleChangeKey}
              className="w-full flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-medium text-[--muted-foreground] hover:text-[--foreground] hover:bg-[--muted] transition-colors"
            >
              <Key size={13} />
              Change Key
            </button>
            <button
              onClick={handleRemoveKey}
              className="w-full flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
            >
              <Trash2 size={13} />
              Remove Key
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
