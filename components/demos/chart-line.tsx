"use client"

import { CartesianGrid, Line, LineChart, XAxis } from "recharts"

import {
  ChartContainer,
  ChartDataTable,
  ChartLegend,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const config = {
  views: { label: "Lượt xem" },
  users: { label: "Người dùng" },
} satisfies ChartConfig

const data = [
  { week: "Tuần 1", views: 820, users: 310 },
  { week: "Tuần 2", views: 1430, users: 520 },
  { week: "Tuần 3", views: 1190, users: 470 },
  { week: "Tuần 4", views: 2040, users: 760 },
]

export default function ChartLine() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <ChartLegend config={config} indicator="line" />
      <ChartContainer config={config}>
        <LineChart accessibilityLayer data={data} title="Lượt xem và người dùng theo tuần" margin={{ left: 24, right: 24 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={8} />
          <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
          {Object.keys(config).map((key) => (
            <Line
              key={key}
              dataKey={key}
              stroke={`var(--stroke-${key})`}
              strokeWidth={2.5}
              // A style, not a prop: the attribute does not take a CSS variable.
              style={{ strokeDasharray: `var(--dash-${key})` }}
            />
          ))}
        </LineChart>
      </ChartContainer>
      <ChartDataTable config={config} data={data} labelKey="week" labelHeader="Tuần" />
    </div>
  )
}
