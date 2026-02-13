import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export default function LandingPage() {
  return (
    <Card className="w-full max-w-lg space-y-4 text-center">
      <CardTitle>The Landing Page</CardTitle>
      <CardDescription>Kick off onboarding in one click.</CardDescription>
      <Link href="/onboarding/checkout" className="block">
        <Button className="w-full">Sign up now</Button>
      </Link>
    </Card>
  );
}
