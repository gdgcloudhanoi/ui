import { MetricChart } from "@/components/ui/metric-chart"

const day = (i: number) => new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10)

const year = Array.from({ length: 400 }, (_, i) => ({
  date: day(i),
  views: (i * 37) % 500,
}))

export default function MetricChartEdges() {
  return (
    <div className="grid w-full min-w-0 gap-4">
      <MetricChart
        label="Một ngày"
        data={[{ date: day(0), views: 1 }]}
        metrics={[{ key: "views", label: "Một ngày" }]}
      />
      <MetricChart
        label="Toàn số 0"
        type="line"
        data={[0, 1, 2].map((i) => ({ date: day(i), views: 0 }))}
        metrics={[{ key: "views", label: "Toàn số 0" }]}
      />
      <MetricChart
        label="Số rất lớn"
        type="line"
        data={[{ date: day(0), views: 1_250_000_000_000 }, { date: day(1), views: null }, { date: day(2), views: 9_870_000_000_000 }]}
        metrics={[{ key: "views", label: "Số rất lớn, thiếu một ngày" }]}
      />
      <MetricChart
        label="Hơn một năm"
        data={year}
        metrics={[{ key: "views", label: "400 ngày" }]}
      />
      <MetricChart data={[]} metrics={[{ key: "views", label: "Chưa có dữ liệu" }]} />
    </div>
  )
}
