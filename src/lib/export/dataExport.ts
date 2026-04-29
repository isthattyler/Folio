import type { ResumeData } from "@/types/resume";

export function exportJSON(data: ResumeData) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  downloadBlob(blob, `${data.profile.fullName || "resume"}.json`);
}

export function exportYAML(data: ResumeData) {
  const yaml = jsonToYaml(data);
  const blob = new Blob([yaml], { type: "text/yaml" });
  downloadBlob(blob, `${data.profile.fullName || "resume"}.yaml`);
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function jsonToYaml(obj: unknown, indent = 0): string {
  const pad = "  ".repeat(indent);
  if (obj === null || obj === undefined) return "null\n";
  if (typeof obj === "string") {
    if (obj.includes("\n") || obj.includes(":") || obj.includes("#")) {
      return `"${obj.replace(/"/g, '\\"')}"\n`;
    }
    return `${obj}\n`;
  }
  if (typeof obj === "number" || typeof obj === "boolean") return `${obj}\n`;
  if (Array.isArray(obj)) {
    if (obj.length === 0) return "[]\n";
    let result = "";
    for (const item of obj) {
      if (typeof item === "object" && item !== null) {
        result += `${pad}- ${jsonToYaml(item, indent + 1).trimStart()}`;
      } else {
        result += `${pad}- ${jsonToYaml(item, indent + 1).trimStart()}`;
      }
    }
    return result;
  }
  if (typeof obj === "object") {
    const entries = Object.entries(obj as Record<string, unknown>);
    if (entries.length === 0) return "{}\n";
    let result = "";
    for (const [key, val] of entries) {
      if (val === "" || (Array.isArray(val) && val.length === 0) || (typeof val === "object" && val !== null && !Array.isArray(val) && Object.keys(val).length === 0)) {
        continue;
      }
      const valStr = jsonToYaml(val, indent + 1).trimEnd();
      result += `${pad}${key}: ${valStr}\n`;
    }
    return result;
  }
  return "";
}
