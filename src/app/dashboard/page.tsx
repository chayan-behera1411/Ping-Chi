import { auth } from "@clerk/nextjs/server";
import { ShieldCheck } from "lucide-react";

export default async function DashboardPage() {
  const { userId } = await auth.protect();

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="border-border bg-card rounded-xl border p-8 shadow-sm">
        <div className="bg-secondary text-secondary-foreground mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium">
          <ShieldCheck className="size-3.5" />
          <span>Protected Route · Clerk Auth Active</span>
        </div>

        <h1 className="text-2xl font-semibold tracking-tight">
          Monitors Dashboard
        </h1>
        <p className="text-muted-foreground mt-2 text-sm">
          Signed in as Clerk user{" "}
          <code className="bg-muted rounded px-1.5 py-0.5 font-mono text-xs">
            {userId}
          </code>
          .
        </p>
        <p className="text-muted-foreground mt-4 text-sm">
          Your monitors overview, add/edit actions, and latency charts will be
          wired here in Milestone 4.
        </p>
      </div>
    </main>
  );
}
