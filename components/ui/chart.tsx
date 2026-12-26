"use client"

import * as React from "react"
import * as RechartsPrimitive from "recharts"

import { cn } from "@/lib/utils"

/** One entry per series, keyed by its `dataKey`. Keys must work in a CSS name. */
type ChartConfig = Record<string, { label?: React.ReactNode; color?: string }>

// Blue, red, green first: yellow and grey are the faintest on white.
const palette = [1, 2, 4, 3, 5].map((n) => `var(--chart-${n})`)
// What tells series apart besides colour: a fill pattern and a line dash.
const patterns = [
  null,
  <path key="diagonal" d="M-2 2L2-2M0 8L8 0M6 10L10 6" />,
  <path key="dots" d="M2 2h.01M6 6h.01" strokeWidth={3} strokeLinecap="round" />,
  <path key="horizontal" d="M0 4h8" />,
  <path key="cross" d="M0 4h8M4 0v8" />,
]
const dashes = ["0", "8 4", "2 3", "12 3 2 3", "5 2"]

const formatChartNumber = (value: number) =>
  value.toLocaleString("vi-VN", { maximumFractionDigits: 2 })

function formatValue(
  value: unknown,
  format: (value: number) => string,
  emptyText: string
) {
  if (typeof value === "number" && Number.isFinite(value)) return format(value)
  return typeof value === "string" && value ? value : emptyText
}

const ChartContext = React.createContext<ChartConfig | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)
  if (!context) throw new Error("useChart must be used within a <ChartContainer />")
  return context
}

/** The CSS variables of each series and the patterns they point to. */
function useSeries(config: ChartConfig) {
  const id = `chart-${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`
  const variables: Record<string, string> = {}
  const defs: React.ReactNode[] = []

  Object.entries(config).forEach(([key, item], index) => {
    const color = item.color ?? palette[index % palette.length]
    const pattern = patterns[index % patterns.length]
    variables[`--color-${key}`] = color
    variables[`--stroke-${key}`] = `color-mix(in srgb, ${color} 65%, var(--foreground))`
    variables[`--fill-${key}`] = pattern ? `url(#${id}-${key})` : color
    variables[`--dash-${key}`] = dashes[index % dashes.length]
    if (pattern) {
      defs.push(
        <pattern key={key} id={`${id}-${key}`} width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" style={{ fill: color }} />
          <g className="stroke-background" strokeWidth="1.5" fill="none">
            {pattern}
          </g>
        </pattern>
      )
    }
  })

  return {
    variables: variables as React.CSSProperties,
    patterns: (
      <svg aria-hidden width="0" height="0" className="absolute">
        <defs>{defs}</defs>
      </svg>
    ),
  }
}

/**
 * Sizes a Recharts chart and gives each series of `config` four CSS variables:
 * `--color-<key>`, `--stroke-<key>` (for lines and outlines, with enough contrast),
 * `--fill-<key>` (colour and pattern) and `--dash-<key>` (line dash).
 */
