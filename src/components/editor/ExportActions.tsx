"use client";

import { jsPDF } from "jspdf";
import { toPng } from "html-to-image";
import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { useResumeStore } from "@/lib/store/resumeStore";
import { exportJSON, exportYAML } from "@/lib/export/dataExport";
import { importJSON, importYAML } from "@/lib/import/dataImport";
import { importPDFText } from "@/lib/import/pdfImport";

interface ExportActionsProps {
  previewRef: React.RefObject<HTMLDivElement | null>;
}

const QUALITY_OPTIONS = [
  { value: "2", label: "Standard (2x)" },
  { value: "3", label: "High (3x)" },
  { value: "4", label: "Best (4x)" },
] as const;

export function ExportActions({ previewRef }: ExportActionsProps) {
  const data = useResumeStore((s) => s.data);
  const importData = useResumeStore((s) => s.importData);
  const [exporting, setExporting] = useState(false);
  const [quality, setQuality] = useState("3");
  const jsonInputRef = useRef<HTMLInputElement>(null);
  const yamlInputRef = useRef<HTMLInputElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);
  const [pdfText, setPdfText] = useState<string | null>(null);

  const handleExportPDF = useCallback(async () => {
    if (!previewRef.current) return;
    setExporting(true);
    try {
      const pixelRatio = parseInt(quality, 10);
      const imgData = await toPng(previewRef.current, { pixelRatio });
      const pdf = new jsPDF("p", "mm", "a4");
      pdf.addImage(imgData, "PNG", 0, 0, 210, 297);
      pdf.save(`${data.profile.fullName || "resume"}.pdf`);
    } catch (err) {
      console.error("PDF export failed:", err);
    }
    setExporting(false);
  }, [previewRef, data.profile.fullName, quality]);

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
      alert("Invalid JSON: " + (err as Error).message);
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
      alert("Invalid YAML: " + (err as Error).message);
    }
    e.target.value = "";
  };

  const handleImportPDF = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await importPDFText(file);
      setPdfText(text);
    } catch (err) {
      alert("Failed to extract PDF text: " + (err as Error).message);
    }
    e.target.value = "";
  };

  return (
    <>
      <Card>
        <CardTitle>Export</CardTitle>
        <div className="mt-3 space-y-2">
          <div className="space-y-1">
            <Label htmlFor="quality">PDF Quality</Label>
            <Select id="quality" value={quality} onChange={(e) => setQuality(e.target.value)}>
              {QUALITY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </Select>
          </div>
          <Button
            size="sm"
            onClick={handleExportPDF}
            disabled={exporting}
            className="w-full"
          >
            {exporting ? "Generating..." : "Export PDF"}
          </Button>
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" onClick={handleExportJSON} className="flex-1">
              Export JSON
            </Button>
            <Button size="sm" variant="secondary" onClick={handleExportYAML} className="flex-1">
              Export YAML
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <CardTitle>Import</CardTitle>
        <div className="mt-3 space-y-2">
          <Button size="sm" variant="secondary" onClick={() => jsonInputRef.current?.click()} className="w-full">
            Import JSON
          </Button>
          <Button size="sm" variant="secondary" onClick={() => yamlInputRef.current?.click()} className="w-full">
            Import YAML
          </Button>
          <Button size="sm" variant="secondary" onClick={() => pdfInputRef.current?.click()} className="w-full">
            Import PDF (Text Only)
          </Button>
        </div>
        <input ref={jsonInputRef} type="file" accept=".json" onChange={handleImportJSON} hidden />
        <input ref={yamlInputRef} type="file" accept=".yaml,.yml" onChange={handleImportYAML} hidden />
        <input ref={pdfInputRef} type="file" accept=".pdf" onChange={handleImportPDF} hidden />
      </Card>

      {pdfText && (
        <Card>
          <CardTitle>Extracted PDF Text</CardTitle>
          <pre className="mt-2 max-h-48 overflow-y-auto rounded bg-[--muted] p-2 text-xs whitespace-pre-wrap">
            {pdfText}
          </pre>
          <Button size="sm" variant="secondary" className="mt-2 w-full" onClick={() => setPdfText(null)}>
            Dismiss
          </Button>
        </Card>
      )}
    </>
  );
}
