"use client";

import { useState } from "react";
import { X, FileText, Loader2, Copy, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { generateCoverLetter } from "@/lib/ai/groq";
import { useResumeStore } from "@/lib/store/resumeStore";
import { jsPDF } from "jspdf";

interface CoverLetterConfig {
  apiKey: string;
  model: "smart" | "fast";
}

interface CoverLetterGeneratorProps {
  config: CoverLetterConfig;
  onClose: () => void;
}

export function CoverLetterGenerator({ config, onClose }: CoverLetterGeneratorProps) {
  const data = useResumeStore((s) => s.data);
  const [jobDescription, setJobDescription] = useState("");
  const [tone, setTone] = useState<"formal" | "enthusiastic" | "concise">("formal");
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!jobDescription.trim()) {
      setError("Please paste a job description first");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const result = await generateCoverLetter(
        { apiKey: config.apiKey, model: config.model },
        {
          fullName: data.profile.fullName,
          email: data.profile.email,
          summary: data.summary,
          experience: data.experience.map((e) => ({
            title: e.title,
            company: e.company,
            description: e.description,
          })),
          skills: data.skills.categories.flatMap((c) => c.items),
        },
        jobDescription,
        tone
      );
      setCoverLetter(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
    }
    setLoading(false);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(coverLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPDF = () => {
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = 210;
    const margin = 25;
    const lineHeight = 6;
    let y = margin;

    const addLine = (text: string, size = 11, style = "normal") => {
      if (style === "bold") pdf.setFont("Helvetica", "bold");
      else pdf.setFont("Helvetica", "normal");
      pdf.setFontSize(size);
      const lines = pdf.splitTextToSize(text, pageWidth - 2 * margin);
      for (const line of lines) {
        if (y + lineHeight > 297 - margin) {
          pdf.addPage();
          y = margin;
        }
        pdf.text(line, margin, y);
        y += lineHeight * (size / 11);
      }
    };

    const name = data.profile.fullName || "Candidate";
    const contactParts = [data.profile.email, data.profile.phone, data.profile.location].filter(Boolean);
    const contactStr = contactParts.join(" | ");

    addLine(name, 16, "bold");
    y += 2;
    if (contactStr) {
      addLine(contactStr, 10);
      y += 1;
    }
    addLine(new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }), 10);

    y += 4;
    pdf.setDrawColor(200);
    pdf.line(margin, y, pageWidth - margin, y);
    y += 6;

    const bodyLines = coverLetter.split("\n").filter(Boolean);
    for (const para of bodyLines) {
      addLine(para, 11);
      y += 2;
    }

    const fileName = `${name.replace(/\s+/g, "_")}_Cover_Letter.pdf`;
    pdf.save(fileName);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 pb-8 bg-black/40 overflow-y-auto">
      <div className="bg-[--background] rounded-xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[--border] sticky top-0 bg-[--background] z-10">
          <div className="flex items-center gap-2">
            <FileText size={18} className="text-[--primary-color]" />
            <h2 className="text-lg font-semibold">Cover Letter Generator</h2>
          </div>
          <button onClick={onClose} className="text-[--muted-foreground] hover:text-[--foreground] p-1">
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4 max-h-[70vh] overflow-y-auto">
          {!coverLetter ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="jd-cl">Job Description</Label>
                <Textarea
                  id="jd-cl"
                  value={jobDescription}
                  onChange={(e) => { setJobDescription(e.target.value); setError(""); }}
                  placeholder="Paste the full job description you're applying to..."
                  className="min-h-[120px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tone-cl">Tone</Label>
                <Select
                  id="tone-cl"
                  value={tone}
                  onChange={(e) => setTone(e.target.value as typeof tone)}
                >
                  <option value="formal">Formal — Professional and traditional</option>
                  <option value="enthusiastic">Enthusiastic — Energetic and personable</option>
                  <option value="concise">Concise — Brief and to the point</option>
                </Select>
              </div>

              {error && <p className="text-xs text-red-600">{error}</p>}

              <Button onClick={handleGenerate} disabled={loading} className="w-full">
                {loading ? (
                  <>
                    <Loader2 size={14} className="mr-1 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles size={14} className="mr-1" />
                    Generate Cover Letter
                  </>
                )}
              </Button>
            </>
          ) : (
            <div className="space-y-4">
              <div className="rounded-lg border border-[--border] p-4 bg-[--muted]">
                <div className="text-sm whitespace-pre-line">{coverLetter}</div>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={handleCopy} className="flex-1">
                  {copied ? <Check size={14} className="mr-1" /> : <Copy size={14} className="mr-1" />}
                  {copied ? "Copied!" : "Copy to Clipboard"}
                </Button>
                <Button variant="secondary" onClick={handleDownloadPDF} className="flex-1">
                  <FileText size={14} className="mr-1" />
                  Download PDF
                </Button>
                <Button variant="secondary" onClick={() => setCoverLetter("")} className="flex-1">
                  Regenerate
                </Button>
              </div>
              <Button variant="secondary" onClick={onClose} className="w-full">
                Done
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}