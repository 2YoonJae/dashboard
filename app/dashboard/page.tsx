import { Suspense } from "react";
import Clock from "@/components/Clock";
import LiveLines from "@/components/LiveLines";
import { getLines } from "@/lib/lines";

export default function DashboardPage() {
  return (
    <>
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">반도체 공정 운영 대시보드</h1>
        <Clock />
      </header>
      {/* DB 조회는 요청마다 새로 하므로 Suspense로 감싸 먼저 틀을 보여 준다 */}
      <Suspense fallback={<p className="text-muted">라인 데이터를 불러오는 중...</p>}>
        <LinesFromDb />
      </Suspense>
    </>
  );
}

async function LinesFromDb() {
  const lines = await getLines();
  return <LiveLines initialLines={lines} />;
}
