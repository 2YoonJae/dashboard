import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/lib/generated/prisma/client";

// pg 드라이버가 모르는 pgbouncer 파라미터는 연결 문자열에서 뺀다
function connectionString() {
  const url = new URL(process.env.DATABASE_URL!);
  url.searchParams.delete("pgbouncer");
  return url.toString();
}

// 개발 중 파일을 고칠 때마다 연결이 새로 생기지 않도록 하나만 만들어 재사용한다
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: new PrismaPg({ connectionString: connectionString() }),
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
