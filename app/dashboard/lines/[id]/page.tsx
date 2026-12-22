import { Suspense } from "react";
import { notFound } from "next/navigation";
import Clock from "@/components/Clock";
import LineDetail from "@/components/LineDetail";
import { getLine, getLines } from "@/lib/lines";

// DB에 있는 라인 페이지를 빌드할 때 미리 만들어 둔다
export async function generateStaticParams() {
  const lines = await getLines();
  return lines.map((l) => ({ id: String(l.id) }));
}

type LineProps = PageProps<"/dashboard/lines/[id]">;

// Suspense: 주소 값(id)을 읽는 동안 fallback을 먼저 보여 줘서 페이지가 바로 바뀐다
export default function LinePage({ params }: LineProps) {
  return (
    <Suspense fallback={<p className="text-muted">라인 정보를 불러오는 중...</p>}>
      <LineContent params={params} />
    </Suspense>
  );
}

// [id]: 주소의 일부를 값으로 받는 칸. Next.js 16에서 params는 Promise라 await 한다
async function LineContent({ params }: Pick<LineProps, "params">) {
  const { id } = await params;
  const lineId = Number(id);
  const line = Number.isInteger(lineId) ? await getLine(lineId) : null;
  if (!line) notFound();

  return (
    <>
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{line.name} 상세</h1>
        <Clock />
      </header>
      {/* key: 다른 라인으로 이동하면 화면 상태를 새 DB 값으로 다시 시작한다 */}
      <LineDetail key={line.id} initialLine={line} />
    </>
  );
}
