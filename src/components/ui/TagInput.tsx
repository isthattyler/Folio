"use client";

import { useState, useRef, type KeyboardEvent, type ChangeEvent } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface TagInputProps {
  value: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
}

export function TagInput({ value, onChange, placeholder = "Type and press Enter" }: TagInputProps) {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const addTag = (tag: string) => {
    const trimmed = tag.trim();
    if (!trimmed) return;
    const normalized = value.map((t) => t.toLowerCase());
    if (normalized.includes(trimmed.toLowerCase())) return;
    onChange([...value, trimmed]);
  };

  const removeTag = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(input);
      setInput("");
    } else if (e.key === "Backspace" && !input && value.length > 0) {
      removeTag(value.length - 1);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val.includes(",")) {
      const parts = val.split(",");
      for (const part of parts.slice(0, -1)) {
        addTag(part);
      }
      setInput(parts[parts.length - 1]);
    } else {
      setInput(val);
    }
  };

  const handleContainerClick = () => {
    inputRef.current?.focus();
  };

  return (
    <div
      onClick={handleContainerClick}
      className={cn(
        "flex flex-wrap gap-1.5 rounded-md border border-[--border] bg-[--background] px-2.5 py-1.5",
        "min-h-[38px] cursor-text focus-within:ring-2 focus-within:ring-[--primary-color] focus-within:ring-offset-1"
      )}
    >
      {value.map((tag, i) => (
        <span
          key={`${tag}-${i}`}
          className="inline-flex items-center gap-1 rounded-md bg-[--primary-color]/10 text-[--primary-color] px-1.5 py-0.5 text-xs font-medium whitespace-nowrap"
        >
          {tag}
          <button
            onClick={(e) => {
              e.stopPropagation();
              removeTag(i);
            }}
            className="inline-flex hover:bg-[--primary-color]/20 rounded-sm p-0.5"
          >
            <X size={12} />
          </button>
        </span>
      ))}
      <input
        ref={inputRef}
        value={input}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={value.length === 0 ? placeholder : ""}
        className="flex-1 min-w-[80px] border-none outline-none bg-transparent text-sm py-0.5"
      />
    </div>
  );
}
