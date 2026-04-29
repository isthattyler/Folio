"use client";

import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { MonthYearPicker } from "@/components/ui/MonthYearPicker";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { useResumeStore } from "@/lib/store/resumeStore";

export function CertificationsForm() {
  const items = useResumeStore((s) => s.data.certifications);
  const add = useResumeStore((s) => s.addCertification);
  const update = useResumeStore((s) => s.updateCertification);
  const remove = useResumeStore((s) => s.removeCertification);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Certifications</CardTitle>
        <Button size="sm" onClick={add}>+ Add</Button>
      </CardHeader>
      <div className="space-y-4">
        {items.map((cert) => (
          <div key={cert.id} className="rounded border border-[--border] p-3 space-y-3">
            <div className="flex justify-between">
              <span className="text-xs font-medium text-[--muted-foreground">{cert.name || "New Certification"}</span>
              <Button variant="danger" size="sm" onClick={() => remove(cert.id)}>Remove</Button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label>Name</Label>
                <Input value={cert.name} onChange={(e) => update(cert.id, { name: e.target.value })} placeholder="Certification name" />
              </div>
              <div>
                <Label>Issuer</Label>
                <Input value={cert.issuer} onChange={(e) => update(cert.id, { issuer: e.target.value })} placeholder="Issuing org" />
              </div>
              <div>
                <Label>Date</Label>
                <MonthYearPicker value={cert.date} onChange={(v) => update(cert.id, { date: v })} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
