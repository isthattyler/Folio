"use client";

import { useState } from "react";
import { X, Sparkles, Key, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { MODELS } from "@/lib/ai/groq";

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
  const [model, setModel] = useState<keyof typeof MODELS>(config?.model ?? "mixtral");
  const [error, setError] = useState("");

  const handleSave = () => {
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
    onSave({ apiKey: trimmed, model });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[--border]">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-[--primary-color]" />
            <h2 className="text-lg font-semibold">AI Assistant</h2>
          </div>
          <button onClick={onClose} className="text-[--muted-foreground] hover:text-[--foreground] p-1">
            <X size={18} />
          </button>
        </div>

        {config ? (
          <div className="px-5 py-4 space-y-4">
            <div className="rounded-lg bg-[--muted] p-3 space-y-2">
              <div className="flex items-center gap-2">
                <Key size={14} className="text-green-600" />
                <span className="text-sm font-medium text-green-700">API Key Active</span>
              </div>
              <p className="text-xs text-[--muted-foreground] font-mono">
                {config.apiKey.slice(0, 4)}••••••••••{config.apiKey.slice(-4)}
              </p>
              <p className="text-xs text-[--muted-foreground]">
                Model: <span className="font-medium">{MODELS[config.model]}</span>
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                onClick={() => {
                  setApiKey("");
                  setModel("mixtral");
                }}
                className="flex-1"
              >
                Change Key
              </Button>
              <Button variant="danger" onClick={onRemove} className="flex-1">
                <Trash2 size={14} className="mr-1" />
                Remove Key
              </Button>
            </div>
          </div>
        ) : (
          <div className="px-5 py-4 space-y-4">
            <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm text-blue-800 space-y-1">
              <p className="font-medium">Get your free Groq API key:</p>
              <ol className="list-decimal list-inside text-xs space-y-0.5 opacity-90">
                <li>Go to{" "}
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
                <li>Click "Create API Key"</li>
                <li>Copy the key (starts with <code className="bg-blue-100 px-1 rounded">gsk_</code>)</li>
              </ol>
              <p className="text-xs mt-1">
                Your key is used only for this session and is never stored.
              </p>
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
                <option value="mixtral">Mixtral 8x7B (Smarter)</option>
                <option value="llama">Llama 3 8B (Faster)</option>
              </Select>
            </div>

            <Button onClick={handleSave} className="w-full">
              <Sparkles size={14} className="mr-1" />
              Use AI
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
