import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function InputStates() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <div className="grid gap-2">
        <Label htmlFor="input-states-phone">Số điện thoại</Label>
        <Input
          id="input-states-phone"
          defaultValue="09x"
          aria-invalid
          aria-describedby="input-states-phone-error"
        />
        <p id="input-states-phone-error" className="text-caption text-destructive">
          Số điện thoại không hợp lệ
        </p>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="input-states-code">Mã vé</Label>
        <Input id="input-states-code" defaultValue="DF26-0001" disabled />
      </div>
    </div>
  )
}
