import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import { drizzle as drizzleNodePg } from "drizzle-orm/node-postgres";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { Pool } from "pg";
import * as schema from "./schema";

export type AppDatabase = PgDatabase<PgQueryResultHKT, typeof schema>;

const LOCAL_POSTGRES_HOSTS = new Set(["localhost", "127.0.0.1", "db"]);

export function isLocalPostgresUrl(connectionString: string): boolean {
  try {
    const { hostname } = new URL(connectionString);
    return LOCAL_POSTGRES_HOSTS.has(hostname);
  } catch {
    return false;
  }
}

export function createDb(connectionString?: string): {
  db: AppDatabase;
  close: () => Promise<void>;
} {
  const url = connectionString ?? process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set.");
  }

  if (isLocalPostgresUrl(url)) {
    const pool = new Pool({ connectionString: url });
    return {
      db: drizzleNodePg(pool, { schema }) as AppDatabase,
      close: () => pool.end(),
    };
  }

  const sql = neon(url);
  return {
    db: drizzleNeon(sql, { schema }) as AppDatabase,
    close: async () => {},
  };
}

let cachedDb: AppDatabase | undefined;

export function getDb(): AppDatabase {
  if (!cachedDb) {
    cachedDb = createDb().db;
  }
  return cachedDb;
}
