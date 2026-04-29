"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

interface MonthYearPickerProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function MonthYearPicker({ value, onChange, disabled }: MonthYearPickerProps) {
  const currentYear = new Date().getFullYear();
  const MIN_YEAR = currentYear - 70;
  const MAX_YEAR = currentYear + 6;

  const [open, setOpen] = useState(false);
  const [editYear, setEditYear] = useState(false);
  const [yearInput, setYearInput] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const yearInputRef = useRef<HTMLInputElement>(null);

  const [yearStr, monthStr] = value ? value.split("-") : ["", ""];
  const selectedYear = yearStr ? parseInt(yearStr, 10) : currentYear;
  const selectedMonth = monthStr ? parseInt(monthStr, 10) : 0;
  const [viewYear, setViewYear] = useState(selectedYear);

  useEffect(() => {
    if (open) {
      setViewYear(selectedYear);
      setEditYear(false);
      setYearInput("");
    }
  }, [open, selectedYear]);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  useEffect(() => {
    if (editYear && yearInputRef.current) {
      yearInputRef.current.focus();
      yearInputRef.current.select();
    }
  }, [editYear]);

  const handleYearPrev = () => {
    setViewYear((y) => Math.max(MIN_YEAR, y - 1));
  };

  const handleYearNext = () => {
    setViewYear((y) => Math.min(MAX_YEAR, y + 1));
  };

  const handleYearClick = () => {
    setYearInput(String(viewYear));
    setEditYear(true);
  };

  const handleYearSubmit = () => {
    const y = parseInt(yearInput, 10);
    if (!isNaN(y) && y >= MIN_YEAR && y <= MAX_YEAR) {
      setViewYear(y);
    }
    setEditYear(false);
  };

  const handleYearKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleYearSubmit();
    if (e.key === "Escape") setEditYear(false);
  };

  const handleMonth = (m: number) => {
    const monthPadded = String(m).padStart(2, "0");
    onChange(`${viewYear}-${monthPadded}`);
    setOpen(false);
  };

  const handleClear = () => {
    onChange("");
    setOpen(false);
  };

  const formatDisplay = () => {
    if (!value) return "Select";
    const m = parseInt(monthStr, 10);
    return `${MONTHS[m - 1] || "???"} ${yearStr}`;
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => !disabled && setOpen((o) => !o)}
        className="flex items-center gap-1.5 w-full rounded-md border border-[--border] bg-[--background] px-3 py-2 text-sm text-[--foreground] hover:bg-[--muted] transition-colors disabled:opacity-50"
      >
        <span className="flex-1 text-left">{formatDisplay()}</span>
        <ChevronDown size={14} className="text-[--muted-foreground]" />
      </button>

      {open && (
        <div className="absolute top-full mt-1 left-0 z-50 w-64 rounded-xl border border-[--border] bg-[--background] shadow-xl p-3 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleYearPrev}
              disabled={viewYear <= MIN_YEAR}
              className="p-1 rounded hover:bg-[--muted] text-[--muted-foreground] hover:text-[--foreground] transition-colors disabled:opacity-30"
            >
              <ChevronLeft size={16} />
            </button>
            {editYear ? (
              <input
                ref={yearInputRef}
                type="text"
                inputMode="numeric"
                value={yearInput}
                onChange={(e) => setYearInput(e.target.value.replace(/\D/g, ""))}
                onBlur={handleYearSubmit}
                onKeyDown={handleYearKeyDown}
                className="w-20 text-center text-sm font-semibold bg-[--muted] rounded px-1 py-0.5 outline-none focus:ring-1 focus:ring-[--primary-color]"
              />
            ) : (
              <button
                type="button"
                onClick={handleYearClick}
                className="text-sm font-semibold px-2 py-0.5 rounded hover:bg-[--muted] transition-colors tabular-nums cursor-pointer"
              >
                {viewYear}
              </button>
            )}
            <button
              type="button"
              onClick={handleYearNext}
              disabled={viewYear >= MAX_YEAR}
              className="p-1 rounded hover:bg-[--muted] text-[--muted-foreground] hover:text-[--foreground] transition-colors disabled:opacity-30"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {MONTHS.map((name, i) => {
              const m = i + 1;
              const isSelected = value && m === selectedMonth && viewYear === selectedYear;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleMonth(m)}
                  className={`w-[calc(25%-6px)] py-1.5 rounded-md text-xs font-medium transition-colors ${
                    isSelected
                      ? "bg-[--primary-color] text-white"
                      : "text-[--muted-foreground] hover:text-[--foreground] hover:bg-[--muted]"
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>

          {value && (
            <button
              type="button"
              onClick={handleClear}
              className="text-[10px] text-[--muted-foreground] hover:text-red-500 transition-colors"
            >
              Clear
            </button>
          )}
        </div>
      )}
    </div>
  );
}