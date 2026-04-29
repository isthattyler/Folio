"use client";

import { ResumePreview } from "@/components/preview/ResumePreview";
import { useResumeStore } from "@/lib/store/resumeStore";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export default function PreviewPage() {
  const settings = useResumeStore((s) => s.data.settings);

  return (
    <div className="min-h-screen bg-[--muted]">
      <div className="flex items-center justify-between px-6 h-14 border-b border-[--border] bg-[--background] no-print">
        <Link href="/" className="font-bold text-lg">
          Fol<span className="text-[--primary-color]">io</span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <span className="text-sm text-[--muted-foreground] capitalize">{settings.template}</span>
          <Link href="/editor">
            <Button size="sm" variant="secondary">
              Back to Editor
            </Button>
          </Link>
        </div>
      </div>
      <div className="flex justify-center p-8">
        <div className="shadow-2xl bg-white border border-gray-200" style={{ width: 210 }}>
          <div
            data-theme="light"
            className="text-[--foreground]"
            style={{
              fontFamily: `var(--font-${settings.font})`,
              "--primary-color": settings.primaryColor,
            } as React.CSSProperties}
          >
            <ResumePreview />
          </div>
        </div>
      </div>
    </div>
  );
}
