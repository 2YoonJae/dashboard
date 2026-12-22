"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDashboardStore } from "@/lib/store";

export const navItemClass = (active: boolean) =>
  `block rounded-lg px-4 py-2 ${active ? "bg-accent/15 font-bold text-accent" : "text-muted hover:bg-panel hover:text-foreground"}`;

// 사이드바의 라인 링크 목록. 라인 목록은 서버(DB)에서 받는다
export default function SidebarLines({ lines }: { lines: { id: number; name: string }[] }) {
  const pathname = usePathname();
  const selectLine = useDashboardStore((s) => s.selectLine);

  return lines.map((line) => {
    const href = `/dashboard/lines/${line.id}`;
    return (
      <Link key={line.id} href={href} className={navItemClass(pathname === href)} onClick={() => selectLine(line.id)}>
        {line.name}
      </Link>
    );
  });
}
