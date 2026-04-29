"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 h-14 border-b border-[--border] bg-[--background] no-print">
      <Link href="/" className="font-bold text-lg">
        Fol<span className="text-[--primary-color]">io</span>
      </Link>
      <div className="flex items-center gap-3">
        <ThemeToggle />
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