"use client";

import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Card, CardTitle } from "@/components/ui/Card";
import { useResumeStore } from "@/lib/store/resumeStore";

const fields = [
  { key: "fullName", label: "Full Name", placeholder: "Jane Doe" },
  { key: "email", label: "Email", placeholder: "jane@example.com", type: "email" },
  { key: "phone", label: "Phone", placeholder: "+1 (555) 123-4567" },
  { key: "location", label: "Location", placeholder: "San Francisco, CA" },
  { key: "website", label: "Website", placeholder: "https://janedoe.dev" },
  { key: "linkedin", label: "LinkedIn", placeholder: "linkedin.com/in/janedoe" },
  { key: "github", label: "GitHub", placeholder: "github.com/janedoe" },
] as const;

export function PersonalInfoForm() {
  const profile = useResumeStore((s) => s.data.profile);
  const updateProfile = useResumeStore((s) => s.updateProfile);

  return (
    <Card>
      <CardTitle>Personal Information</CardTitle>
      <div className="grid grid-cols-2 gap-3 mt-3">
        {fields.map((f) => (
          <div key={f.key} className={f.key === "fullName" ? "col-span-2" : ""}>
            <Label htmlFor={f.key}>{f.label}</Label>
            <Input
              id={f.key}
              value={profile[f.key]}
              onChange={(e) => updateProfile({ [f.key]: e.target.value })}
              placeholder={f.placeholder}
              type={(f as any).type || "text"}
            />
          </div>
        ))}
      </div>
    </Card>
  );
}
