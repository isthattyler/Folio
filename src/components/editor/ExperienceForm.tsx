"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { MonthYearPicker } from "@/components/ui/MonthYearPicker";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { useResumeStore } from "@/lib/store/resumeStore";
import { enhanceBulletPoints } from "@/lib/ai/groq";
import { Loader2, Sparkles } from "lucide-react";
import type { AIApi } from "@/lib/ai/groq";

interface ExperienceFormProps {
  aiConfig?: AIApi | null;
}

export function ExperienceForm({ aiConfig }: ExperienceFormProps) {
  const items = useResumeStore((s) => s.data.experience);
  const add = useResumeStore((s) => s.addExperience);
  const update = useResumeStore((s) => s.updateExperience);
  const remove = useResumeStore((s) => s.removeExperience);
  const [enhancingId, setEnhancingId] = useState<string | null>(null);

  const handleEnhance = async (id: string, description: string) => {
    if (!aiConfig || !description.trim()) return;
    setEnhancingId(id);
    try {
      const enhanced = await enhanceBulletPoints(
        { apiKey: aiConfig.apiKey, model: aiConfig.model },
        description
      );
      update(id, { description: enhanced });
    } catch (err) {
      console.error("Enhance failed:", err);
    }
    setEnhancingId(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Experience</CardTitle>
        <Button size="sm" onClick={add}>+ Add</Button>
      </CardHeader>
      <div className="space-y-4">
        {items.map((exp) => (
          <div key={exp.id} className="rounded border border-[--border] p-3 space-y-3">
            <div className="flex justify-between">
              <span className="text-xs font-medium text-[--muted-foreground]">{exp.title || "New Experience"}</span>
              <Button variant="danger" size="sm" onClick={() => remove(exp.id)}>Remove</Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Company</Label>
                <Input value={exp.company} onChange={(e) => update(exp.id, { company: e.target.value })} placeholder="Company name" />
              </div>
              <div>
                <Label>Title</Label>
                <Input value={exp.title} onChange={(e) => update(exp.id, { title: e.target.value })} placeholder="Job title" />
              </div>
              <div>
                <Label>Location</Label>
                <Input value={exp.location} onChange={(e) => update(exp.id, { location: e.target.value })} placeholder="City, State" />
              </div>
              <div className="space-y-2">
                <div>
                  <Label>Start Date</Label>
                  <MonthYearPicker value={exp.startDate} onChange={(v) => update(exp.id, { startDate: v })} />
                </div>
                <div>
                  <Label>End Date</Label>
                  <MonthYearPicker value={exp.endDate} onChange={(v) => update(exp.id, { endDate: v })} disabled={exp.current} />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id={`current-${exp.id}`} checked={exp.current} onChange={(e) => update(exp.id, { current: e.target.checked })} />
              <Label htmlFor={`current-${exp.id}`}>I currently work here</Label>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <Label>Description</Label>
                {aiConfig && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEnhance(exp.id, exp.description)}
                    disabled={enhancingId === exp.id || !exp.description.trim()}
                    className="h-6 px-2 text-[10px]"
                  >
                    {enhancingId === exp.id ? (
                      <Loader2 size={10} className="mr-1 animate-spin" />
                    ) : (
                      <Sparkles size={10} className="mr-1" />
                    )}
                    Enhance
                  </Button>
                )}
              </div>
              <Textarea
                value={exp.description}
                onChange={(e) => update(exp.id, { description: e.target.value })}
                placeholder="One bullet point per line"
                className="min-h-[80px]"
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}