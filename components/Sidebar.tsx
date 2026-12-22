"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItemClass as item } from "@/components/SidebarLines";
import { useDashboardStore } from "@/lib/store";

// lineLinks: 레이아웃이 DB에서 읽어 만든 라인 링크 목록
export default function Sidebar({ lineLinks }: { lineLinks: ReactNode }) {
  const pathname = usePathname();
  const selectLine = useDashboardStore((s) => s.selectLine);

  return (
    <aside className="flex w-56 shrink-0 flex-col gap-6 border-r border-line p-6">
      <p className="text-lg font-bold">공정 대시보드</p>

      <nav className="flex flex-col gap-1">
        <Link href="/dashboard" className={item(pathname === "/dashboard")} onClick={() => selectLine(null)}>
          전체 현황
        </Link>
      </nav>

      <nav className="flex flex-col gap-1">
        <p className="px-4 text-xs text-muted">라인</p>
        {lineLinks}
      </nav>

      <nav className="flex flex-col gap-1">
        <p className="px-4 text-xs text-muted">관리</p>
        <Link href="/dashboard/equipment" className={item(pathname === "/dashboard/equipment")}>
          설비 관리
        </Link>
      </nav>
    </aside>
  );
}
