import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Mời thành viên
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Mời thành viên</DialogTitle>
          <DialogDescription>Lời mời được gửi qua email.</DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input type="email" placeholder="ban@example.com" />
        </Field>
        <DialogFooter showCloseButton>
          <Button>Gửi lời mời</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
