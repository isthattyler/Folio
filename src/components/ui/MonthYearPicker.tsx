"use client";

import { Select } from "@/components/ui/Select";

interface MonthYearPickerProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const currentYear = new Date().getFullYear();
const years = Array.from({ length: currentYear - 1950 + 6 }, (_, i) => String(1950 + i));

export function MonthYearPicker({ value, onChange, disabled }: MonthYearPickerProps) {
  const [yearStr, monthStr] = value ? value.split("-") : ["", ""];
  const year = yearStr || "";
  const month = monthStr || "";

  const handleMonth = (m: string) => {
    const formatted = m ? `${year}-${m.padStart(2, "0")}` : "";
    onChange(formatted);
  };

  const handleYear = (y: string) => {
    const formatted = month ? `${y}-${month}` : "";
    onChange(formatted);
  };

  return (
    <div className="grid grid-cols-2 gap-2">
      <Select value={month} onChange={(e) => handleMonth(e.target.value)} disabled={disabled}>
        <option value="">Month</option>
        {MONTHS.map((name, i) => (
          <option key={i} value={String(i + 1).padStart(2, "0")}>
            {name}
          </option>
        ))}
      </Select>
      <Select value={year} onChange={(e) => handleYear(e.target.value)} disabled={disabled}>
        <option value="">Year</option>
        {years.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </Select>
    </div>
  );
}
