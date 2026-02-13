import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export default function CheckoutPage() {
  return (
    <Card className="w-full max-w-xl space-y-4">
      <CardTitle>Onboarding Page 1: Stripe Checkout</CardTitle>
      <CardDescription>Fake checkout UI for prototyping.</CardDescription>

      <div className="space-y-3 rounded-lg border bg-slate-50 p-4">
        <div className="flex justify-between text-sm">
          <span>Starter Plan</span>
          <span>$499 / month</span>
        </div>
        <div className="flex justify-between text-sm text-slate-600">
          <span>Setup Fee</span>
          <span>$299</span>
        </div>
        <div className="flex justify-between border-t pt-3 text-sm font-semibold">
          <span>Total Today</span>
          <span>$798</span>
        </div>
      </div>

      <Link href="/onboarding/schedule" className="block">
        <Button className="w-full">Pay and continue</Button>
      </Link>
    </Card>
  );
}
