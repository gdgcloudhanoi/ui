"use client"

import { useState } from "react"

import { PhotoMosaic } from "@/components/ui/photo-mosaic"

import { placeholderPhoto } from "./placeholder-photo"

const portraits = [7, 17, 19]

const photos = Array.from({ length: 20 }, (_, i) => {
  const number = i + 1
  const portrait = portraits.includes(number)
  return {
    ...placeholderPhoto(number, portrait),
    id: String(number),
    position: portrait ? "50% 10%" : undefined,
    count: number === 5 ? 3 : undefined,
  }
})

export default function PhotoMosaicDemo() {
  const [opened, setOpened] = useState<string>()

  return (
    <div className="w-full">
      <PhotoMosaic photos={photos} onOpen={({ alt }) => setOpened(alt)} />
      <p role="status" className="mt-2 text-caption text-muted-foreground">
        {opened ? `Đã mở: ${opened}` : "Chọn một ảnh để mở."}
      </p>
    </div>
  )
}
