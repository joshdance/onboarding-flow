"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CompanyPage() {
  const [companyName, setCompanyName] = useState("");
  const [companyUrl, setCompanyUrl] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    params.set("company", companyName);
    params.set("url", companyUrl);
    router.push(`/onboarding/hours?${params.toString()}`);
  }

  return (
    <Card className="w-full max-w-xl space-y-4">
      <CardTitle>Onboarding Page 4: Company Profile</CardTitle>
      <CardDescription>Enter your company name and URL.</CardDescription>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="company-name">Company name</Label>
          <Input
            id="company-name"
            placeholder="BrightSmile Dental"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="company-url">Company URL</Label>
          <Input
            id="company-url"
            placeholder="https://brightsmile.com"
            value={companyUrl}
            onChange={(e) => setCompanyUrl(e.target.value)}
            required
          />
        </div>

        <Button className="w-full" type="submit">
          Continue
        </Button>
      </form>
    </Card>
  );
}
