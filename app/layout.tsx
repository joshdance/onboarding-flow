import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Onboarding Flow Prototype",
  description: "Simple onboarding flow prototype"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-4 py-12">
          {children}
        </main>
      </body>
    </html>
  );
}
