import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./drizzle/schema.ts",
  out: "./drizzle/migrations",
  dbCredentials: {
    // This is the Postgres connection string (Dashboard → Project Settings → Database),
    // NOT the HTTPS API URL. Kept out of .env's VITE_ vars on purpose: it contains
    // the DB password and would otherwise be bundled into client code.
    url: process.env["SUPABASE_DB_URL"] ?? process.env["DATABASE_URL"] ?? "",
  },
});
