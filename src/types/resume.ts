export type TemplateId = "modern" | "classic" | "minimal" | "creative" | "technical";
export type FontFamily = "sans" | "serif" | "mono";

export interface Profile {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
}

export interface Experience {
  id: string;
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
}

export interface SkillCategory {
  name: string;
  items: string[];
}

export interface Skills {
  categories: SkillCategory[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface Settings {
  template: TemplateId;
  primaryColor: string;
  font: FontFamily;
}

export interface ResumeData {
  profile: Profile;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skills;
  projects: Project[];
  certifications: Certification[];
  settings: Settings;
}

export const defaultResumeData: ResumeData = {
  profile: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
  },
  summary: "",
  experience: [],
  education: [],
  skills: {
    categories: [{ name: "Technical Skills", items: [] }],
  },
  projects: [],
  certifications: [],
  settings: {
    template: "modern",
    primaryColor: "#2563eb",
    font: "sans",
  },
};
