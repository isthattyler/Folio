"use client";

import { useState, type ReactNode } from "react";
import { X, Heart, Loader2, Sparkles, AlertCircle, CheckCircle2, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { checkResumeHealth } from "@/lib/ai/groq";
import { useResumeStore } from "@/lib/store/resumeStore";

interface HealthConfig {
  apiKey: string;
  model: "smart" | "fast";
}

interface HealthResult {
  score: number;
  sectionCompleteness: Array<{ section: string; status: "missing" | "basic" | "strong"; advice: string }>;
  actionVerbAnalysis: Array<{ bullet: string; hasWeakVerb: boolean; suggestion: string }>;
  quantificationAnalysis: Array<{ bullet: string; hasQuantification: boolean; suggestion: string }>;
  overallAdvice: string[];
}

interface ResumeHealthCheckProps {
  config: HealthConfig;
  onClose: () => void;
}

export function ResumeHealthCheck({ config, onClose }: ResumeHealthCheckProps) {
  const data = useResumeStore((s) => s.data);
  const [result, setResult] = useState<HealthResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await checkResumeHealth(
        { apiKey: config.apiKey, model: config.model },
        {
          fullName: data.profile.fullName,
          summary: data.summary,
          experience: data.experience.map((e) => ({
            title: e.title,
            company: e.company,
            description: e.description,
          })),
          education: data.education.map((e) => ({
            degree: e.degree,
            field: e.field,
            institution: e.institution,
          })),
          skills: data.skills.categories.flatMap((c) => c.items),
          projects: data.projects,
          certifications: data.certifications,
        }
      );
      setResult(res);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
    }
    setLoading(false);
  };

  const scoreColor = result
    ? result.score >= 80
      ? "text-green-600"
      : result.score >= 50
      ? "text-yellow-600"
      : "text-red-600"
    : "";

  const statusIcon = (status: string) => {
    if (status === "strong") return <CheckCircle2 size={14} className="text-green-600" />;
    if (status === "basic") return <AlertCircle size={14} className="text-yellow-500" />;
    return <AlertCircle size={14} className="text-red-500" />;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 pb-8 bg-black/40 overflow-y-auto">
      <div className="bg-[--background] rounded-xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[--border] sticky top-0 bg-[--background] z-10">
          <div className="flex items-center gap-2">
            <Heart size={18} className="text-[--primary-color]" />
            <h2 className="text-lg font-semibold">Resume Health Check</h2>
          </div>
          <button onClick={onClose} className="text-[--muted-foreground] hover:text-[--foreground] p-1">
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4 max-h-[70vh] overflow-y-auto">
          <p className="text-xs text-[--muted-foreground]">
            Get a 0-100 score across 7 sections, weak action verb detection, and quantification suggestions. No job description needed.
          </p>

          {error && <p className="text-xs text-red-600">{error}</p>}

          <Button onClick={handleAnalyze} disabled={loading} className="w-full">
            {loading ? (
              <>
                <Loader2 size={14} className="mr-1 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles size={14} className="mr-1" />
                Analyze Resume Health
              </>
            )}
          </Button>

          {result && (
            <div className="space-y-4">
              <div className="rounded-lg border border-[--border] p-4 text-center">
                <div className="text-xs text-[--muted-foreground] uppercase tracking-wider mb-1">
                  Overall Health Score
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

              {result.sectionCompleteness.length > 0 && (
                <Section icon={<CheckCircle2 size={14} className="text-blue-600" />} title="Section Analysis">
                  <div className="space-y-2">
                    {result.sectionCompleteness.map((sec, i) => (
                      <div key={i} className="flex items-start gap-2">
                        {statusIcon(sec.status)}
                        <div className="flex-1">
                          <span className="text-xs font-medium text-[--foreground]">{sec.section}</span>
                          <p className="text-[10px] text-[--muted-foreground] mt-0.5">{sec.advice}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Section>
              )}

              {result.actionVerbAnalysis.some((a) => a.hasWeakVerb) && (
                <Section icon={<AlertCircle size={14} className="text-yellow-500" />} title="Weak Action Verbs">
                  <div className="space-y-2">
                    {result.actionVerbAnalysis.filter((a) => a.hasWeakVerb).map((item, i) => (
                      <div key={i} className="text-xs">
                        <span className="text-red-600 truncate block">{item.bullet}</span>
                        <span className="text-[--muted-foreground] text-[10px]">→ {item.suggestion}</span>
                      </div>
                    ))}
                  </div>
                </Section>
              )}

              {result.quantificationAnalysis.filter((q) => !q.hasQuantification).length > 0 && (
                <Section icon={<TrendingUp size={14} className="text-purple-500" />} title="Quantification Opportunities">
                  <div className="space-y-2">
                    {result.quantificationAnalysis.filter((q) => !q.hasQuantification).map((item, i) => (
                      <div key={i} className="text-xs">
                        <span className="text-[--foreground] truncate block">{item.bullet}</span>
                        <span className="text-[--muted-foreground] text-[10px]">→ {item.suggestion}</span>
                      </div>
                    ))}
                  </div>
                </Section>
              )}

              {result.overallAdvice.length > 0 && (
                <Section icon={<Sparkles size={14} className="text-green-600" />} title="Top Improvements">
                  <ul className="space-y-1.5">
                    {result.overallAdvice.map((advice, i) => (
                      <li key={i} className="text-xs text-[--foreground] flex gap-2">
                        <span className="text-green-600 font-medium mt-0.5">{i + 1}.</span>
                        <span>{advice}</span>
                      </li>
                    ))}
                  </ul>
                </Section>
              )}

              <Button variant="secondary" onClick={handleAnalyze} disabled={loading} className="w-full">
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