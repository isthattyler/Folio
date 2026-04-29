import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { ResumeData } from "@/types/resume";
import { defaultResumeData } from "@/types/resume";

interface ResumeStore {
  data: ResumeData;
  updateData: (data: Partial<ResumeData>) => void;
  updateProfile: (profile: Partial<ResumeData["profile"]>) => void;
  updateSettings: (settings: Partial<ResumeData["settings"]>) => void;
  setSummary: (summary: string) => void;
  addExperience: () => void;
  updateExperience: (id: string, exp: Partial<ResumeData["experience"][0]>) => void;
  removeExperience: (id: string) => void;
  reorderExperience: (fromIndex: number, toIndex: number) => void;
  addEducation: () => void;
  updateEducation: (id: string, edu: Partial<ResumeData["education"][0]>) => void;
  removeEducation: (id: string) => void;
  addSkillCategory: () => void;
  updateSkillCategory: (index: number, category: Partial<ResumeData["skills"]["categories"][0]>) => void;
  removeSkillCategory: (index: number) => void;
  addProject: () => void;
  updateProject: (id: string, project: Partial<ResumeData["projects"][0]>) => void;
  removeProject: (id: string) => void;
  addCertification: () => void;
  updateCertification: (id: string, cert: Partial<ResumeData["certifications"][0]>) => void;
  removeCertification: (id: string) => void;
  importData: (data: ResumeData) => void;
  resetData: () => void;
}

let idCounter = 0;
const genId = () => `id_${++idCounter}_${Date.now()}`;

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      data: { ...defaultResumeData },

      updateData: (partial) =>
        set((state) => ({ data: { ...state.data, ...partial } })),

      updateProfile: (profile) =>
        set((state) => ({
          data: { ...state.data, profile: { ...state.data.profile, ...profile } },
        })),

      updateSettings: (settings) =>
        set((state) => ({
          data: { ...state.data, settings: { ...state.data.settings, ...settings } },
        })),

      setSummary: (summary) =>
        set((state) => ({ data: { ...state.data, summary } })),

      addExperience: () =>
        set((state) => ({
          data: {
            ...state.data,
            experience: [
              ...state.data.experience,
              {
                id: genId(),
                company: "",
                title: "",
                location: "",
                startDate: "",
                endDate: "",
                current: false,
                description: "",
              },
            ],
          },
        })),

      updateExperience: (id, exp) =>
        set((state) => ({
          data: {
            ...state.data,
            experience: state.data.experience.map((e) =>
              e.id === id ? { ...e, ...exp } : e
            ),
          },
        })),

      removeExperience: (id) =>
        set((state) => ({
          data: {
            ...state.data,
            experience: state.data.experience.filter((e) => e.id !== id),
          },
        })),

      reorderExperience: (fromIndex, toIndex) =>
        set((state) => {
          const items = [...state.data.experience];
          const [moved] = items.splice(fromIndex, 1);
          items.splice(toIndex, 0, moved);
          return { data: { ...state.data, experience: items } };
        }),

      addEducation: () =>
        set((state) => ({
          data: {
            ...state.data,
            education: [
              ...state.data.education,
              {
                id: genId(),
                institution: "",
                degree: "",
                field: "",
                location: "",
                startDate: "",
                endDate: "",
                current: false,
              },
            ],
          },
        })),

      updateEducation: (id, edu) =>
        set((state) => ({
          data: {
            ...state.data,
            education: state.data.education.map((e) =>
              e.id === id ? { ...e, ...edu } : e
            ),
          },
        })),

      removeEducation: (id) =>
        set((state) => ({
          data: {
            ...state.data,
            education: state.data.education.filter((e) => e.id !== id),
          },
        })),

      addSkillCategory: () =>
        set((state) => ({
          data: {
            ...state.data,
            skills: {
              categories: [
                ...state.data.skills.categories,
                { name: "", items: [] },
              ],
            },
          },
        })),

      updateSkillCategory: (index, category) =>
        set((state) => {
          const categories = [...state.data.skills.categories];
          categories[index] = { ...categories[index], ...category };
          return {
            data: { ...state.data, skills: { categories } },
          };
        }),

      removeSkillCategory: (index) =>
        set((state) => ({
          data: {
            ...state.data,
            skills: {
              categories: state.data.skills.categories.filter((_, i) => i !== index),
            },
          },
        })),

      addProject: () =>
        set((state) => ({
          data: {
            ...state.data,
            projects: [
              ...state.data.projects,
              {
                id: genId(),
                name: "",
                description: "",
                technologies: [],
                link: "",
              },
            ],
          },
        })),

      updateProject: (id, project) =>
        set((state) => ({
          data: {
            ...state.data,
            projects: state.data.projects.map((p) =>
              p.id === id ? { ...p, ...project } : p
            ),
          },
        })),

      removeProject: (id) =>
        set((state) => ({
          data: {
            ...state.data,
            projects: state.data.projects.filter((p) => p.id !== id),
          },
        })),

      addCertification: () =>
        set((state) => ({
          data: {
            ...state.data,
            certifications: [
              ...state.data.certifications,
              { id: genId(), name: "", issuer: "", date: "" },
            ],
          },
        })),

      updateCertification: (id, cert) =>
        set((state) => ({
          data: {
            ...state.data,
            certifications: state.data.certifications.map((c) =>
              c.id === id ? { ...c, ...cert } : c
            ),
          },
        })),

      removeCertification: (id) =>
        set((state) => ({
          data: {
            ...state.data,
            certifications: state.data.certifications.filter((c) => c.id !== id),
          },
        })),

      importData: (data) => set({ data }),

      resetData: () => set({ data: { ...defaultResumeData } }),
    }),
    { name: "resume-forge-data", storage: createJSONStorage(() => sessionStorage) }
  )
);
