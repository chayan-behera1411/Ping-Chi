import { clerkMiddleware } from "@clerk/nextjs/server";
import { isDashboardRoute } from "@/lib/route-guards";

export default clerkMiddleware(async (auth, req) => {
  if (isDashboardRoute(req.nextUrl.pathname)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals, static files, and /api/cron/check (protected by CRON_SECRET)
    "/((?!_next|api/cron/check|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api(?!/cron/check)|trpc)(.*)",
  ],
};
