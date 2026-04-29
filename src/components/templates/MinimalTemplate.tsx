"use client";

import type { ResumeData } from "@/types/resume";
import { formatDateRange } from "@/lib/utils";

export function MinimalTemplate({ data }: { data: ResumeData }) {
  const { profile, summary, experience, education, skills, projects, certifications } = data;

  return (
    <div
      className="page-a4 bg-white text-[12px] leading-relaxed"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      {/* Simple Header */}
      <div className="mb-8">
        <h1 className="text-[26px] font-light tracking-wide">{profile.fullName || "Your Name"}</h1>
        <div className="h-px w-12 bg-[--muted-foreground] my-3" />
        <p className="text-[11px] text-[--muted-foreground]">
          {[profile.email, profile.phone, profile.location].filter(Boolean).join(" · ")}
        </p>
        <p className="text-[11px] text-[--muted-foreground]">
          {[profile.website, profile.linkedin, profile.github].filter(Boolean).join(" · ")}
        </p>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-6">
          <p className="text-[12px] leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          {experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <span className="font-medium">{exp.title}</span>
                <span className="text-[10px] text-[--muted-foreground]">
                  {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                </span>
              </div>
              <div className="text-[11px] text-[--muted-foreground]">
                {exp.company}{exp.location ? `, ${exp.location}` : ""}
              </div>
              {exp.description && (
                <div className="mt-1 text-[11.5px] text-[--foreground]">
                  {exp.description.split("\n").filter(Boolean).map((bullet, i) => (
                    <div key={i} className="flex gap-2">
                      <span className="text-[--muted-foreground]">—</span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-6">
          {education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between">
                <span className="font-medium">{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</span>
                <span className="text-[10px] text-[--muted-foreground]">
                  {formatDateRange(edu.startDate, edu.endDate, edu.current)}
                </span>
              </div>
              <div className="text-[11px] text-[--muted-foreground]">
                {edu.institution}{edu.location ? `, ${edu.location}` : ""}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills & Projects Side by side */}
      <div className="grid grid-cols-2 gap-8 mb-6">
        {skills.categories.some((c) => c.items.length > 0) && (
          <div>
            <div className="text-[9px] font-bold uppercase tracking-widest text-[--muted-foreground] mb-2">
              Skills
            </div>
            {skills.categories.filter((c) => c.items.length > 0).map((cat, i) => (
              <div key={i} className="mb-1.5">
                <div className="text-[11px] font-medium">{cat.name}</div>
                <div className="text-[11px] text-[--muted-foreground]">{cat.items.join(", ")}</div>
              </div>
            ))}
          </div>
        )}

        {projects.length > 0 && (
          <div>
            <div className="text-[9px] font-bold uppercase tracking-widest text-[--muted-foreground] mb-2">
              Projects
            </div>
            {projects.map((proj) => (
              <div key={proj.id} className="mb-2">
                <div className="text-[11px] font-medium">{proj.name}</div>
                <div className="text-[10px] text-[--muted-foreground]">{proj.technologies.join(", ")}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Certifications */}
      {certifications.length > 0 && (
        <div>
          {certifications.map((cert) => (
            <div key={cert.id} className="text-[11px]">
              <span className="font-medium">{cert.name}</span>
              {cert.issuer && <span className="text-[--muted-foreground]"> — {cert.issuer}</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
