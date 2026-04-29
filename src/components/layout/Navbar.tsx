"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 h-14 border-b border-[--border] no-print">
      <Link href="/" className="font-bold text-lg">
        Resume<span className="text-[--primary-color]">Forge</span>
      </Link>
      <div className="flex items-center gap-3">
        <Link href="/editor">
          <Button size="sm">Editor</Button>
        </Link>
        <Link href="/preview">
          <Button size="sm" variant="secondary">Preview</Button>
        </Link>
      </div>
    </nav>
  );
}
