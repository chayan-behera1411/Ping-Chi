import { eq } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";
import { createDb } from "@/db";
import { checkLogs, incidents, monitors } from "@/db/schema";

const runDbTests = process.env.RUN_DB_INTEGRATION_TESTS === "true";

describe.runIf(runDbTests)("PostgreSQL schema integration", () => {
  const { db, close } = runDbTests
    ? createDb(process.env.DATABASE_URL)
    : { db: undefined, close: async () => {} };

  afterAll(async () => {
    await close();
  });

  it("cascade deletes linked check_logs and incidents when a monitor is deleted", async () => {
    if (!db) {
      throw new Error("Test database not initialized.");
    }

    const [createdMonitor] = await db
      .insert(monitors)
      .values({
        userId: "user_test_cascade",
        name: "Cascade Test API",
        url: "https://example.com/health",
        method: "GET",
        latencyThresholdMs: 1200,
        webhookUrl: "https://discord.com/api/webhooks/test/example",
        alertEmail: "alerts@example.com",
      })
      .returning();

    expect(createdMonitor).toBeDefined();

    await db.insert(checkLogs).values({
      monitorId: createdMonitor.id,
      statusCode: 200,
      latencyMs: 145,
      status: "UP",
    });

    await db.insert(incidents).values({
      monitorId: createdMonitor.id,
      type: "DOWN",
    });

    await db.delete(monitors).where(eq(monitors.id, createdMonitor.id));

    const remainingLogs = await db
      .select()
      .from(checkLogs)
      .where(eq(checkLogs.monitorId, createdMonitor.id));
    const remainingIncidents = await db
      .select()
      .from(incidents)
      .where(eq(incidents.monitorId, createdMonitor.id));

    expect(remainingLogs).toHaveLength(0);
    expect(remainingIncidents).toHaveLength(0);
  });
});
