import { relations } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const httpMethodEnum = pgEnum("http_method", ["GET", "POST"]);

export const monitorStatusEnum = pgEnum("monitor_status", [
  "UP",
  "DEGRADED",
  "DOWN",
]);

export const incidentTypeEnum = pgEnum("incident_type", ["DEGRADED", "DOWN"]);

export const monitors = pgTable(
  "monitors",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id").notNull(),
    name: text("name").notNull(),
    url: text("url").notNull(),
    method: httpMethodEnum("method").notNull().default("GET"),
    latencyThresholdMs: integer("latency_threshold_ms").notNull().default(1500),
    webhookUrl: text("webhook_url"),
    alertEmail: text("alert_email").notNull(),
    currentStatus: monitorStatusEnum("current_status").notNull().default("UP"),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("monitors_user_id_idx").on(table.userId)]
);

export const checkLogs = pgTable(
  "check_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    monitorId: uuid("monitor_id")
      .notNull()
      .references(() => monitors.id, { onDelete: "cascade" }),
    statusCode: integer("status_code"),
    latencyMs: integer("latency_ms").notNull(),
    status: monitorStatusEnum("status").notNull(),
    errorMessage: text("error_message"),
    checkedAt: timestamp("checked_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("check_logs_monitor_id_checked_at_idx").on(
      table.monitorId,
      table.checkedAt
    ),
  ]
);

export const incidents = pgTable(
  "incidents",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    monitorId: uuid("monitor_id")
      .notNull()
      .references(() => monitors.id, { onDelete: "cascade" }),
    type: incidentTypeEnum("type").notNull(),
    startedAt: timestamp("started_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    resolvedAt: timestamp("resolved_at", { withTimezone: true }),
  },
  (table) => [
    index("incidents_monitor_id_started_at_idx").on(
      table.monitorId,
      table.startedAt
    ),
  ]
);

export const monitorsRelations = relations(monitors, ({ many }) => ({
  checkLogs: many(checkLogs),
  incidents: many(incidents),
}));

export const checkLogsRelations = relations(checkLogs, ({ one }) => ({
  monitor: one(monitors, {
    fields: [checkLogs.monitorId],
    references: [monitors.id],
  }),
}));

export const incidentsRelations = relations(incidents, ({ one }) => ({
  monitor: one(monitors, {
    fields: [incidents.monitorId],
    references: [monitors.id],
  }),
}));

export type Monitor = typeof monitors.$inferSelect;
export type NewMonitor = typeof monitors.$inferInsert;

export type CheckLog = typeof checkLogs.$inferSelect;
export type NewCheckLog = typeof checkLogs.$inferInsert;

export type Incident = typeof incidents.$inferSelect;
export type NewIncident = typeof incidents.$inferInsert;
