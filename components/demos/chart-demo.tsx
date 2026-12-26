"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  ChartContainer,
  ChartDataTable,
  ChartLegend,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const config = {
  online: { label: "Trực tuyến" },
  venue: { label: "Tại chỗ" },
  waiting: { label: "Chờ duyệt" },
} satisfies ChartConfig

const data = [
  { month: "Tháng 8", online: 320, venue: 210, waiting: 40 },
  { month: "Tháng 9", online: 410, venue: 260, waiting: 65 },
  { month: "Tháng 10", online: 380, venue: null, waiting: 30 },
  { month: "Tháng 11", online: 1250, venue: 640, waiting: 120 },
]

export default function ChartDemo() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <ChartLegend config={config} />
      <ChartContainer config={config}>
        <BarChart accessibilityLayer data={data} title="Lượt đăng ký theo tháng">
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <ChartTooltip filterNull={false} content={<ChartTooltipContent />} />
          {Object.keys(config).map((key) => (
            <Bar key={key} dataKey={key} fill={`var(--fill-${key})`} stroke={`var(--stroke-${key})`} />
          ))}
        </BarChart>
      </ChartContainer>
      <ChartDataTable config={config} data={data} labelKey="month" labelHeader="Tháng" />
    </div>
  )
}
