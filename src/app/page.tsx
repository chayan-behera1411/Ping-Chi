import { Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="bg-background text-foreground flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="border-border bg-card w-full max-w-xl rounded-xl border p-8 shadow-sm">
        <div className="bg-secondary text-secondary-foreground mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium">
          <Activity className="size-3.5" />
          <span>Milestone 1 · Scaffold &amp; Local Gate</span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight">Ping-Chi</h1>
        <p className="text-muted-foreground mt-2 text-base">
          Automated API Health &amp; Speed Monitor. Catch crashes and slowdowns
          early with smart, no-spam alerts.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button>Dashboard (Milestone 2)</Button>
          <Button variant="outline">View Docs</Button>
        </div>
      </div>
    </main>
  );
}
