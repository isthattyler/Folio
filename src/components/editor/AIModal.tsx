"use client";

import { useState } from "react";
import { X, Sparkles, Key, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { MODELS } from "@/lib/ai/groq";
import { useGroq } from "@/lib/ai/useGroq";
import type { AIApi } from "@/lib/ai/groq";

interface AIModalProps {
  config: AIApi | null;
  onClose: () => void;
}

export function AIModal({ config, onClose }: AIModalProps) {
  const { setConfig, testKey, isLoading, error, clearError } = useGroq();
  const [apiKey, setApiKey] = useState("");
  const [model, setModel] = useState<keyof typeof MODELS>("smart");

  const handleTestAndSave = async () => {
    const trimmed = apiKey.trim();
    if (!trimmed) {
      clearError();
      return;
    }
    if (!trimmed.startsWith("gsk_")) {
      clearError();
      return;
    }

    const valid = await testKey();
    if (!valid) return;

    setConfig({ apiKey: trimmed, model });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-[--background] rounded-xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[--border]">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-[--primary-color]" />
            <h2 className="text-lg font-semibold">AI Assistant</h2>
          </div>
          <button onClick={onClose} className="text-[--muted-foreground] hover:text-[--foreground] p-1">
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4">
          <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm text-blue-800 space-y-1">
            <p className="font-medium">Get your free Groq API key:</p>
            <ol className="list-decimal list-inside text-xs space-y-0.5 opacity-90">
              <li>
                Go to{" "}
                <a
                  href="https://console.groq.com/keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-medium"
                >
                  console.groq.com/keys
                </a>
              </li>
              <li>Create an account or sign in</li>
              <li>Click &ldquo;Create API Key&rdquo;</li>
              <li>
                Copy the key (starts with <code className="bg-blue-100 px-1 rounded">gsk_</code>)
              </li>
            </ol>
            <p className="text-xs mt-1">Your key is used only for this session and is never stored.</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="groq-key">API Key</Label>
            <Input
              id="groq-key"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="gsk_..."
            />
            {error && <p className="text-xs text-red-600">{error}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="groq-model">Model</Label>
            <Select
              id="groq-model"
              value={model}
              onChange={(e) => setModel(e.target.value as keyof typeof MODELS)}
            >
              <option value="smart">Llama 3.3 70B (Smarter, 32K output)</option>
              <option value="fast">Llama 3.1 8B (Faster, cheaper)</option>
            </Select>
          </div>

          <Button onClick={handleTestAndSave} disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader2 size={14} className="mr-1 animate-spin" />
                Testing key...
              </>
            ) : (
              <>
                <Sparkles size={14} className="mr-1" />
                Save Key
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
