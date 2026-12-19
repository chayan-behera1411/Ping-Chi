import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// Load .env.local when running Drizzle CLI commands locally (no-op in CI)
config({ path: ".env.local" });

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
});
