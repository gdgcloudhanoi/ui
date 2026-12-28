"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

export default function CollapsibleDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-sm">
      <CollapsibleTrigger render={<Button variant="outline" />}>
        <span aria-hidden className="font-mono">
          {open ? "−" : "+"}
        </span>
        Chi tiết
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-3 text-body dark:text-foreground">
        Sự kiện mở cửa từ 8 giờ.
      </CollapsibleContent>
    </Collapsible>
  )
}
