import { prisma } from "@/lib/db";

// 서버에서만 쓰는 라인 조회 함수. 호출하는 컴포넌트는 <Suspense> 안에 둔다
export function getLines() {
  return prisma.line.findMany({ orderBy: { id: "asc" } });
}

export function getLine(id: number) {
  return prisma.line.findUnique({ where: { id } });
}
