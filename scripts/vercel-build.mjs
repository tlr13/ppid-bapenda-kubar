import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const root = process.cwd();
const dbUrl = process.env.DATABASE_URL || "";
const isPostgres =
  dbUrl.startsWith("postgres://") || dbUrl.startsWith("postgresql://");

function run(cmd) {
  console.log(`\n>>> ${cmd}`);
  execSync(cmd, { stdio: "inherit", cwd: root, env: process.env });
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
  run("npx tsx prisma/seed.ts");
} else {
  console.log(
    "[build:vercel] Menggunakan skema default prisma/schema.prisma (SQLite)"
  );
  run("npx prisma generate");
}

run("npx next build");
