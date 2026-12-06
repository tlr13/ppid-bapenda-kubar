import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const root = process.cwd();
const dbUrl = (process.env.DATABASE_URL || "").trim();
const isVercel = process.env.VERCEL === "1";
const isPostgres =
  dbUrl.startsWith("postgres://") || dbUrl.startsWith("postgresql://");

function run(cmd) {
  console.log(`\n>>> ${cmd}`);
  execSync(cmd, { stdio: "inherit", cwd: root, env: process.env });
}

if (isVercel && !isPostgres) {
  console.error(
    "[build:vercel] ERROR: DATABASE_URL PostgreSQL belum dikonfigurasi di Environment Variables Vercel.\n" +
      "Buat database PostgreSQL gratis di Neon.tech atau Supabase, lalu isi DATABASE_URL (postgresql://...) di Settings -> Environment Variables."
  );
  process.exit(1);
}

if (isPostgres) {
  console.log(
    "[build:vercel] PostgreSQL DATABASE_URL terdeteksi — menyalin prisma/schema.postgres.prisma -> prisma/schema.prisma"
  );
  fs.copyFileSync(
    path.join(root, "prisma", "schema.postgres.prisma"),
    path.join(root, "prisma", "schema.prisma")
  );
  run("npx prisma generate");
  run("npx prisma db push --skip-generate");
  if (process.env.SKIP_DB_SEED === "true") {
    console.log("[build:vercel] SKIP_DB_SEED=true — melewati prisma/seed.ts");
  } else {
    run("npx tsx prisma/seed.ts");
  }
} else {
  console.log(
    "[build:vercel] Menggunakan skema default prisma/schema.prisma (SQLite)"
  );
  run("npx prisma generate");
}

run("npx next build");
