"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { useResumeStore } from "@/lib/store/resumeStore";
import { generateSummary } from "@/lib/ai/groq";
import { Loader2, Sparkles } from "lucide-react";
import type { AIApi } from "@/lib/ai/groq";

interface SummaryFormProps {
  aiConfig?: AIApi | null;
}

export function SummaryForm({ aiConfig }: SummaryFormProps) {
  const summary = useResumeStore((s) => s.data.summary);
  const setSummary = useResumeStore((s) => s.setSummary);
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!aiConfig) return;
    const fullName = useResumeStore.getState().data.profile.fullName || "the candidate";
    const experience = useResumeStore.getState().data.experience.map((e) => e.description).filter(Boolean);
    const skills = useResumeStore.getState().data.skills.categories.flatMap((c) => c.items);

    if (experience.length === 0 && skills.length === 0) return;
    setGenerating(true);
    try {
      const generated = await generateSummary(
        { apiKey: aiConfig.apiKey, model: aiConfig.model },
        { fullName, experience, skills }
      );
      setSummary(generated);
    } catch (err) {
      console.error("Generate summary failed:", err);
    }
    setGenerating(false);
  };

  return (
    <Card>
      <div className="flex items-center justify-between">
        <CardTitle>Professional Summary</CardTitle>
        {aiConfig && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleGenerate}
            disabled={generating}
            className="h-7 px-2 text-xs"
          >
            {generating ? (
              <Loader2 size={10} className="mr-1 animate-spin" />
            ) : (
              <Sparkles size={10} className="mr-1" />
            )}
            {summary.trim() ? "Regenerate" : "Generate"}
          </Button>
        )}
      </div>
      <div className="mt-3">
        <Label htmlFor="summary">Summary</Label>
        <Textarea
          id="summary"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Brief overview of your professional background and career goals..."
          className="min-h-[100px]"
        />
      </div>
    </Card>
  );
}