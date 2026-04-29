"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { useResumeStore } from "@/lib/store/resumeStore";
import { exportJSON, exportYAML } from "@/lib/export/dataExport";
import { importJSON, importYAML } from "@/lib/import/dataImport";

export function ImportExportTray() {
  const data = useResumeStore((s) => s.data);
  const importData = useResumeStore((s) => s.importData);
  const jsonInputRef = useRef<HTMLInputElement>(null);
  const yamlInputRef = useRef<HTMLInputElement>(null);

  const handleExportJSON = () => exportJSON(data);
  const handleExportYAML = () => exportYAML(data);

  const handleImportJSON = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = importJSON(text);
      importData(parsed);
    } catch (err) {
      alert("Invalid JSON file: " + (err as Error).message);
    }
    e.target.value = "";
  };

  const handleImportYAML = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = importYAML(text);
      importData(parsed);
    } catch (err) {
      alert("Invalid YAML file: " + (err as Error).message);
    }
    e.target.value = "";
  };

  return (
    <Card>
      <CardTitle>Import / Export</CardTitle>
      <div className="mt-3 space-y-2">
        <div className="flex gap-2">
          <Button size="sm" variant="secondary" onClick={handleExportJSON} className="flex-1">
            Export JSON
          </Button>
          <Button size="sm" variant="secondary" onClick={handleExportYAML} className="flex-1">
            Export YAML
          </Button>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="secondary" onClick={() => jsonInputRef.current?.click()} className="flex-1">
            Import JSON
          </Button>
          <Button size="sm" variant="secondary" onClick={() => yamlInputRef.current?.click()} className="flex-1">
            Import YAML
          </Button>
        </div>
        <input ref={jsonInputRef} type="file" accept=".json" onChange={handleImportJSON} hidden />
        <input ref={yamlInputRef} type="file" accept=".yaml,.yml" onChange={handleImportYAML} hidden />
      </div>
    </Card>
  );
}
