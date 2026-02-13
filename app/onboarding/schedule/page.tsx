import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

const slots = ["Mon 10:00 AM", "Mon 2:00 PM", "Tue 11:00 AM", "Wed 1:30 PM", "Thu 3:00 PM", "Fri 9:00 AM"];

export default function SchedulePage() {
  return (
    <Card className="w-full max-w-xl space-y-4">
      <CardTitle>Onboarding Page 2: Schedule Implementation Call</CardTitle>
      <CardDescription>Fake Cal.com-style scheduling interface.</CardDescription>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {slots.map((slot) => (
          <button key={slot} className="rounded-md border p-3 text-sm hover:bg-slate-50">
            {slot}
          </button>
        ))}
      </div>

      <Link href="/onboarding/templates" className="block">
        <Button className="w-full">Continue</Button>
      </Link>
    </Card>
  );
}
