"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import { cn } from "@/lib/utils"
import {
  ChartContainer,
  ChartDataTable,
  ChartTooltip,
  ChartTooltipContent,
  formatChartNumber,
  type ChartConfig,
} from "@/components/ui/chart"

// Dates are plain "YYYY-MM-DD" days, so they are read as UTC. The parts are put
// together here: browsers differ in how they write a short Vietnamese date.
function formatDay(value: unknown, format: "short" | "full") {
  const date = new Date(String(value))
  if (Number.isNaN(date.getTime())) return String(value)
  const [year, month, day] = date.toISOString().slice(0, 10).split("-")
  return format === "short" ? `${day}/${month}` : `${day}/${month}/${year}`
}

const compact = new Intl.NumberFormat("vi-VN", { notation: "compact", maximumSignificantDigits: 3 })

type Metric = {
  /** Key of the values in `data`. Must work in a CSS name. */
  key: string
  label: string
  /**
   * The number on the button. Without it the daily values are added up, which
   * is wrong for counts of unique people. `null` shows as unknown.
   */
  total?: number | null
  color?: string
}

const toNumber = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) ? value : null

/** One metric per day at a time, chosen with the buttons that show the totals. */
function MetricChart<Row extends { date: string }>({
  data,
  metrics,
  value,
  defaultValue,
  onValueChange,
  type = "bar",
  label = "Biểu đồ theo ngày",
  dateLabel = "Ngày",
  tableLabel = "Xem dạng bảng",
  emptyText = "Chưa có dữ liệu.",
  missingText = "Không có dữ liệu",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange" | "children"> & {
  /** Oldest first, each with `date` as "YYYY-MM-DD". A missing value leaves a gap. */
  data: readonly Row[]
  metrics: readonly Metric[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  type?: "bar" | "line"
  /** Name of the chart for screen readers. */
  label?: string
  dateLabel?: string
  tableLabel?: string
  emptyText?: string
  missingText?: string
}) {
  const [state, setState] = React.useState(defaultValue)
  const active = metrics.find((metric) => metric.key === (value ?? state)) ?? metrics[0]
  if (!active) return null

  const config: ChartConfig = {
    [active.key]: { label: active.label, color: active.color ?? "var(--chart-1)" },
  }
  const rows = data.map((row) => ({
    date: row.date,
    [active.key]: toNumber((row as Record<string, unknown>)[active.key]),
  }))
  const values = rows.map((row) => row[active.key] as number | null)
  const known = values.filter((n) => n !== null)
  const years = new Set(data.map((row) => row.date.slice(0, 4))).size > 1

  const total = (metric: Metric) => {
    if (metric.total !== undefined) return metric.total
    const numbers = data
      .map((row) => toNumber((row as Record<string, unknown>)[metric.key]))
      .filter((n) => n !== null)
    return numbers.length ? numbers.reduce((sum, n) => sum + n, 0) : null
  }

  const Chart = type === "line" ? LineChart : BarChart

  return (
    <div data-slot="metric-chart" className={cn("min-w-0 border", className)} {...props}>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(9rem,100%),1fr))] gap-px border-b bg-border">
        {metrics.map((metric) => {
          const sum = total(metric)
          return (
            <button
              key={metric.key}
              type="button"
              aria-pressed={metric.key === active.key}
              onClick={() => {
                setState(metric.key)
                onValueChange?.(metric.key)
              }}
              // The bar under the pressed one does not rest on colour alone.
              className="relative flex min-w-0 flex-col gap-1 bg-background px-4 py-3 text-left outline-none focus-visible:outline-hidden forced-colors:focus-visible:-outline-offset-2 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-pressed:bg-accent aria-pressed:after:absolute aria-pressed:after:inset-x-0 aria-pressed:after:bottom-0 aria-pressed:after:h-0.75 aria-pressed:after:bg-primary forced-colors:aria-pressed:underline sm:px-6"
            >
              <span className="text-caption leading-normal text-muted-foreground">
                {metric.label}
              </span>
              <span className="text-2xl leading-tight font-bold wrap-anywhere tabular-nums">
                {sum === null ? (
                  <>
                    <span aria-hidden>–</span>
                    <span className="sr-only">{missingText}</span>
                  </>
                ) : (
                  formatChartNumber(sum)
                )}
              </span>
            </button>
          )
        })}
      </div>
      <div className="flex flex-col gap-3 p-4 sm:p-6">
        {known.length === 0 ? (
          <p className="flex h-64 items-center justify-center text-center text-muted-foreground">
            {emptyText}
          </p>
        ) : (
          <>
            <ChartContainer config={config}>
              <Chart
                accessibilityLayer
                data={rows}
                title={`${label}: ${active.label}`}
                margin={{ top: 8, right: 8 }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  minTickGap={24}
                  tickFormatter={(day) => formatDay(day, years ? "full" : "short")}
                />
                <YAxis
                  width={56}
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={known.some((n) => !Number.isInteger(n))}
                  // "auto" gives round, even steps. All zeros still need an axis.
                  domain={
                    known.every((n) => n === 0)
                      ? [0, 1]
                      : [known.some((n) => n < 0) ? "auto" : 0, known.some((n) => n > 0) ? "auto" : 0]
                  }
                  tickFormatter={(n: number) => compact.format(n)}
                />
                <ChartTooltip
                  filterNull={false}
                  content={
                    <ChartTooltipContent
                      labelFormatter={(day) => formatDay(day, "full")}
                      emptyText={missingText}
                    />
                  }
                />
                {type === "line" ? (
                  <Line
                    dataKey={active.key}
                    stroke={`var(--stroke-${active.key})`}
                    strokeWidth={2.5}
                    // A day between two gaps has no line, so it needs a dot.
                    dot={({ cx, cy, index }) =>
                      cx != null && cy != null && values[index] !== null &&
                      (rows.length <= 45 ||
                        (values[index - 1] == null && values[index + 1] == null)) ? (
                        <circle key={index} cx={cx} cy={cy} r={3} style={{ fill: `var(--stroke-${active.key})` }} />
                      ) : (
                        <g key={index} />
                      )
                    }
                  />
                ) : (
                  <Bar
                    dataKey={active.key}
                    fill={`var(--fill-${active.key})`}
                    stroke={rows.length <= 90 ? `var(--stroke-${active.key})` : undefined}
                    maxBarSize={48}
                  />
                )}
              </Chart>
            </ChartContainer>
            <ChartDataTable
              config={config}
              data={rows}
              labelKey="date"
              labelHeader={dateLabel}
              labelFormatter={(day) => formatDay(day, "full")}
              summary={tableLabel}
              emptyText={missingText}
            />
          </>
        )}
      </div>
    </div>
  )
}

export { MetricChart, type Metric }
