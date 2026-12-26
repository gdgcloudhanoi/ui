import { StatTable } from "@/components/ui/stat-table"

export default function StatTableDemo() {
  return (
    <div className="grid w-full min-w-0 gap-4">
      <StatTable
        label="Nguồn truy cập"
        columns={["Nguồn truy cập", "Phiên", "Người dùng", "Đăng ký"]}
        rows={[
          { key: "direct", cells: ["(direct)", 12840, 9312, 214] },
          { key: "facebook", cells: ["facebook.com / referral-from-a-very-long-campaign-name", 3921, 3010, 0] },
          { key: "google", cells: ["google", 1500000, 980000, null] },
        ]}
      />
      <StatTable label="Sự kiện" columns={["Sự kiện", "Số lần"]} rows={[]} />
    </div>
  )
}
