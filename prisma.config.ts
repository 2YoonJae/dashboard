// Prisma 7은 .env를 자동으로 읽지 않아서 dotenv로 직접 불러온다
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // 마이그레이션/시드는 session pooler(DIRECT_URL, 5432)를 우선 쓴다
    url: process.env.DIRECT_URL || process.env.DATABASE_URL,
  },
});
