import { MetricChart } from "@/components/ui/metric-chart"

// Fixed values, so that the server and the browser draw the same chart.
const data = Array.from({ length: 28 }, (_, i) => ({
  date: new Date(Date.UTC(2026, 10, 1 + i)).toISOString().slice(0, 10),
  users: 180 + ((i * 97) % 260),
  views: 900 + ((i * 431) % 2400),
  signUps: i === 12 ? null : (i * 7) % 19,
}))

export default function MetricChartDemo() {
  return (
    <MetricChart
      className="w-full"
      data={data}
      metrics={[
        // Unique people cannot be added up day by day, so the total is given.
        { key: "users", label: "Người dùng", total: 5821 },
        { key: "views", label: "Lượt xem" },
        { key: "signUps", label: "Đăng ký", color: "var(--chart-4)" },
      ]}
    />
  )
}
