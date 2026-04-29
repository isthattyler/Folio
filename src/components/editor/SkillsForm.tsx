"use client";

import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { TagInput } from "@/components/ui/TagInput";
import { useResumeStore } from "@/lib/store/resumeStore";

export function SkillsForm() {
  const skills = useResumeStore((s) => s.data.skills);
  const add = useResumeStore((s) => s.addSkillCategory);
  const update = useResumeStore((s) => s.updateSkillCategory);
  const remove = useResumeStore((s) => s.removeSkillCategory);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Skills</CardTitle>
        <Button size="sm" onClick={add}>
          + Add Category
        </Button>
      </CardHeader>
      <div className="space-y-4">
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
