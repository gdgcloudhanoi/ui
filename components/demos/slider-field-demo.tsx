import { SliderField } from "@/components/ui/slider-field"

export default function SliderFieldDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <SliderField label="Kích thước" unit="%" min={5} max={60} defaultValue={20} />
      <SliderField label="Lề" unit="%" max={15} step={0.5} defaultValue={2.5} />
      <SliderField
        label="Độ mờ"
        unit="%"
        min={10}
        defaultValue={30}
        error="Watermark quá mờ để đọc."
      />
    </div>
  )
}
