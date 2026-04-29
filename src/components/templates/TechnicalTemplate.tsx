"use client";

import type { ResumeData } from "@/types/resume";
import { formatDateRange } from "@/lib/utils";

export function TechnicalTemplate({ data }: { data: ResumeData }) {
  const { profile, summary, experience, education, skills, projects, certifications } = data;

  return (
    <div
      className="page-a4 bg-white text-[12px] leading-snug"
      style={{ fontFamily: "var(--font-mono)" }}
    >
      {/* Header */}
      <div className="border-b-2 border-[--foreground] pb-3 mb-5">
        <h1 className="text-[24px] font-bold">{profile.fullName || "Your Name"}</h1>
        <div className="text-[10px] text-[--muted-foreground] mt-1">
          {[profile.email, profile.phone, profile.location].filter(Boolean).join(" / ")}
        </div>
        <div className="text-[10px] text-[--muted-foreground]">
          {[profile.website, profile.github, profile.linkedin].filter(Boolean).join(" / ")}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-5">
          <div className="text-[10px] font-bold uppercase mb-1">{"// "} Summary</div>
          <p className="text-[11px] text-justify">{summary}</p>
        </div>
      )}

      {/* Skills */}
      {skills.categories.some((c) => c.items.length > 0) && (
        <div className="mb-5">
          <div className="text-[10px] font-bold uppercase mb-2">{"// "} Skills</div>
          <div className="grid grid-cols-2 gap-2">
            {skills.categories.filter((c) => c.items.length > 0).map((cat, i) => (
              <div key={i} className="border border-[--border] p-2 rounded">
                <div className="text-[10px] font-bold text-[--primary-color] mb-1">
                  $ {cat.name}
                </div>
                <div className="flex flex-wrap gap-1">
                  {cat.items.map((item, j) => (
                    <span key={j} className="bg-[--muted] px-1.5 py-0.5 text-[10px] rounded">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-5">
          <div className="text-[10px] font-bold uppercase mb-2">{"// "} Experience</div>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-3 pl-3 border-l-2 border-[--border]">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold">{exp.title}</span>
                  {exp.company && <span className="text-[--muted-foreground]"> @ {exp.company}</span>}
                </div>
                <span className="text-[10px] text-[--muted-foreground] whitespace-nowrap ml-2">
                  {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                </span>
              </div>
              {exp.location && (
                <div className="text-[10px] text-[--muted-foreground]">{exp.location}</div>
              )}
              {exp.description && (
                <ul className="mt-1 text-[11px] space-y-0.5">
                  {exp.description.split("\n").filter(Boolean).map((bullet, i) => (
                    <li key={i} className="flex gap-1">
                      <span className="text-[--muted-foreground]">$</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-5">
          <div className="text-[10px] font-bold uppercase mb-2">{"// "} Projects</div>
          {projects.map((proj) => (
            <div key={proj.id} className="mb-3 border border-[--border] p-2 rounded">
              <div className="flex justify-between items-center">
                <span className="font-bold">{proj.name}</span>
                {proj.link && (
                  <a href={proj.link} className="text-[10px] text-[--primary-color]">{proj.link}</a>
                )}
              </div>
              {proj.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1">
                  {proj.technologies.map((tech, j) => (
                    <span key={j} className="bg-[--primary-color]/10 text-[--primary-color] px-1.5 py-0.5 text-[9px] rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              {proj.description && (
                <p className="text-[11px] mt-1 text-[--muted-foreground]">{proj.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education & Certifications side by side */}
      <div className="grid grid-cols-2 gap-4">
        {education.length > 0 && (
          <div>
            <div className="text-[10px] font-bold uppercase mb-2">{"// "} Education</div>
            {education.map((edu) => (
              <div key={edu.id} className="mb-2">
                <div className="font-bold text-[11px]">{edu.degree}</div>
                {edu.field && <div className="text-[10px] text-[--muted-foreground]">{edu.field}</div>}
                <div className="text-[10px] text-[--muted-foreground]">
                  {edu.institution}
                  <span className="ml-1">
                    [{formatDateRange(edu.startDate, edu.endDate, edu.current)}]
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {certifications.length > 0 && (
          <div>
            <div className="text-[10px] font-bold uppercase mb-2">{"// "} Certifications</div>
            {certifications.map((cert) => (
              <div key={cert.id} className="mb-1.5 text-[11px]">
                <div className="font-bold">{cert.name}</div>
                {cert.issuer && <div className="text-[10px] text-[--muted-foreground]">{cert.issuer}</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
