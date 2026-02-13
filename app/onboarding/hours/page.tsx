"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function HoursPage() {
  const [hours, setHours] = useState("Mon-Fri: 9:00 AM - 5:00 PM");
  const router = useRouter();
  const searchParams = useSearchParams();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    params.set("hours", hours);
    router.push(`/onboarding/employees?${params.toString()}`);
  }

  return (
    <Card className="w-full max-w-xl space-y-4">
      <CardTitle>Onboarding Page 5: Company Hours</CardTitle>
      <CardDescription>Set your operating hours.</CardDescription>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="hours">Hours</Label>
          <Input id="hours" value={hours} onChange={(e) => setHours(e.target.value)} required />
        </div>

        <Button className="w-full" type="submit">
          Continue
        </Button>
      </form>
    </Card>
  );
}
