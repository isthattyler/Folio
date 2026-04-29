"use client";

import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { useResumeStore } from "@/lib/store/resumeStore";

export function ProjectsForm() {
  const items = useResumeStore((s) => s.data.projects);
  const add = useResumeStore((s) => s.addProject);
  const update = useResumeStore((s) => s.updateProject);
  const remove = useResumeStore((s) => s.removeProject);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Projects</CardTitle>
        <Button size="sm" onClick={add}>+ Add</Button>
      </CardHeader>
      <div className="space-y-4">
        {items.map((proj) => (
          <div key={proj.id} className="rounded border border-[--border] p-3 space-y-3">
            <div className="flex justify-between">
              <span className="text-xs font-medium text-[--muted-foreground]">{proj.name || "New Project"}</span>
              <Button variant="danger" size="sm" onClick={() => remove(proj.id)}>Remove</Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Project Name</Label>
                <Input value={proj.name} onChange={(e) => update(proj.id, { name: e.target.value })} placeholder="Project name" />
              </div>
              <div>
                <Label>Link</Label>
                <Input value={proj.link} onChange={(e) => update(proj.id, { link: e.target.value })} placeholder="https://github.com/..." />
              </div>
            </div>
            <div>
              <Label>Technologies (comma separated)</Label>
              <Input
                value={proj.technologies.join(", ")}
                onChange={(e) => update(proj.id, { technologies: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })}
                placeholder="React, Node.js, PostgreSQL"
              />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                value={proj.description}
                onChange={(e) => update(proj.id, { description: e.target.value })}
                placeholder="Brief description of the project..."
                className="min-h-[80px]"
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
