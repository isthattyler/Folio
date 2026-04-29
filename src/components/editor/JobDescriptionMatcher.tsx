"use client";

import { useState, type ReactNode } from "react";
import { X, Briefcase, Loader2, Sparkles, CheckCircle2, AlertTriangle, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { matchJobDescription } from "@/lib/ai/groq";
import { useResumeStore } from "@/lib/store/resumeStore";

interface MatcherConfig {
  apiKey: string;
  model: "smart" | "fast";
}

interface MatchResult {
  matchScore: number;
  matchedExperience: Array<{ index: number; relevance: string; strength: string }>;
  missingFromResume: string[];
  suggestions: string[];
  transferableSkills: string[];
}

interface JobDescriptionMatcherProps {
  config: MatcherConfig;
  onClose: () => void;
}

export function JobDescriptionMatcher({ config, onClose }: JobDescriptionMatcherProps) {
  const data = useResumeStore((s) => s.data);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<MatchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) {
      setError("Please paste a job description first");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await matchJobDescription(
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
        },
        jobDescription
      );
      setResult(res);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
    }
    setLoading(false);
  };

  const scoreColor = result
    ? result.matchScore >= 75
      ? "text-green-600"
      : result.matchScore >= 50
      ? "text-yellow-600"
      : "text-red-600"
    : "";

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 pb-8 bg-black/40 overflow-y-auto">
      <div className="bg-[--background] rounded-xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[--border] sticky top-0 bg-[--background] z-10">
          <div className="flex items-center gap-2">
            <Briefcase size={18} className="text-[--primary-color]" />
            <h2 className="text-lg font-semibold">Job Description Matcher</h2>
          </div>
          <button onClick={onClose} className="text-[--muted-foreground] hover:text-[--foreground] p-1">
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="space-y-2">
            <Label htmlFor="jd-matcher">Job Description</Label>
            <Textarea
              id="jd-matcher"
              value={jobDescription}
              onChange={(e) => { setJobDescription(e.target.value); setError(""); }}
              placeholder="Paste a job description to see how well your resume matches..."
              className="min-h-[100px]"
            />
          </div>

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
                Analyze Match
              </>
            )}
          </Button>

          {result && (
            <div className="space-y-4">
              <div className="rounded-lg border border-[--border] p-4 text-center">
                <div className="text-xs text-[--muted-foreground] uppercase tracking-wider mb-1">
                  Match Score
                </div>
                <div className={`text-4xl font-bold ${scoreColor}`}>{result.matchScore}</div>
                <div className="mt-2 h-2 rounded-full bg-[--muted] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      result.matchScore >= 75
                        ? "bg-green-500"
                        : result.matchScore >= 50
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${result.matchScore}%` }}
                  />
                </div>
              </div>

              {result.matchedExperience.length > 0 && (
                <Section icon={<CheckCircle2 size={14} className="text-green-600" />} title="Matched Experience">
                  <div className="space-y-2">
                    {result.matchedExperience.map((m, i) => (
                      <div key={i} className="text-xs">
                        <span className="font-medium text-[--foreground]">
                          {data.experience[m.index]?.title || `Role ${m.index}`}
                        </span>
                        <span className="text-[--muted-foreground]"> at {data.experience[m.index]?.company}</span>
                        <div className="mt-0.5 text-[--muted-foreground]">{m.relevance}</div>
                        <span className={`text-[10px] font-medium ${
                          m.strength === "Strong" ? "text-green-600" : m.strength === "Moderate" ? "text-yellow-600" : "text-red-500"
                        }`}>
                          {m.strength} match
                        </span>
                      </div>
                    ))}
                  </div>
                </Section>
              )}

              {result.missingFromResume.length > 0 && (
                <Section icon={<AlertTriangle size={14} className="text-red-500" />} title="Missing from Resume">
                  <div className="flex flex-wrap gap-1.5">
                    {result.missingFromResume.map((kw, i) => (
                      <span key={i} className="text-xs bg-red-50 text-red-700 px-2 py-0.5 rounded-full border border-red-200">
                        {kw}
                      </span>
                    ))}
                  </div>
                </Section>
              )}

              {result.transferableSkills.length > 0 && (
                <Section icon={<TrendingUp size={14} className="text-blue-500" />} title="Transferable Skills">
                  <div className="flex flex-wrap gap-1.5">
                    {result.transferableSkills.map((sk, i) => (
                      <span key={i} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200">
                        {sk}
                      </span>
                    ))}
                  </div>
                </Section>
              )}

              {result.suggestions.length > 0 && (
                <Section icon={<Sparkles size={14} className="text-purple-600" />} title="Suggestions">
                  <ul className="space-y-1.5">
                    {result.suggestions.map((s, i) => (
                      <li key={i} className="text-xs text-[--foreground] flex gap-2">
                        <span className="text-purple-600 font-medium mt-0.5">{i + 1}.</span>
                        <span>{s}</span>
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