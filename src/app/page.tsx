import Link from "next/link";
import { Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center px-6 py-16">
      <div className="border-border bg-card w-full max-w-xl rounded-xl border p-8 shadow-sm">
        <div className="bg-secondary text-secondary-foreground mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium">
          <Activity className="size-3.5" />
          <span>Milestone 2 · Auth &amp; Database Schema</span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight">Ping-Chi</h1>
        <p className="text-muted-foreground mt-2 text-base">
          Automated API Health &amp; Speed Monitor. Catch crashes and slowdowns
          early with smart, no-spam alerts.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/dashboard">Open Dashboard</Link>
          </Button>
          <Button variant="outline" asChild>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Architecture Docs
            </a>
          </Button>
        </div>
      </div>
    </main>
  );
}
