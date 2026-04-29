"use client";

import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { Card, CardTitle } from "@/components/ui/Card";
import { useResumeStore } from "@/lib/store/resumeStore";

export function SummaryForm() {
  const summary = useResumeStore((s) => s.data.summary);
  const setSummary = useResumeStore((s) => s.setSummary);

  return (
    <Card>
      <CardTitle>Professional Summary</CardTitle>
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
