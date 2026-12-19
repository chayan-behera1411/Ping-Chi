import { describe, expect, it } from "vitest";
import { isCronRoute, isDashboardRoute } from "@/lib/route-guards";

describe("route guards", () => {
  it("matches /dashboard and nested dashboard routes", () => {
    expect(isDashboardRoute("/dashboard")).toBe(true);
    expect(isDashboardRoute("/dashboard/monitors/123")).toBe(true);
  });

  it("leaves / and /api/cron/check outside dashboard protection", () => {
    expect(isDashboardRoute("/")).toBe(false);
    expect(isDashboardRoute("/api/cron/check")).toBe(false);
    expect(isDashboardRoute("/dashboard-public")).toBe(false);
  });

  it("identifies the cron check endpoint", () => {
    expect(isCronRoute("/api/cron/check")).toBe(true);
    expect(isCronRoute("/api/health")).toBe(false);
    expect(isCronRoute("/dashboard")).toBe(false);
  });
});
