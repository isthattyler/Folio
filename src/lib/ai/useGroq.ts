"use client";

import { useState, useCallback } from "react";
import {
  testApiKey,
  enhanceBulletPoints,
  generateSummary,
  suggestSkills,
  optimizeForATS,
  generateCoverLetter,
  matchJobDescription,
  checkResumeHealth,
  type AIApi,
  type MODELS,
} from "@/lib/ai/groq";

interface UseGroqReturn {
  config: AIApi | null;
  setConfig: (config: AIApi | null) => void;
  hasKey: boolean;
  testKey: () => Promise<boolean>;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
  enhanceBulletPoints: (text: string) => Promise<string>;
  generateSummary: (data: { fullName: string; experience: string[]; skills: string[] }) => Promise<string>;
  suggestSkills: (jobTitle: string) => Promise<string[]>;
  optimizeForATS: (
    data: Parameters<typeof import("@/lib/ai/groq").optimizeForATS>[1],
    jobDescription?: string
  ) => Promise<Awaited<ReturnType<typeof import("@/lib/ai/groq").optimizeForATS>>>;
  generateCoverLetter: (
    data: Parameters<typeof import("@/lib/ai/groq").generateCoverLetter>[1],
    jobDescription: string,
    tone?: "formal" | "enthusiastic" | "concise"
  ) => Promise<string>;
  matchJobDescription: (
    data: Parameters<typeof import("@/lib/ai/groq").matchJobDescription>[1],
    jobDescription: string
  ) => Promise<Awaited<ReturnType<typeof import("@/lib/ai/groq").matchJobDescription>>>;
  checkResumeHealth: (
    data: Parameters<typeof import("@/lib/ai/groq").checkResumeHealth>[1]
  ) => Promise<Awaited<ReturnType<typeof import("@/lib/ai/groq").checkResumeHealth>>>;
}

let globalConfig: AIApi | null = null;
const listeners = new Set<(config: AIApi | null) => void>();

function notifyListeners() {
  listeners.forEach((fn) => fn(globalConfig));
}

export function useGroq(): UseGroqReturn {
  const [config, setConfigState] = useState<AIApi | null>(globalConfig);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setConfig = useCallback((newConfig: AIApi | null) => {
    globalConfig = newConfig;
    setConfigState(newConfig);
    notifyListeners();
  }, []);

  const testKey = useCallback(async () => {
    if (!config) return false;
    setIsLoading(true);
    setError(null);
    try {
      const valid = await testApiKey(config.apiKey);
      if (!valid) {
        setError("Invalid API key. Please check your Groq API key.");
      }
      return valid;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [config]);

  const clearError = useCallback(() => setError(null), []);

  const wrapCall = useCallback(async <T,>(fn: () => Promise<T>): Promise<T> => {
    if (!config) {
      setError("No API key configured");
      throw new Error("No API key configured");
    }
    setIsLoading(true);
    setError(null);
    try {
      const result = await fn();
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [config]);

  return {
    config,
    setConfig,
    hasKey: !!config,
    testKey,
    isLoading,
    error,
    clearError,
    enhanceBulletPoints: (text) => wrapCall(() => enhanceBulletPoints(config!, text)),
    generateSummary: (data) => wrapCall(() => generateSummary(config!, data)),
    suggestSkills: (jobTitle) => wrapCall(() => suggestSkills(config!, jobTitle)),
    optimizeForATS: (data, jobDescription) => wrapCall(() => optimizeForATS(config!, data, jobDescription)),
    generateCoverLetter: (data, jobDescription, tone) => wrapCall(() => generateCoverLetter(config!, data, jobDescription, tone)),
    matchJobDescription: (data, jobDescription) => wrapCall(() => matchJobDescription(config!, data, jobDescription)),
    checkResumeHealth: (data) => wrapCall(() => checkResumeHealth(config!, data)),
  };
}

export { MODELS };
