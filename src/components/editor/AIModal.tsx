"use client";

import { useState } from "react";
import { X, Sparkles, Key, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { MODELS, testApiKey } from "@/lib/ai/groq";

interface AIConfig {
  apiKey: string;
  model: keyof typeof MODELS;
}

interface AIModalProps {
  config: AIConfig | null;
  onSave: (config: AIConfig) => void;
  onRemove: () => void;
  onClose: () => void;
}

export function AIModal({ config, onSave, onRemove, onClose }: AIModalProps) {
  const [apiKey, setApiKey] = useState(config?.apiKey ?? "");
  const [model, setModel] = useState<keyof typeof MODELS>(config?.model ?? "smart");
  const [error, setError] = useState("");
  const [testing, setTesting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const showInputForm = !config || isEditing;

  const handleTestAndSave = async () => {
    const trimmed = apiKey.trim();
    if (!trimmed) {
      setError("Please enter an API key");
      return;
    }
    if (!trimmed.startsWith("gsk_")) {
      setError("Invalid key format. Groq keys start with 'gsk_'");
      return;
    }

    setError("");
    setTesting(true);
    const valid = await testApiKey(trimmed);
    setTesting(false);

    if (!valid) {
      setError(
        "API key test failed. Make sure you've entered a valid Groq API key (starts with gsk_) and have access to the selected model."
      );
      return;
    }

    onSave({ apiKey: trimmed, model });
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

        {showInputForm ? (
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
                onChange={(e) => {
                  setApiKey(e.target.value);
                  setError("");
                }}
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

            <div className="flex gap-2">
              {isEditing && (
                <Button variant="secondary" onClick={() => setIsEditing(false)} className="flex-1">
                  Cancel
                </Button>
              )}
              <Button onClick={handleTestAndSave} disabled={testing} className="flex-1">
                {testing ? (
                  <>
                    <Loader2 size={14} className="mr-1 animate-spin" />
                    Testing key...
                  </>
                ) : (
                  <>
                    <Sparkles size={14} className="mr-1" />
                    {isEditing ? "Save Key" : "Use AI"}
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : (
          <div className="px-5 py-4 space-y-4">
            <div className="rounded-lg bg-[--muted] p-3 space-y-2">
              <div className="flex items-center gap-2">
                <Key size={14} className="text-green-600" />
                <span className="text-sm font-medium text-green-700">API Key Active</span>
              </div>
              <p className="text-xs text-[--muted-foreground] font-mono">
                {config!.apiKey.slice(0, 4)}&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;{config!.apiKey.slice(-4)}
              </p>
              <p className="text-xs text-[--muted-foreground]">
                Model: <span className="font-medium">{MODELS[config!.model]}</span>
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => setIsEditing(true)} className="flex-1">
                Change Key
              </Button>
              <Button variant="danger" onClick={onRemove} className="flex-1">
                <Trash2 size={14} className="mr-1" />
                Remove Key
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
