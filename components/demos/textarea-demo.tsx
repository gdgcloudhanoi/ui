import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function TextareaDemo() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="bio">Giới thiệu</Label>
      <Textarea id="bio" placeholder="Vài dòng về bạn" />
    </div>
  )
}
