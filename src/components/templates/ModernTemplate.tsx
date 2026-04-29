"use client";

import type { ResumeData } from "@/types/resume";
import { formatDateRange } from "@/lib/utils";

export function ModernTemplate({ data }: { data: ResumeData }) {
  const { profile, summary, experience, education, skills, projects, certifications } = data;

  return (
    <div
      className="page-a4 bg-white text-[13px] leading-relaxed"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      {/* Header */}
      <div className="flex items-start gap-6 mb-5">
        <div className="flex-1">
          <h1 className="text-[28px] font-bold tracking-tight">{profile.fullName || "Your Name"}</h1>
          <p className="text-[11px] text-[--muted-foreground] mt-1">
            {[profile.email, profile.phone, profile.location].filter(Boolean).join(" · ")}
          </p>
          <p className="text-[11px] text-[--muted-foreground]">
            {[profile.website, profile.linkedin, profile.github].filter(Boolean).join(" · ")}
          </p>
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-5">
          <div className="text-[11px] font-bold uppercase tracking-widest text-[--primary-color] mb-2">
            Summary
          </div>
          <p className="text-[12px] text-[--foreground]">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-5">
          <div className="text-[11px] font-bold uppercase tracking-widest text-[--primary-color] mb-2">
            Experience
          </div>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-semibold">{exp.title}</span>
                  {exp.company && <span className="text-[--muted-foreground]"> — {exp.company}</span>}
                </div>
                <span className="text-[11px] text-[--muted-foreground] whitespace-nowrap ml-2">
                  {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                </span>
              </div>
              {exp.location && (
                <div className="text-[11px] text-[--muted-foreground]">{exp.location}</div>
              )}
              {exp.description && (
                <ul className="mt-1 list-disc list-inside text-[12px] space-y-0.5">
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
          <div className="text-[11px] font-bold uppercase tracking-widest text-[--primary-color] mb-2">
            Education
          </div>
          {education.map((edu) => (
            <div key={edu.id} className="mb-2">
              <div className="flex justify-between">
                <div>
                  <span className="font-semibold">{edu.degree}</span>
                  {edu.field && <span> in {edu.field}</span>}
                  {edu.institution && <span className="text-[--muted-foreground]"> — {edu.institution}</span>}
                </div>
                <span className="text-[11px] text-[--muted-foreground] whitespace-nowrap ml-2">
                  {formatDateRange(edu.startDate, edu.endDate, edu.current)}
                </span>
              </div>
              {edu.location && (
                <div className="text-[11px] text-[--muted-foreground]">{edu.location}</div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.categories.some((c) => c.items.length > 0) && (
        <div className="mb-5">
          <div className="text-[11px] font-bold uppercase tracking-widest text-[--primary-color] mb-2">
            Skills
          </div>
          {skills.categories.filter((c) => c.items.length > 0).map((cat, i) => (
            <div key={i} className="mb-1 text-[12px]">
              <span className="font-medium">{cat.name}: </span>
              <span className="text-[--muted-foreground]">{cat.items.join(", ")}</span>
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-5">
          <div className="text-[11px] font-bold uppercase tracking-widest text-[--primary-color] mb-2">
            Projects
          </div>
          {projects.map((proj) => (
            <div key={proj.id} className="mb-2">
              <div className="flex justify-between">
                <span className="font-semibold">{proj.name}</span>
                {proj.link && (
                  <a href={proj.link} className="text-[11px] text-[--primary-color]">{proj.link}</a>
                )}
              </div>
              {proj.technologies.length > 0 && (
                <div className="text-[11px] text-[--muted-foreground]">{proj.technologies.join(" · ")}</div>
              )}
              {proj.description && (
                <p className="text-[12px] mt-0.5">{proj.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-[--primary-color] mb-2">
            Certifications
          </div>
          {certifications.map((cert) => (
            <div key={cert.id} className="mb-1 text-[12px]">
              <span className="font-medium">{cert.name}</span>
              {cert.issuer && <span className="text-[--muted-foreground]"> — {cert.issuer}</span>}
              {cert.date && <span className="text-[--muted-foreground]"> ({cert.date})</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
