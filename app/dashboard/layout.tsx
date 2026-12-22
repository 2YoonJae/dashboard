import { Suspense } from "react";
import Sidebar from "@/components/Sidebar";
import SidebarLines from "@/components/SidebarLines";
import { getLines } from "@/lib/lines";

// 안쪽 페이지가 바뀌어도 사이드바는 그대로 남는 틀
export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className="flex min-h-screen">
      <Sidebar
        lineLinks={
          <Suspense fallback={<p className="px-4 py-2 text-sm text-muted">불러오는 중...</p>}>
            <LineLinksFromDb />
          </Suspense>
        }
      />
      <main className="flex flex-1 flex-col gap-6 p-8">{children}</main>
    </div>
  );
}

async function LineLinksFromDb() {
  const lines = await getLines();
  return <SidebarLines lines={lines.map(({ id, name }) => ({ id, name }))} />;
}
