// 기준 시안의 라인 1~4를 DB에 넣는다. upsert라서 여러 번 실행해도 중복되지 않는다
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../lib/generated/prisma/client";

// 시드는 session pooler(DIRECT_URL)를 우선 쓴다
const url = new URL((process.env.DIRECT_URL || process.env.DATABASE_URL)!);
url.searchParams.delete("pgbouncer");

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: url.toString() }),
});

const lines = [
  { id: 1, name: "라인 1", yield: 97.4, temp: 74.0 },
  { id: 2, name: "라인 2", yield: 96.8, temp: 76.5 },
  { id: 3, name: "라인 3", yield: 95.9, temp: 79.0 },
  { id: 4, name: "라인 4", yield: 98.1, temp: 72.5 },
];

async function main() {
  for (const line of lines) {
    await prisma.line.upsert({
      where: { id: line.id },
      update: line,
      create: line,
    });
  }
  console.log(`라인 ${lines.length}개를 넣었습니다.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
