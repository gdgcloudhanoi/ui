import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function FieldDemo() {
  return (
    <FieldGroup className="max-w-sm">
      <Field>
        <FieldLabel>Tên sự kiện</FieldLabel>
        <Input placeholder="DevFest Cloud Hanoi" />
        <FieldDescription>Hiện trên trang công khai.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Mô tả</FieldLabel>
        <Textarea />
      </Field>
    </FieldGroup>
  )
}
