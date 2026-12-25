"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function DialogDestructive() {
  const cancelRef = React.useRef<HTMLButtonElement>(null)

  return (
    <Dialog disablePointerDismissal>
      <DialogTrigger render={<Button variant="destructive" />}>
        Xoá sự kiện
      </DialogTrigger>
      <DialogContent
        role="alertdialog"
        showCloseButton={false}
        initialFocus={cancelRef}
      >
        <DialogHeader>
          <DialogTitle>Xoá sự kiện?</DialogTitle>
          <DialogDescription>Không thể hoàn tác.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose ref={cancelRef} render={<Button variant="outline" />}>
            Huỷ
          </DialogClose>
          <DialogClose render={<Button variant="destructive" />}>Xoá</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
