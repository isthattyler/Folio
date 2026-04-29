"use client";

import type { ResumeData } from "@/types/resume";
import { formatDateRange } from "@/lib/utils";

export function ClassicTemplate({ data }: { data: ResumeData }) {
  const { profile, summary, experience, education, skills, projects, certifications } = data;

  return (
    <div
      className="page-a4 bg-white text-[12.5px] leading-relaxed"
      style={{ fontFamily: "var(--font-serif)" }}
    >
      {/* Centered Header */}
      <div className="text-center border-b-2 border-[--foreground] pb-3 mb-5">
        <h1 className="text-[30px] font-bold tracking-wide">{profile.fullName || "Your Name"}</h1>
        <p className="text-[11px] mt-1">
          {[profile.email, profile.phone, profile.location].filter(Boolean).join(" | ")}
        </p>
        <p className="text-[11px]">
          {[profile.website, profile.linkedin, profile.github].filter(Boolean).join(" | ")}
        </p>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-5">
          <div className="text-[11px] font-bold uppercase tracking-wider border-b border-[--border] pb-1 mb-2">
            Professional Summary
          </div>
          <p className="text-justify">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-5">
          <div className="text-[11px] font-bold uppercase tracking-wider border-b border-[--border] pb-1 mb-3">
            Experience
          </div>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold">{exp.title}</span>
                </div>
                <span className="text-[11px] italic whitespace-nowrap ml-2">
                  {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                </span>
              </div>
              <div className="italic text-[--muted-foreground]">
                {exp.company}{exp.location ? `, ${exp.location}` : ""}
              </div>
              {exp.description && (
                <ul className="mt-1 list-disc list-inside space-y-0.5">
                  {exp.description.split("\n").filter(Boolean).map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-5">
          <div className="text-[11px] font-bold uppercase tracking-wider border-b border-[--border] pb-1 mb-3">
            Education
          </div>
          {education.map((edu) => (
            <div key={edu.id} className="mb-2">
              <div className="flex justify-between">
                <div>
                  <span className="font-bold">{edu.degree}</span>
                  {edu.field && <span>, {edu.field}</span>}
                </div>
                <span className="text-[11px] italic whitespace-nowrap ml-2">
                  {formatDateRange(edu.startDate, edu.endDate, edu.current)}
                </span>
              </div>
              <div className="italic text-[--muted-foreground]">
                {edu.institution}{edu.location ? ` — ${edu.location}` : ""}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.categories.some((c) => c.items.length > 0) && (
        <div className="mb-5">
          <div className="text-[11px] font-bold uppercase tracking-wider border-b border-[--border] pb-1 mb-3">
            Skills
          </div>
          {skills.categories.filter((c) => c.items.length > 0).map((cat, i) => (
            <div key={i} className="mb-1">
              <span className="font-bold">{cat.name}: </span>
              <span>{cat.items.join(", ")}</span>
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-5">
          <div className="text-[11px] font-bold uppercase tracking-wider border-b border-[--border] pb-1 mb-3">
            Projects
          </div>
          {projects.map((proj) => (
            <div key={proj.id} className="mb-2">
              <div className="font-bold">{proj.name}</div>
              {proj.technologies.length > 0 && (
                <div className="text-[11px] italic text-[--muted-foreground]">
                  {proj.technologies.join(", ")}
                </div>
              )}
              {proj.description && <p className="mt-0.5">{proj.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider border-b border-[--border] pb-1 mb-3">
            Certifications
          </div>
          {certifications.map((cert) => (
            <div key={cert.id} className="mb-1">
              <span className="font-bold">{cert.name}</span>
              {cert.issuer && <span> — {cert.issuer}</span>}
              {cert.date && <span className="text-[--muted-foreground]"> ({cert.date})</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
