import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="text-center space-y-6 max-w-2xl">
        <h1 className="text-5xl font-bold tracking-tight">
          Fol<span className="text-[--primary-color]">io</span>
        </h1>
        <p className="text-lg text-[--muted-foreground]">
          Build beautiful, professional resumes. Choose from 5 distinct
          templates, leverage AI to refine your content, and export to PDF or
          DOCX.
        </p>
        <Link
          href="/editor"
          className="inline-flex h-12 items-center justify-center rounded-md bg-[--primary-color] px-8 text-sm font-medium text-[--primary-foreground] shadow transition-colors hover:opacity-90"
        >
          Create Your Resume
        </Link>
      </div>
    </main>
  );
}