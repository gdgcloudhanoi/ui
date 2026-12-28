import { Field, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const roles = [
  { value: "owner", label: "Chủ sở hữu" },
  { value: "editor", label: "Biên tập viên" },
  { value: "checkin", label: "Check-in" },
]

export default function SelectDemo() {
  return (
    <Field className="max-w-xs">
      <FieldLabel>Vai trò</FieldLabel>
      <Select items={roles} defaultValue="editor">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {roles.map((role) => (
            <SelectItem key={role.value} value={role.value}>
              {role.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}
