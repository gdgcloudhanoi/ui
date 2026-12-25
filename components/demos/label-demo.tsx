import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LabelDemo() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="label-demo-name">Họ và tên</Label>
      <Input id="label-demo-name" autoComplete="name" />
    </div>
  )
}
