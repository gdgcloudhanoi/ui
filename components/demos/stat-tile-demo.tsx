import { StatGroup, StatTile } from "@/components/ui/stat-tile"

const stats = [
  { value: "7", label: "Mùa DevFest Cloud" },
  { value: "80+", label: "Sự kiện cộng đồng từ 2019" },
  { value: "15.000+", label: "Thành viên & người theo dõi" },
]

export default function StatTileDemo() {
  return (
    <StatGroup className="w-full border-x border-b text-base">
      {stats.map((stat) => (
        <StatTile key={stat.label} {...stat} />
      ))}
    </StatGroup>
  )
}
