export function isDashboardRoute(pathname: string): boolean {
  return pathname === "/dashboard" || pathname.startsWith("/dashboard/");
}

export function isCronRoute(pathname: string): boolean {
  return (
    pathname === "/api/cron/check" || pathname.startsWith("/api/cron/check/")
  );
}
