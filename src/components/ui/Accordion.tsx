"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionContextType {
  openItems: Set<string>;
  toggle: (value: string) => void;
}

const AccordionContext = createContext<AccordionContextType>({
  openItems: new Set(),
  toggle: () => {},
});

export function Accordion({
  children,
  defaultOpen = [],
}: {
  children: ReactNode;
  defaultOpen?: string[];
}) {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set(defaultOpen));

  const toggle = useCallback((value: string) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(value)) {
        next.delete(value);
      } else {
        next.add(value);
      }
      return next;
    });
  }, []);

  return (
    <AccordionContext.Provider value={{ openItems, toggle }}>
      <div className="space-y-1">{children}</div>
    </AccordionContext.Provider>
  );
}

export function AccordionItem({
  value,
  children,
}: {
  value: string;
  children: ReactNode;
}) {
  return <div className="rounded-lg border border-[--border] overflow-hidden">{children}</div>;
}

export function AccordionTrigger({
  value,
  icon,
  title,
  count,
}: {
  value: string;
  icon: ReactNode;
  title: string;
  count?: number;
}) {
  const { openItems, toggle } = useContext(AccordionContext);
  const isOpen = openItems.has(value);

  return (
    <button
      onClick={() => toggle(value)}
      className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-medium bg-[--background] hover:bg-[--muted] transition-colors"
    >
      <div className="flex items-center gap-2">
        <span className="text-[--muted-foreground]">{icon}</span>
        <span>{title}</span>
      </div>
      <div className="flex items-center gap-2">
        {count !== undefined && (
          <span className="text-[10px] text-[--muted-foreground] bg-[--muted] px-1.5 py-0.5 rounded-full">
            {count}
          </span>
        )}
        <ChevronDown
          size={14}
          className={cn(
            "text-[--muted-foreground] transition-transform",
            isOpen && "rotate-180"
          )}
        />
      </div>
    </button>
  );
}

export function AccordionContent({ value, children }: { value: string; children: ReactNode }) {
  const { openItems } = useContext(AccordionContext);
  const isOpen = openItems.has(value);

  return (
    <div className={cn(isOpen ? "block" : "hidden")}>
      <div className="px-3 py-2 border-t border-[--border] bg-[--background]">{children}</div>
    </div>
  );
}