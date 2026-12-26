import { Slider } from "@/components/ui/slider"

export default function SliderDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Slider aria-label="Chất lượng ảnh" defaultValue={80} />
      <Slider
        defaultValue={[20, 60]}
        thumbLabels={["Cỡ nhỏ nhất", "Cỡ lớn nhất"]}
      />
      <Slider aria-label="Âm lượng" defaultValue={40} disabled />
    </div>
  )
}
