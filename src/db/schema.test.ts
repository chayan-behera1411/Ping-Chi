import { getTableConfig } from "drizzle-orm/pg-core";
import { describe, expect, it } from "vitest";
import { checkLogs, incidents, monitors } from "@/db/schema";

describe("Drizzle MVP schema (3 tables only)", () => {
  it("defines monitors with Clerk user_id and no v2 columns", () => {
    const config = getTableConfig(monitors);
    const columnNames = config.columns.map((column) => column.name);

    expect(config.name).toBe("monitors");
    expect(columnNames).toEqual([
      "id",
      "user_id",
      "name",
      "url",
      "method",
      "latency_threshold_ms",
      "webhook_url",
      "alert_email",
      "current_status",
      "is_active",
      "created_at",
    ]);
    expect(columnNames).not.toContain("rollback_webhook_url");
    expect(columnNames).not.toContain("org_id");
  });

  it("defines check_logs with cascade delete and composite (monitor_id, checked_at) index", () => {
    const config = getTableConfig(checkLogs);
    const columnNames = config.columns.map((column) => column.name);

    expect(config.name).toBe("check_logs");
    expect(columnNames).toEqual([
      "id",
      "monitor_id",
      "status_code",
      "latency_ms",
      "status",
      "error_message",
      "checked_at",
    ]);

    expect(config.foreignKeys).toHaveLength(1);
    expect(config.foreignKeys[0]?.onDelete).toBe("cascade");

    const compositeIndex = config.indexes.find(
      (idx) => idx.config.name === "check_logs_monitor_id_checked_at_idx"
    );
    expect(compositeIndex).toBeDefined();
    expect(
      compositeIndex?.config.columns.map((col) =>
        "name" in col ? col.name : ""
      )
    ).toEqual(["monitor_id", "checked_at"]);
  });

  it("defines incidents with cascade delete on monitor_id", () => {
    const config = getTableConfig(incidents);
    const columnNames = config.columns.map((column) => column.name);

    expect(config.name).toBe("incidents");
    expect(columnNames).toEqual([
      "id",
      "monitor_id",
      "type",
      "started_at",
      "resolved_at",
    ]);

    expect(config.foreignKeys).toHaveLength(1);
    expect(config.foreignKeys[0]?.onDelete).toBe("cascade");
  });
});
