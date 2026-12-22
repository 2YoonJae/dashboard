"use client";

import { useEffect, useState } from "react";
import KpiCard from "@/components/KpiCard";
import { nextTick, TEMP_LIMIT, type Line } from "@/lib/mock";
import { useDashboardStore } from "@/lib/store";

// DB에서 받은 라인 값에서 시작해 1초마다 화면에서만 조금씩 흔들어 보여 준다
export default function LiveLines({ initialLines }: { initialLines: Line[] }) {
  const [lines, setLines] = useState<Line[]>(initialLines);
  const selectedLineId = useDashboardStore((s) => s.selectedLineId);

  useEffect(() => {
    const timer = setInterval(() => setLines((prev) => nextTick(prev)), 1000);
    return () => clearInterval(timer);
  }, []);

  const avgYield = lines.length ? lines.reduce((sum, l) => sum + l.yield, 0) / lines.length : 0;
  const alarms = lines.filter((l) => l.temp > TEMP_LIMIT).length;

  return (
    <>
      <section className="grid grid-cols-3 gap-4">
        <KpiCard title="평균 수율" value={`${avgYield.toFixed(1)}%`} />
        <KpiCard title="가동 라인" value={`${lines.length} / ${initialLines.length}`} />
        <KpiCard title="온도 알람" value={`${alarms}건`} warn={alarms > 0} />
      </section>

      <section className="rounded-xl border border-line bg-panel px-6 py-5">
        <h2 className="mb-4 text-lg font-bold">
          라인별 현황
          <span className="ml-2 text-sm font-normal text-muted">
            1초마다 갱신 · 기준 온도 {TEMP_LIMIT}℃
          </span>
        </h2>
        <table className="w-full text-left tabular-nums">
          <thead>
            <tr className="border-b border-line text-sm text-muted">
              <th className="py-3">라인</th>
              <th>수율 (%)</th>
              <th>온도 (℃)</th>
              <th>상태</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => {
              const isAlarm = l.temp > TEMP_LIMIT;
              const isSelected = l.id === selectedLineId; // 사이드바에서 고른 라인 강조
              return (
                <tr
                  key={l.id}
                  className={`border-b border-line ${isAlarm ? "bg-warn/10" : ""} ${isSelected ? "outline outline-2 -outline-offset-2 outline-accent" : ""}`}
                >
                  <td className="py-3">{l.name}</td>
                  <td>{l.yield.toFixed(1)}</td>
                  <td>{l.temp.toFixed(1)}</td>
                  <td className={`font-bold ${isAlarm ? "text-warn" : "text-accent"}`}>
                    {isAlarm ? "온도 초과" : "정상"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </>
  );
}
