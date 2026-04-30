"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { TagInput } from "@/components/ui/TagInput";
import { useResumeStore } from "@/lib/store/resumeStore";
import { suggestSkills } from "@/lib/ai/groq";
import { Loader2, Sparkles, Plus, X } from "lucide-react";
import type { AIApi } from "@/lib/ai/groq";

interface SkillsFormProps {
  aiConfig?: AIApi | null;
}

export function SkillsForm({ aiConfig }: SkillsFormProps) {
  const skills = useResumeStore((s) => s.data.skills);
  const add = useResumeStore((s) => s.addSkillCategory);
  const update = useResumeStore((s) => s.updateSkillCategory);
  const remove = useResumeStore((s) => s.removeSkillCategory);
  const [jobTitle, setJobTitle] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [suggesting, setSuggesting] = useState(false);

  const existingSkills = new Set(skills.categories.flatMap((c) => c.items.map((s) => s.toLowerCase())));

  const filteredSuggestions = suggestions.filter((s) => !existingSkills.has(s.toLowerCase()));

  const handleSuggest = async () => {
    if (!aiConfig || !jobTitle.trim()) return;
    setSuggesting(true);
    try {
      const result = await suggestSkills({ apiKey: aiConfig.apiKey, model: aiConfig.model }, jobTitle.trim());
      setSuggestions(result.filter((s) => !existingSkills.has(s.toLowerCase())));
    } catch (err) {
      console.error("Suggest skills failed:", err);
    }
    setSuggesting(false);
  };

  const addSkill = (skill: string) => {
    if (existingSkills.has(skill.toLowerCase())) return;
    if (skills.categories.length > 0) {
      const first = skills.categories[0];
      update(0, { items: [...first.items, skill] });
    } else {
      add();
      setTimeout(() => {
        update(0, { items: [skill] });
      }, 0);
    }
    setSuggestions((prev) => prev.filter((s) => s !== skill));
  };

  const dismissSuggestion = (skill: string) => {
    setSuggestions((prev) => prev.filter((s) => s !== skill));
  };

  const addAll = () => {
    const eligible = filteredSuggestions;
    if (eligible.length === 0) return;
    if (skills.categories.length > 0) {
      const first = skills.categories[0];
      update(0, { items: Array.from(new Set([...first.items, ...eligible])) });
    } else {
      add();
      setTimeout(() => {
        update(0, { items: eligible });
      }, 0);
    }
    setSuggestions([]);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Skills</CardTitle>
        <Button size="sm" onClick={add}>
          + Add Category
        </Button>
      </CardHeader>
      <div className="space-y-4">
        {/* AI Skill Suggester */}
        {aiConfig && (
          <div className="rounded-lg border border-[--border] p-3 space-y-2 bg-[--muted]/50">
            <Label className="text-[10px] uppercase tracking-wider font-semibold text-[--muted-foreground]">
              AI Skill Suggester
            </Label>
            <div className="flex gap-2">
              <Input
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g. Frontend Engineer"
                className="h-8 text-xs"
                onKeyDown={(e) => { if (e.key === "Enter") handleSuggest(); }}
              />
              <Button
                size="sm"
                onClick={handleSuggest}
                disabled={!jobTitle.trim() || suggesting}
                className="h-8 shrink-0"
              >
                {suggesting ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : (
                  <Sparkles size={12} />
                )}
                {suggesting ? "" : "Suggest"}
              </Button>
            </div>

            {filteredSuggestions.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[--muted-foreground]">
                    {filteredSuggestions.length} skills found
                  </span>
                  <button
                    onClick={addAll}
                    className="text-[10px] font-medium text-[--primary-color] hover:underline"
                  >
                    + Add All
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {filteredSuggestions.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 text-xs bg-[--background] border border-[--border] px-2 py-0.5 rounded-full"
                    >
                      {skill}
                      <button
                        onClick={() => addSkill(skill)}
                        className="text-green-600 hover:text-green-800 hover:bg-green-50 rounded p-0.5"
                        title="Add skill"
                      >
                        <Plus size={10} />
                      </button>
                      <button
                        onClick={() => dismissSuggestion(skill)}
                        className="text-[--muted-foreground] hover:text-red-500 hover:bg-red-50 rounded p-0.5"
                        title="Dismiss"
                      >
                        <X size={10} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {skills.categories.map((cat, idx) => (
          <div key={idx} className="rounded border border-[--border] p-3 space-y-3">
            <div className="flex justify-between">
              <span className="text-xs font-medium text-[--muted-foreground]">
                {cat.name || "New Category"}
              </span>
              <Button variant="danger" size="sm" onClick={() => remove(idx)}>
                Remove
              </Button>
            </div>
            <div>
              <Label>Category Name</Label>
              <Input
                value={cat.name}
                onChange={(e) => update(idx, { name: e.target.value })}
                placeholder="e.g. Programming Languages"
              />
            </div>
            <div>
              <Label>Skills</Label>
              <TagInput
                value={cat.items}
                onChange={(items) => update(idx, { items })}
                placeholder="Type a skill and press Enter"
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}