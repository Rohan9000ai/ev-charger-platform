import { defineConfig } from "prisma/config";

try {
  process.loadEnvFile("../../.env");
} catch {
  // No .env file, for example inside Docker.
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: { url: process.env.DATABASE_URL ?? "" },
});
