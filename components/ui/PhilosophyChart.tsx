"use client";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";

export type RadarDatum = { axis: string; value: number };

const DEFAULT_DATA: RadarDatum[] = [
  { axis: "安定", value: 70 },
  { axis: "論理", value: 80 },
  { axis: "個人", value: 60 },
  { axis: "将来", value: 75 },
  { axis: "自己満足", value: 65 },
  { axis: "丁寧さ", value: 55 },
  { axis: "自由", value: 70 },
];

export default function PhilosophyChart({ data }: { data?: RadarDatum[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadarChart data={data && data.length >= 3 ? data : DEFAULT_DATA}>
        <PolarGrid stroke="var(--dim)" />
        <PolarAngleAxis
          dataKey="axis"
          tick={{ fill: "var(--muted)", fontSize: 11, fontFamily: "var(--font-space)", letterSpacing: "0.1em" }}
        />
        <Radar
          dataKey="value"
          stroke="var(--gold)"
          fill="rgba(200,169,110,0.15)"
          strokeWidth={1.5}
          dot={{ fill: "var(--gold)", r: 3 }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
