import type { ResumeData } from "@/types/resume";
import { defaultResumeData } from "@/types/resume";

export function importJSON(text: string): ResumeData {
  const parsed = JSON.parse(text);
  return validateResumeData(parsed);
}

export function importYAML(text: string): ResumeData {
  const parsed = yamlToJson(text);
  return validateResumeData(parsed);
}

function validateResumeData(obj: unknown): ResumeData {
  if (!obj || typeof obj !== "object") {
    throw new Error("Invalid resume data format");
  }
  const data = obj as Record<string, unknown>;
  return {
    profile: {
      fullName: String(data.profile?.fullName ?? ""),
      email: String(data.profile?.email ?? ""),
      phone: String(data.profile?.phone ?? ""),
      location: String(data.profile?.location ?? ""),
      website: String(data.profile?.website ?? ""),
      linkedin: String(data.profile?.linkedin ?? ""),
      github: String(data.profile?.github ?? ""),
    },
    summary: String(data.summary ?? ""),
    experience: Array.isArray(data.experience) ? data.experience.map(normalizeExp) : [],
    education: Array.isArray(data.education) ? data.education.map(normalizeEdu) : [],
    skills: {
      categories: Array.isArray((data.skills as any)?.categories) ? (data.skills as any).categories : [{ name: "Technical Skills", items: [] }],
    },
    projects: Array.isArray(data.projects) ? data.projects.map(normalizeProject) : [],
    certifications: Array.isArray(data.certifications) ? data.certifications.map(normalizeCert) : [],
    settings: {
      template: (["modern", "classic", "minimal", "creative", "technical"].includes((data.settings as any)?.template))
        ? (data.settings as any).template
        : defaultResumeData.settings.template,
      primaryColor: String((data.settings as any)?.primaryColor ?? defaultResumeData.settings.primaryColor),
      font: (["sans", "serif", "mono"].includes((data.settings as any)?.font))
        ? (data.settings as any).font
        : defaultResumeData.settings.font,
    },
  };
}

function normalizeExp(e: any) {
  return {
    id: e.id ?? `imp_${Math.random().toString(36).slice(2)}`,
    company: String(e.company ?? ""),
    title: String(e.title ?? ""),
    location: String(e.location ?? ""),
    startDate: String(e.startDate ?? ""),
    endDate: String(e.endDate ?? ""),
    current: Boolean(e.current),
    description: String(e.description ?? ""),
  };
}

function normalizeEdu(e: any) {
  return {
    id: e.id ?? `imp_${Math.random().toString(36).slice(2)}`,
    institution: String(e.institution ?? ""),
    degree: String(e.degree ?? ""),
    field: String(e.field ?? ""),
    location: String(e.location ?? ""),
    startDate: String(e.startDate ?? ""),
    endDate: String(e.endDate ?? ""),
    current: Boolean(e.current),
  };
}

function normalizeProject(p: any) {
  return {
    id: p.id ?? `imp_${Math.random().toString(36).slice(2)}`,
    name: String(p.name ?? ""),
    description: String(p.description ?? ""),
    technologies: Array.isArray(p.technologies) ? p.technologies.map(String) : [],
    link: String(p.link ?? ""),
  };
}

function normalizeCert(c: any) {
  return {
    id: c.id ?? `imp_${Math.random().toString(36).slice(2)}`,
    name: String(c.name ?? ""),
    issuer: String(c.issuer ?? ""),
    date: String(c.date ?? ""),
  };
}

function yamlToJson(yaml: string): Record<string, unknown> {
  const lines = yaml.split("\n");
  const result: Record<string, unknown> = {};
  const stack: { obj: Record<string, unknown>; indent: number; key: string }[] = [
    { obj: result, indent: -1, key: "" },
  ];
  let currentArray: unknown[] | null = null;
  let arrayKey = "";

  for (const line of lines) {
    const trimmed = line.trimEnd();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const indent = line.length - trimmed.length;
    const isArrayItem = trimmed.startsWith("- ");

    while (stack.length > 1 && stack[stack.length - 1].indent >= indent) {
      stack.pop();
    }

    if (isArrayItem) {
      const val = trimmed.slice(2).trim();
      if (!currentArray) {
        currentArray = [];
        const parent = stack[stack.length - 1];
        arrayKey = parent.key || "items";
        parent.obj[arrayKey] = currentArray;
      }
      if (val.includes(":")) {
        const colonIdx = val.indexOf(":");
        const subKey = val.slice(0, colonIdx).trim();
        const subVal = val.slice(colonIdx + 1).trim();
        const subObj: Record<string, unknown> = {};
        if (subVal) {
          subObj[subKey] = parseYamlValue(subVal);
        } else {
          stack.push({ obj: subObj, indent, key: subKey });
        }
        currentArray.push(subObj);
      } else {
        currentArray.push(parseYamlValue(val));
      }
    } else {
      const colonIdx = trimmed.indexOf(":");
      if (colonIdx === -1) continue;
      const key = trimmed.slice(0, colonIdx).trim();
      let val = trimmed.slice(colonIdx + 1).trim();
      currentArray = null;

      const parent = stack[stack.length - 1];
      if (!val) {
        const newObj: Record<string, unknown> = {};
        parent.obj[key] = newObj;
        stack.push({ obj: newObj, indent, key });
      } else {
        parent.obj[key] = parseYamlValue(val);
      }
    }
  }

  return result;
}

function parseYamlValue(val: string): unknown {
  if (val === "null") return null;
  if (val === "true") return true;
  if (val === "false") return false;
  if (/^-?\d+\.?\d*$/.test(val) && !isNaN(Number(val))) return Number(val);
  if (val.startsWith('"') && val.endsWith('"')) return val.slice(1, -1);
  return val;
}
