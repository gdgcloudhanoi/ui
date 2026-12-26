import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"

export default function CheckboxDemo() {
  return (
    <FieldGroup className="max-w-xs">
      <Field orientation="horizontal">
        <Checkbox defaultChecked />
        <FieldLabel>Công khai trên trang sự kiện</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox indeterminate />
        <FieldLabel>Chọn tất cả ảnh</FieldLabel>
      </Field>
      <Field orientation="horizontal" invalid>
        <Checkbox />
        <FieldLabel>Đã xin phép người trong ảnh</FieldLabel>
      </Field>
      <Field orientation="horizontal" disabled>
        <Checkbox defaultChecked />
        <FieldLabel>Gắn watermark</FieldLabel>
      </Field>
    </FieldGroup>
  )
}
