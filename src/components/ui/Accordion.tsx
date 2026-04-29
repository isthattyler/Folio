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
      className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-medium bg-white hover:bg-[--muted] transition-colors"
    >
      <div className="flex items-center gap-2">
        <span className="text-[--muted-foreground]">{icon}</span>
        <span>{title}</span>
        {count !== undefined && count > 0 && (
          <span className="inline-flex items-center justify-center rounded-full bg-[--primary-color]/10 text-[--primary-color] text-[10px] font-semibold px-1.5 min-w-[18px] h-[18px]">
            {count}
          </span>
        )}
      </div>
      <ChevronDown
        size={14}
        className={cn(
          "text-[--muted-foreground] transition-transform duration-200",
          isOpen && "rotate-180"
        )}
      />
    </button>
  );
}

export function AccordionContent({
  value,
  children,
}: {
  value: string;
  children: ReactNode;
}) {
  const { openItems } = useContext(AccordionContext);
  const isOpen = openItems.has(value);

  return (
    <div
      className={cn(
        "grid transition-all duration-200 ease-in-out",
        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      )}
    >
      <div className="overflow-hidden">
        <div className="px-3 py-2 border-t border-[--border] bg-white">{children}</div>
      </div>
    </div>
  );
}
