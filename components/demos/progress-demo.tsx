import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"

export default function ProgressDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <Progress value={64}>
        <ProgressLabel>Đang tải ảnh lên</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={null}>
        <ProgressLabel>Đang nén ảnh</ProgressLabel>
      </Progress>
    </div>
  )
}
