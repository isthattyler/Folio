"use client";

import { ResumePreview } from "@/components/preview/ResumePreview";
import { useResumeStore } from "@/lib/store/resumeStore";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function PreviewPage() {
  const settings = useResumeStore((s) => s.data.settings);

  return (
    <div className="min-h-screen bg-[--muted]">
      <div className="flex items-center justify-between px-6 h-14 border-b border-[--border] bg-white no-print">
        <Link href="/" className="font-bold text-lg">
          Resume<span className="text-[--primary-color]">Forge</span>
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-sm text-[--muted-foreground] capitalize">{settings.template}</span>
          <Link href="/editor">
            <Button size="sm" variant="secondary">
              Back to Editor
            </Button>
          </Link>
        </div>
      </div>
      <div className="flex justify-center p-8">
        <div className="shadow-2xl bg-white" style={{ width: 210 }}>
          <div
            style={{
              fontFamily: `var(--font-${settings.font})`,
              "--primary-color": settings.primaryColor,
              "--primary-foreground": "#ffffff",
              "--border": "#e5e5e5",
              "--muted": "#f5f5f5",
              "--muted-foreground": "#737373",
              "--foreground": "#0a0a0a",
              "--background": "#ffffff",
            } as React.CSSProperties}
          >
            <ResumePreview />
          </div>
        </div>
      </div>
    </div>
  );
}
