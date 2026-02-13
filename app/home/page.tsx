import Link from "next/link";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type SearchValue = string | string[] | undefined;

type HomePageProps = {
  searchParams?: Record<string, SearchValue>;
};

function readValue(value: SearchValue) {
  return Array.isArray(value) ? value[0] : value;
}

export default function HomePage({ searchParams = {} }: HomePageProps) {
  const company = readValue(searchParams.company);
  const url = readValue(searchParams.url);
  const hours = readValue(searchParams.hours);
  const employees = readValue(searchParams.employees);
  const templatesRaw = readValue(searchParams.templates);
  const templates = templatesRaw ? templatesRaw.split(",") : [];

  return (
    <Card className="w-full max-w-2xl space-y-5">
      <CardTitle>Home Page</CardTitle>
      <CardDescription>You finished onboarding. This is your app home.</CardDescription>

      <div className="space-y-2 text-sm">
        <p>
          <strong>Company:</strong> {company || "Not provided"}
        </p>
        <p>
          <strong>URL:</strong> {url || "Not provided"}
        </p>
        <p>
          <strong>Hours:</strong> {hours || "Not provided"}
        </p>
        <p>
          <strong>Employees:</strong> {employees || "Not provided"}
        </p>
        <p>
          <strong>Templates:</strong> {templates.length ? templates.join(", ") : "None selected"}
        </p>
      </div>

      <Link href="/" className="block">
        <Button variant="outline" className="w-full">
          Back to landing page
        </Button>
      </Link>
    </Card>
  );
}
