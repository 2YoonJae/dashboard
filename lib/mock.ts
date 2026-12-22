// 라인 데이터는 DB(Prisma)에서 읽는다. 여기에는 화면에서 값을 흔드는 연출만 남긴다
import type { Line } from "@/lib/generated/prisma/client";

export type { Line };

export const TEMP_LIMIT = 80; // 기준 온도 (℃)

function wiggle(value: number, amount: number, min: number, max: number) {
  const next = value + (Math.random() - 0.5) * amount;
  return Math.min(max, Math.max(min, next));
}

// 1초 뒤의 데이터: 수율과 온도를 조금씩 흔든다
export function nextTick(lines: Line[]): Line[] {
  return lines.map((line) => ({
    ...line,
    yield: wiggle(line.yield, 0.6, 92, 99.5),
    temp: wiggle(line.temp, 2.4, 68, 86),
  }));
}
