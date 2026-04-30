"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles, Target, Heart, Briefcase, FileText, Key, Trash2, ChevronDown } from "lucide-react";
import { useGroq } from "@/lib/ai/useGroq";

interface AIDropdownProps {
  onOpenFeature: (feature: "ats" | "health" | "matcher" | "cover-letter") => void;
}

const features = [
  { id: "ats" as const, icon: Target, label: "ATS Optimizer", desc: "Keyword & score" },
  { id: "health" as const, icon: Heart, label: "Health Check", desc: "Resume score" },
  { id: "matcher" as const, icon: Briefcase, label: "Job Matcher", desc: "JD comparison" },
  { id: "cover-letter" as const, icon: FileText, label: "Cover Letter", desc: "AI generator" },
];

export function AIDropdown({ onOpenFeature }: AIDropdownProps) {
  const { config, setConfig, hasKey, testKey, isLoading, error, clearError } = useGroq();
  const [open, setOpen] = useState(false);
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [keyValue, setKeyValue] = useState("");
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
    if (!hasKey) {
      setShowKeyInput(true);
    }
    setOpen((p) => !p);
  };

  const handleFeature = (id: "ats" | "health" | "matcher" | "cover-letter") => {
    setOpen(false);
    onOpenFeature(id);
  };

  const handleSaveKey = async () => {
    const valid = await testKey();
    if (valid) {
      setConfig({ apiKey: keyValue, model: "smart" });
      setShowKeyInput(false);
      setKeyValue("");
      clearError();
    }
  };

  const handleRemoveKey = () => {
    setConfig(null);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={handleTrigger}
        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
          hasKey
            ? "bg-[--primary-color]/10 text-[--primary-color] hover:bg-[--primary-color]/20"
            : "text-[--muted-foreground] hover:text-[--foreground] hover:bg-[--muted]"
        }`}
      >
        <Sparkles size={14} />
        AI
        <ChevronDown size={12} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 z-50 min-w-[280px] bg-[--background] rounded-xl shadow-2xl border border-[--border] overflow-hidden">
          {showKeyInput ? (
            <div className="p-3 space-y-2">
              <p className="text-xs text-[--muted-foreground]">
                Enter your free Groq API key to use AI features.
              </p>
              <input
                type="password"
                value={keyValue}
                onChange={(e) => setKeyValue(e.target.value)}
                placeholder="gsk_..."
                className="w-full rounded-md border border-[--border] bg-[--background] px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-[--primary-color]"
                autoFocus
              />
              {error && <p className="text-xs text-red-600">{error}</p>}
              <div className="flex gap-2">
                <button
                  onClick={handleSaveKey}
                  disabled={isLoading || !keyValue.trim()}
                  className="flex-1 rounded-md bg-[--primary-color] text-white px-2 py-1.5 text-xs font-medium hover:bg-[--primary-color]/90 disabled:opacity-50"
                >
                  {isLoading ? "Testing..." : "Save Key"}
                </button>
                <button
                  onClick={() => { setShowKeyInput(false); clearError(); }}
                  className="flex-1 rounded-md border border-[--border] bg-[--background] px-2 py-1.5 text-xs font-medium hover:bg-[--muted]"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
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
                <p className="text-[10px] text-[--muted-foreground] px-2.5 py-1">
                  Key: {config?.apiKey.slice(0, 6)}...{config?.apiKey.slice(-4)}
                </p>
                <button
                  onClick={() => setShowKeyInput(true)}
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
            </>
          )}
        </div>
      )}
    </div>
  );
}
