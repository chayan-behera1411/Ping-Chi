import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ClerkProvider,
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ping-Chi — Automated API Health & Speed Monitor",
  description:
    "Monitor HTTP/HTTPS endpoints for downtime and latency degradation with tiered Discord, Slack, and Resend alerts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="bg-background text-foreground min-h-screen font-sans antialiased">
          <header className="border-border bg-background/80 sticky top-0 z-10 border-b backdrop-blur">
            <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight"
              >
                <Activity className="size-4" />
                <span>Ping-Chi</span>
              </Link>

              <nav className="flex items-center gap-3">
                <Suspense fallback={<div className="h-8 w-24" />}>
                  <Show when="signed-out">
                    <SignInButton>
                      <Button variant="ghost" size="sm">
                        Sign In
                      </Button>
                    </SignInButton>
                    <SignUpButton>
                      <Button size="sm">Sign Up</Button>
                    </SignUpButton>
                  </Show>
                  <Show when="signed-in">
                    <Button variant="ghost" size="sm" asChild>
                      <Link href="/dashboard">Dashboard</Link>
                    </Button>
                    <UserButton />
                  </Show>
                </Suspense>
              </nav>
            </div>
          </header>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
