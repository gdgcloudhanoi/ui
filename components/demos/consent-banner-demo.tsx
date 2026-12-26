"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { ConsentBanner } from "@/components/ui/consent-banner"

export default function ConsentBannerDemo() {
  const [open, setOpen] = React.useState(false)
  const [answer, setAnswer] = React.useState("")

  const answerWith = (text: string) => () => {
    setAnswer(text)
    setOpen(false)
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <Button variant="outline" onClick={() => setOpen(true)}>
        Hiện thông báo cookie
      </Button>
      <p role="status" className="text-caption text-muted-foreground">
        {answer}
      </p>
      {open && (
        <ConsentBanner onAccept={answerWith("Đã đồng ý")} onDecline={answerWith("Đã từ chối")} />
      )}
    </div>
  )
}