function ChartContainer({
  config,
  className,
  style,
  children,
  initialDimension = { width: 320, height: 256 },
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig
  children: React.ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >["children"]
  /** Size the server renders with, before the box is measured. */
  initialDimension?: { width: number; height: number }
}) {
  const series = useSeries(config)

  return (
    <ChartContext.Provider value={config}>
      <div
        data-slot="chart"
        className={cn(
          "relative h-64 w-full min-w-0 text-caption [&_.recharts-cartesian-axis-tick-value]:fill-muted-foreground! [&_.recharts-cartesian-grid_line]:stroke-border [&_.recharts-layer]:outline-none [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-accent/60 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-muted-foreground [&_.recharts-surface]:outline-none [&_.recharts-surface:focus-visible]:outline-2 [&_.recharts-surface:focus-visible]:outline-ring [&_.recharts-surface:focus-visible]:outline-solid",
          className
        )}
        style={{ ...series.variables, ...style }}
        {...props}
      >
        {series.patterns}
        <RechartsPrimitive.ResponsiveContainer initialDimension={initialDimension}>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

const ChartTooltip = RechartsPrimitive.Tooltip

/**
 * Use as `<ChartTooltip content={<ChartTooltipContent />} />`. The values are
 * read out as they change, so that arrow keys on a chart say something.
 */
function ChartTooltipContent({
  active,
  payload,
  label,
  className,
  labelFormatter = String,
  valueFormatter = formatChartNumber,
  emptyText = "Không có dữ liệu",
  indicator = "fill",
}: {
  // Filled in by Recharts.
  active?: boolean
  payload?: ReadonlyArray<{ dataKey?: unknown; name?: unknown; value?: unknown }>
  label?: unknown
  className?: string
  labelFormatter?: (label: unknown) => React.ReactNode
  valueFormatter?: (value: number) => string
  emptyText?: string
  /** "line" shows the dash of each series, for a line chart. */
  indicator?: "fill" | "line"
}) {
  const config = useChart()

  return (
    <div aria-live="assertive" aria-atomic>
      {active && payload?.length ? (
        <div
          data-slot="chart-tooltip"
          className={cn(
            "flex min-w-32 flex-col rounded-lg bg-popover px-3 py-1 text-caption leading-normal text-popover-foreground ring-1 ring-border forced-colors:outline-1 forced-colors:outline-solid",
            className
          )}
        >
          <p className="font-medium">{labelFormatter(label)}</p>
          {payload.map((item) => {
            const key = String(item.dataKey ?? item.name)
            return (
              <p key={key} className="flex justify-between gap-4">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <ChartSwatch name={key} indicator={indicator} />
                  {config[key]?.label ?? key}
                </span>
                <span className="font-medium tabular-nums">
                  {formatValue(item.value, valueFormatter, emptyText)}
                </span>
              </p>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

/** The mark of one series: its pattern, or its dash for a line chart. */
function ChartSwatch({
  name,
  indicator = "fill",
}: {
  name: string
  indicator?: "fill" | "line"
}) {
  return (
    <svg
      aria-hidden
      className={cn("h-3 shrink-0", indicator === "line" ? "w-7" : "w-3")}
    >
      {indicator === "line" ? (
        <line
          x1="0"
          x2="100%"
          y1="50%"
          y2="50%"
          strokeWidth="2.5"
          style={{ stroke: `var(--stroke-${name})`, strokeDasharray: `var(--dash-${name})` }}
        />
      ) : (
        <rect
          width="100%"
          height="100%"
          strokeWidth="2"
          style={{ fill: `var(--fill-${name})`, stroke: `var(--stroke-${name})` }}
        />
      )}
    </svg>
  )
}

/**
 * A legend in HTML, to put beside a `ChartContainer` with the same `config`. It
 * takes its space before the chart is measured.
 */
function ChartLegend({
  config,
  indicator = "fill",
  className,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig
  indicator?: "fill" | "line"
}) {
  const series = useSeries(config)

  return (
    <div
      data-slot="chart-legend"
      className={cn("relative text-caption", className)}
      style={{ ...series.variables, ...style }}
      {...props}
    >
      {series.patterns}
      <ul className="flex flex-wrap justify-center gap-x-4">
        {Object.entries(config).map(([key, item]) => (
          <li key={key} className="flex items-center gap-1.5">
            <ChartSwatch name={key} indicator={indicator} />
            {item.label ?? key}
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * The same values as a table, closed until asked for. It is how screen reader
 * and keyboard users read a whole chart, so give every chart one.
 */
function ChartDataTable({
  config,
  data,
  labelKey,
  labelHeader,
  labelFormatter = String,
  valueFormatter = formatChartNumber,
  summary = "Xem dạng bảng",
  emptyText = "Không có dữ liệu",
  className,
  ...props
}: Omit<React.ComponentProps<"details">, "children"> & {
  config: ChartConfig
  data: ReadonlyArray<object>
  /** Key of `data` that names a row. */
  labelKey: string
  labelHeader: React.ReactNode
  labelFormatter?: (label: unknown) => React.ReactNode
  valueFormatter?: (value: number) => string
  summary?: React.ReactNode
  emptyText?: string
}) {
  const series = Object.entries(config)

  return (
    <details data-slot="chart-data" className={cn("text-caption", className)} {...props}>
      <summary className="w-fit cursor-pointer rounded-sm underline underline-offset-4 outline-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
        {summary}
      </summary>
      <div
        tabIndex={0}
        role="group"
        aria-label={typeof summary === "string" ? summary : undefined}
        className="mt-2 max-h-64 overflow-auto border outline-none focus-visible:outline-hidden forced-colors:focus-visible:-outline-offset-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <table className="w-full tabular-nums">
          <thead className="sticky top-0 bg-background">
            <tr className="border-b">
              <th scope="col" className="px-3 py-1 text-left font-medium">
                {labelHeader}
              </th>
              {series.map(([key, item]) => (
                <th key={key} scope="col" className="px-3 py-1 text-right font-medium">
                  {item.label ?? key}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => {
              const values = row as Record<string, unknown>
              return (
                <tr key={index} className="border-b last:border-0">
                  <th scope="row" className="px-3 py-1 text-left font-normal whitespace-nowrap">
                    {labelFormatter(values[labelKey])}
                  </th>
                  {series.map(([key]) => (
                    <td key={key} className="px-3 py-1 text-right">
                      {formatValue(values[key], valueFormatter, emptyText)}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </details>
  )
}

export {
  ChartContainer,
  ChartDataTable,
  ChartLegend,
  ChartSwatch,
  ChartTooltip,
  ChartTooltipContent,
  formatChartNumber,
  useChart,
  type ChartConfig,
}
