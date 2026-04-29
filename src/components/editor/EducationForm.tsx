"use client";

import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { MonthYearPicker } from "@/components/ui/MonthYearPicker";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { useResumeStore } from "@/lib/store/resumeStore";

export function EducationForm() {
  const items = useResumeStore((s) => s.data.education);
  const add = useResumeStore((s) => s.addEducation);
  const update = useResumeStore((s) => s.updateEducation);
  const remove = useResumeStore((s) => s.removeEducation);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Education</CardTitle>
        <Button size="sm" onClick={add}>+ Add</Button>
      </CardHeader>
      <div className="space-y-4">
        {items.map((edu) => (
          <div key={edu.id} className="rounded border border-[--border] p-3 space-y-3">
            <div className="flex justify-between">
              <span className="text-xs font-medium text-[--muted-foreground]">{edu.institution || "New Education"}</span>
              <Button variant="danger" size="sm" onClick={() => remove(edu.id)}>Remove</Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Institution</Label>
                <Input value={edu.institution} onChange={(e) => update(edu.id, { institution: e.target.value })} placeholder="University name" />
              </div>
              <div>
                <Label>Degree</Label>
                <Input value={edu.degree} onChange={(e) => update(edu.id, { degree: e.target.value })} placeholder="B.S., M.S., etc." />
              </div>
              <div>
                <Label>Field of Study</Label>
                <Input value={edu.field} onChange={(e) => update(edu.id, { field: e.target.value })} placeholder="Computer Science" />
              </div>
              <div>
                <Label>Location</Label>
                <Input value={edu.location} onChange={(e) => update(edu.id, { location: e.target.value })} placeholder="City, State" />
              </div>
              <div>
                <Label>Start Date</Label>
                <MonthYearPicker value={edu.startDate} onChange={(v) => update(edu.id, { startDate: v })} />
              </div>
              <div>
                <Label>End Date</Label>
                <MonthYearPicker value={edu.endDate} onChange={(v) => update(edu.id, { endDate: v })} disabled={edu.current} />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id={`edu-current-${edu.id}`} checked={edu.current} onChange={(e) => update(edu.id, { current: e.target.checked })} />
              <Label htmlFor={`edu-current-${edu.id}`}>Currently enrolled</Label>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
