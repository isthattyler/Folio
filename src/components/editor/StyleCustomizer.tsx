"use client";

import { useResumeStore } from "@/lib/store/resumeStore";
import { Label } from "@/components/ui/Label";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Card, CardTitle } from "@/components/ui/Card";
import type { FontFamily } from "@/types/resume";

export function StyleCustomizer() {
  const settings = useResumeStore((s) => s.data.settings);
  const updateSettings = useResumeStore((s) => s.updateSettings);

  return (
    <Card>
      <CardTitle>Style</CardTitle>
      <div className="grid grid-cols-2 gap-3 mt-3">
        <div>
          <Label htmlFor="color">Accent Color</Label>
          <Input
            id="color"
            type="color"
            value={settings.primaryColor}
            onChange={(e) => updateSettings({ primaryColor: e.target.value })}
            className="h-10 w-full p-1"
          />
        </div>
        <div>
          <Label htmlFor="font">Font Family</Label>
          <Select
            id="font"
            value={settings.font}
            onChange={(e) => updateSettings({ font: e.target.value as FontFamily })}
          >
            <option value="sans">Sans-serif</option>
            <option value="serif">Serif</option>
            <option value="mono">Monospace</option>
          </Select>
        </div>
      </div>
    </Card>
  );
}
