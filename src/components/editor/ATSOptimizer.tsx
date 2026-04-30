"use client";

import { useState, type ReactNode } from "react";
import { X, Search, CheckCircle2, AlertTriangle, Lightbulb, ListChecks, Target, Loader2, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { optimizeForATS } from "@/lib/ai/groq";
import { useResumeStore } from "@/lib/store/resumeStore";
import type { AIApi } from "@/lib/ai/groq";

interface ATSConfig {
  apiKey: string;
  model: "smart" | "fast";
}

interface ATSResult {
  score: number;
  keywordsFound: string[];
  keywordsMissing: string[];
  keywordDensity: string[];
  suggestions: string[];
  formattingTips: string[];
}

interface ATSOptimizerProps {
  config: AIApi;
  onClose: () => void;
}

export function ATSOptimizer({ config, onClose }: ATSOptimizerProps) {
  const data = useResumeStore((s) => s.data);
  const addSkillCategory = useResumeStore((s) => s.addSkillCategory);
  const updateSkillCategory = useResumeStore((s) => s.updateSkillCategory);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<ATSResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const res = await optimizeForATS(
        { apiKey: config.apiKey, model: config.model },
        {
          fullName: data.profile.fullName,
          summary: data.summary,
          experience: data.experience.map((e) => ({
            title: e.title,
            company: e.company,
            description: e.description,
          })),
          skills: data.skills.categories.flatMap((c) => c.items),
          education: data.education.map((e) => ({
            degree: e.degree,
            field: e.field,
            institution: e.institution,
          })),
        },
        jobDescription || undefined
      );
      setResult(res);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      console.error("ATS Optimizer failed:", err);
      setResult({
        score: 0,
        keywordsFound: [],
        keywordsMissing: [],
        keywordDensity: [],
        suggestions: [message],
        formattingTips: [],
      });
    }
    setLoading(false);
  };

  const handleAddMissingKeyword = (keyword: string) => {
    const categories = data.skills.categories;
    if (categories.length > 0) {
      const last = categories[categories.length - 1];
      if (!last.items.includes(keyword)) {
        updateSkillCategory(categories.length - 1, { items: [...last.items, keyword] });
      }
    } else {
      addSkillCategory();
      setTimeout(() => {
        updateSkillCategory(0, { items: [keyword] });
      }, 0);
    }
  };

  const scoreColor = result
    ? result.score >= 80
      ? "text-green-600"
      : result.score >= 50
      ? "text-yellow-600"
      : "text-red-600"
    : "";
  const scoreBgColor = result
    ? result.score >= 80
      ? "bg-green-100"
      : result.score >= 50
      ? "bg-yellow-100"
      : "bg-red-100"
    : "";

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 pb-8 bg-black/40 overflow-y-auto">
      <div className="bg-[--background] rounded-xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">

        <div className="flex items-center justify-between px-5 py-4 border-b border-[--border] sticky top-0 bg-[--background] z-10">
          <div className="flex items-center gap-2">
            <Target size={18} className="text-[--primary-color]" />
            <h2 className="text-lg font-semibold">ATS Optimizer</h2>
          </div>
          <button onClick={onClose} className="text-[--muted-foreground] hover:text-[--foreground] p-1">
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4 max-h-[70vh] overflow-y-auto">
          {/* Job Description Input */}
          <div className="space-y-2">
            <Label htmlFor="jd">Job Description (optional)</Label>
            <Textarea
              id="jd"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste a job description for targeted ATS analysis..."
              className="min-h-[80px]"
            />
          </div>

          <Button onClick={handleAnalyze} disabled={loading} className="w-full">
            {loading ? (
              <>
                <Loader2 size={14} className="mr-1 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Search size={14} className="mr-1" />
                Analyze Resume for ATS
              </>
            )}
          </Button>

          {/* Results */}
          {result && (
            <div className="space-y-4">
              {/* Score */}
              <div className="rounded-lg border border-[--border] p-4 text-center">
                <div className="text-xs text-[--muted-foreground] uppercase tracking-wider mb-1">
                  ATS Compatibility Score
                </div>
                <div className={`text-4xl font-bold ${scoreColor}`}>{result.score}</div>
                <div className="mt-2 h-2 rounded-full bg-[--muted] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      result.score >= 80
                        ? "bg-green-500"
                        : result.score >= 50
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${result.score}%` }}
                  />
                </div>
              </div>

              {/* Keywords Found */}
              {result.keywordsFound.length > 0 && (
                <Section icon={<CheckCircle2 size={14} className="text-green-600" />} title="Keywords Found">
                  <div className="flex flex-wrap gap-1.5">
                    {result.keywordsFound.map((kw, i) => (
                      <span key={i} className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full border border-green-200">
                        {kw}
                      </span>
                    ))}
                  </div>
                </Section>
              )}

              {/* Keywords Missing */}
              {result.keywordsMissing.length > 0 && (
                <Section icon={<AlertTriangle size={14} className="text-red-500" />} title="Keywords Missing">
                  <div className="flex flex-wrap gap-1.5">
                    {result.keywordsMissing.map((kw, i) => (
                      <span key={i} className="inline-flex items-center gap-1 text-xs bg-red-50 text-red-700 px-2 py-0.5 rounded-full border border-red-200">
                        {kw}
                        <button onClick={() => handleAddMissingKeyword(kw)} className="hover:text-red-900">
                          <PlusCircle size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                  <p className="text-[10px] text-[--muted-foreground] mt-1">
                    Click the + icon to add a missing keyword to your Skills section.
                  </p>
                </Section>
              )}

              {/* Keyword Density */}
              {result.keywordDensity.length > 0 && (
                <Section icon={<ListChecks size={14} className="text-yellow-600" />} title="Keyword Frequency">
                  <ul className="space-y-1">
                    {result.keywordDensity.map((item, i) => (
                      <li key={i} className="text-xs text-[--muted-foreground] flex gap-2">
                        <span className="text-yellow-600 mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Section>
              )}

              {/* Suggestions */}
              {result.suggestions.length > 0 && (
                <Section icon={<Lightbulb size={14} className="text-blue-600" />} title="Suggestions">
                  <ul className="space-y-1.5">
                    {result.suggestions.map((s, i) => (
                      <li key={i} className="text-xs text-[--foreground] flex gap-2">
                        <span className="text-blue-600 font-medium mt-0.5">{i + 1}.</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </Section>
              )}

              {/* Formatting Tips */}
              {result.formattingTips.length > 0 && (
                <Section icon={<ListChecks size={14} className="text-purple-600" />} title="Formatting Tips">
                  <ul className="space-y-1">
                    {result.formattingTips.map((tip, i) => (
                      <li key={i} className="text-xs text-[--muted-foreground] flex gap-2">
                        <span className="text-purple-600 mt-0.5">→</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </Section>
              )}

              <Button variant="secondary" onClick={handleAnalyze} disabled={loading} className="w-full">
                <Search size={14} className="mr-1" />
                Re-analyze
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-[--border] p-3 space-y-2">
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[--muted-foreground]">
        {icon}
        {title}
      </div>
      {children}
    </div>
  );
}
