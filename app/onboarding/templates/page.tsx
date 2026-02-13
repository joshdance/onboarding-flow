"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const templateOptions = ["Front Office", "Back Office", "Hygienists", "Dental Marketing"];

export default function TemplatesPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const router = useRouter();

  const nextPath = useMemo(() => {
    const params = new URLSearchParams();
    params.set("templates", selected.join(","));
    return `/onboarding/company?${params.toString()}`;
  }, [selected]);

  return (
    <Card className="w-full max-w-xl space-y-4">
      <CardTitle>Onboarding Page 3: Checklist Templates</CardTitle>
      <CardDescription>Choose templates to import to your company.</CardDescription>

      <div className="space-y-3">
        {templateOptions.map((option) => {
          const checked = selected.includes(option);
          return (
            <label key={option} className="flex cursor-pointer items-center gap-3 rounded-md border p-3">
              <Checkbox
                checked={checked}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelected((prev) => [...prev, option]);
                    return;
                  }
                  setSelected((prev) => prev.filter((item) => item !== option));
                }}
              />
              <Label>{option}</Label>
            </label>
          );
        })}
      </div>

      <Button className="w-full" onClick={() => router.push(nextPath)}>
        Continue
      </Button>
    </Card>
  );
}
