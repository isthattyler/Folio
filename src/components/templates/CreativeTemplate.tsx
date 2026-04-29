"use client";

import type { ResumeData } from "@/types/resume";
import { formatDateRange } from "@/lib/utils";

export function CreativeTemplate({ data }: { data: ResumeData }) {
  const { profile, summary, experience, education, skills, projects, certifications } = data;
  const color = "var(--primary-color)";

  return (
    <div className="flex text-[12.5px] leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
      {/* Sidebar */}
      <div
        className="w-[100mm] min-h-[297mm] p-6 text-white"
        style={{ backgroundColor: color }}
      >
        <h1 className="text-[28px] font-bold leading-tight mb-1">{profile.fullName || "Your Name"}</h1>
        <p className="text-[11px] opacity-80 mb-4">
          {[profile.title, profile.location].filter(Boolean).join(" · ")}
        </p>

        <div className="space-y-1 text-[11px] opacity-90 mb-6">
          {profile.email && <div>{profile.email}</div>}
          {profile.phone && <div>{profile.phone}</div>}
          {profile.website && <div>{profile.website}</div>}
          {profile.linkedin && <div>{profile.linkedin}</div>}
          {profile.github && <div>{profile.github}</div>}
        </div>

        {/* Skills */}
        {skills.categories.some((c) => c.items.length > 0) && (
          <div className="mb-6">
            <div className="text-[10px] font-bold uppercase tracking-widest opacity-70 mb-3">Skills</div>
            {skills.categories.filter((c) => c.items.length > 0).map((cat, i) => (
              <div key={i} className="mb-3">
                <div className="text-[11px] font-semibold mb-1">{cat.name}</div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((item, j) => (
                    <span
                      key={j}
                      className="px-2 py-0.5 rounded text-[10px] bg-white/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest opacity-70 mb-3">Education</div>
            {education.map((edu) => (
              <div key={edu.id} className="mb-3">
                <div className="text-[12px] font-semibold">{edu.degree}</div>
                {edu.field && <div className="text-[11px] opacity-80">{edu.field}</div>}
                <div className="text-[11px] opacity-80">
                  {edu.institution}
                  <span className="ml-2 opacity-70">
                    {formatDateRange(edu.startDate, edu.endDate, edu.current)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {/* Summary */}
        {summary && (
          <div className="mb-6">
            <div className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color }}>
              About
            </div>
            <p className="text-[12px]">{summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="mb-6">
            <div className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{ color }}>
              Experience
            </div>
            {experience.map((exp) => (
              <div key={exp.id} className="mb-4 relative pl-4 border-l-2" style={{ borderColor: color }}>
                <div className="absolute w-2 h-2 rounded-full -left-[5px] top-1.5" style={{ backgroundColor: color }} />
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="font-bold">{exp.title}</span>
                    {exp.company && <span className="text-[--muted-foreground]"> @ {exp.company}</span>}
                  </div>
                  <span className="text-[10px] text-[--muted-foreground] whitespace-nowrap ml-2">
                    {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                  </span>
                </div>
                {exp.description && (
                  <ul className="mt-1 list-disc list-inside text-[11.5px] space-y-0.5">
                    {exp.description.split("\n").filter(Boolean).map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div className="mb-6">
            <div className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{ color }}>
              Projects
            </div>
            {projects.map((proj) => (
              <div key={proj.id} className="mb-3">
                <div className="font-bold">{proj.name}</div>
                {proj.technologies.length > 0 && (
                  <div className="text-[10px] text-[--muted-foreground]">
                    {proj.technologies.join(" · ")}
                  </div>
                )}
                {proj.description && <p className="text-[11.5px] mt-0.5">{proj.description}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color }}>
              Certifications
            </div>
            {certifications.map((cert) => (
              <div key={cert.id} className="text-[11.5px] mb-1">
                <span className="font-medium">{cert.name}</span>
                {cert.issuer && <span className="text-[--muted-foreground]"> — {cert.issuer}</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
