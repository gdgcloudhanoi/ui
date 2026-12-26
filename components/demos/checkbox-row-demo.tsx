import { CheckboxRow } from "@/components/ui/checkbox-row"

export default function CheckboxRowDemo() {
  return (
    <fieldset className="w-full max-w-xs min-w-0">
      <legend className="mb-2 font-medium">Máy ảnh</legend>
      <CheckboxRow label="Sony ILCE-7M4" count={1240} defaultChecked />
      <CheckboxRow label="Canon EOS R6 Mark II" count={386} />
      <CheckboxRow
        label="Không rõ máy ảnh"
        description="Ảnh không còn thông tin EXIF, thường là ảnh tải về từ mạng xã hội."
        count={12}
      />
      <CheckboxRow label="Fujifilm X-T5" count={0} disabled />
    </fieldset>
  )
}
