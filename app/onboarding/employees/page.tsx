"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState("Dr. Smith, Jane (Front Desk), Alex (Hygienist)");
  const router = useRouter();
  const searchParams = useSearchParams();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    params.set("employees", employees);
    router.push(`/home?${params.toString()}`);
  }

  return (
    <Card className="w-full max-w-xl space-y-4">
      <CardTitle>Onboarding Page 6: Employees</CardTitle>
      <CardDescription>Add your employees (comma-separated for prototype speed).</CardDescription>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="employees">Employees</Label>
          <Input
            id="employees"
            value={employees}
            onChange={(e) => setEmployees(e.target.value)}
            required
          />
        </div>

        <Button className="w-full" type="submit">
          Finish onboarding
        </Button>
      </form>
    </Card>
  );
}
